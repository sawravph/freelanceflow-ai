import { create } from 'zustand';
import type { Collection, Settings, Workspace } from '../domain/types';
import { setClock } from '../domain/dates';
import { isEmail, newId, setCurrency } from '../domain/format';
import { hashPassword, newSalt, sameEmail, type Account } from './accounts';
import { demoWorkspace, emptyWorkspace } from './workspace';
import { reverse } from './undo';

const ACCOUNTS = 'freelanceflow.accounts', SESSION = 'freelanceflow.session', WORK = 'freelanceflow.workspace.', DEMO = 'demo';
const read = <T,>(key: string, or: T): T => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) as T : or; } catch { return or; } };
const session = () => { try { return sessionStorage.getItem(SESSION) ?? localStorage.getItem(SESSION); } catch { return null; } };

export interface Flash { text: string; undo?: (w: Workspace) => Workspace; undone?: string; carry: boolean }
interface Say { say?: string; undone?: string; canUndo?: boolean; /** Keep the message through the page change that follows. */ carry?: boolean }
interface App {
  accounts: Account[]; accountId: string | null; ws: Workspace | null; flash: Flash | null; saveFailed: boolean;
  /** Presentation switches from the demo panel. Never saved. */
  demo: { offline: boolean; copilotError: boolean; loading: boolean };
  signUp(name: string, email: string, password: string): Promise<boolean>;
  logIn(email: string, password: string, keep: boolean): Promise<boolean>;
  openDemo(): void; logOut(): void;
  setPassword(accountId: string, password: string): Promise<void>; checkPassword(password: string): Promise<boolean>;
  /** Saves a change and returns its undo. With `say`, a message appears and offers that undo. */
  update(change: (w: Workspace) => Workspace, say?: Say): (w: Workspace) => Workspace;
  undo(): void; clearFlash(): void; pageChanged(): void;
}
function start(accountId: string | null, accounts: Account[]) {
  if (!accountId || (accountId !== DEMO && !accounts.some(a => a.id === accountId))) return { accountId: null, ws: null };
  const ws = read<Workspace | null>(WORK + accountId, null) ?? (accountId === DEMO ? demoWorkspace() : emptyWorkspace());
  clock(ws); return { accountId, ws };
}
function clock(w: Workspace) { setClock({ sample: w.sample, timeZone: w.settings.timeZone }); setCurrency(w.settings.currency); }

const firstAccounts = read<Account[]>(ACCOUNTS, []);
export const useApp = create<App>((set, get) => {
  const keepSession = (id: string, keep: boolean) => { try { sessionStorage.removeItem(SESSION); localStorage.removeItem(SESSION); (keep ? localStorage : sessionStorage).setItem(SESSION, id); } catch { /* the session then lasts until reload */ } };
  const saveAccounts = (accounts: Account[]) => { set({ accounts }); store(ACCOUNTS, accounts); };
  const store = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); if (get().saveFailed) set({ saveFailed: false }); } catch { set({ saveFailed: true }); } };
  return {
    accounts: firstAccounts, ...start(session(), firstAccounts), flash: null, saveFailed: false, demo: { offline: false, copilotError: false, loading: false },
    async signUp(name, email, password) {
      if (get().accounts.some(a => sameEmail(a.email, email))) return false;
      const salt = newSalt(), account = { id: newId('u'), email: email.trim(), salt, hash: await hashPassword(password, salt) };
      saveAccounts([...get().accounts, account]); const ws = emptyWorkspace(name.trim(), email.trim()); store(WORK + account.id, ws); keepSession(account.id, true); clock(ws);
      set({ accountId: account.id, ws, flash: null }); return true;
    },
    async logIn(email, password, keep) {
      const a = get().accounts.find(x => sameEmail(x.email, email)); if (!a || a.hash !== await hashPassword(password, a.salt)) return false;
      keepSession(a.id, keep); set({ ...start(a.id, get().accounts), flash: null }); return true;
    },
    openDemo() { keepSession(DEMO, true); set({ ...start(DEMO, get().accounts), flash: null }); store(WORK + DEMO, get().ws); },
    logOut() { try { sessionStorage.removeItem(SESSION); localStorage.removeItem(SESSION); } catch { /* nothing to clear */ } set({ accountId: null, ws: null, flash: null }); },
    async setPassword(id, password) { const salt = newSalt(), hash = await hashPassword(password, salt); saveAccounts(get().accounts.map(a => a.id === id ? { ...a, salt, hash } : a)); },
    async checkPassword(password) { const a = get().accounts.find(x => x.id === get().accountId); return !!a && a.hash === await hashPassword(password, a.salt); },
    update(change, say) {
      const { ws, accountId } = get(); if (!ws || !accountId) return w => w;
      const next = change(ws); clock(next);
      const back = reverse(ws, next), flash = say?.say ? { text: say.say, undone: say.undone, undo: say.canUndo === false ? undefined : back, carry: !!say.carry } : get().flash;
      set({ ws: next, flash }); store(WORK + accountId, next); return back;
    },
    undo() {
      const { flash, ws, accountId } = get(); if (!flash?.undo || !ws) return;
      const next = flash.undo(ws); clock(next); set({ ws: next, flash: { text: flash.undone ?? 'Undone.', carry: false } }); store(WORK + accountId, next);
    },
    clearFlash: () => set({ flash: null }),
    pageChanged() { const f = get().flash; if (f) set({ flash: f.carry ? { ...f, carry: false } : null }); },
  };
});

// A change made in another tab shows here too.
if (typeof window !== 'undefined') window.addEventListener('storage', e => {
  const { accountId } = useApp.getState();
  if (e.key === ACCOUNTS) useApp.setState({ accounts: read(ACCOUNTS, []) });
  if (accountId && e.key === WORK + accountId && e.newValue) { const ws = read<Workspace | null>(e.key, null); if (ws) { clock(ws); useApp.setState({ ws, flash: null }); } }
});

/** The workspace, on pages that are only reachable after logging in. */
export function useWorkspace(): Workspace { const ws = useApp(s => s.ws); if (!ws) throw new Error('No workspace is open'); return ws; }
export const DEMO_ACCOUNT = DEMO;

type Item<K extends Collection> = Workspace[K][number];
export const patch = <K extends Collection>(k: K, id: string, p: Partial<Item<K>> | ((x: Item<K>) => Partial<Item<K>>)) => (w: Workspace): Workspace =>
  ({ ...w, [k]: (w[k] as Item<K>[]).map(x => x.id === id ? { ...x, ...(typeof p === 'function' ? p(x) : p) } : x) });
export const add = <K extends Collection>(k: K, x: Item<K>, first = false) => (w: Workspace): Workspace => ({ ...w, [k]: first ? [x, ...w[k]] : [...w[k], x] });
export const remove = <K extends Collection>(k: K, id: string) => (w: Workspace): Workspace => ({ ...w, [k]: (w[k] as Item<K>[]).filter(x => x.id !== id) });
export const pipe = (...f: ((w: Workspace) => Workspace)[]) => (w: Workspace) => f.reduce((a, g) => g(a), w);

export const saveSettings = (p: Partial<Settings>) => {
  const s = useApp.getState(); s.update(w => ({ ...w, settings: { ...w.settings, ...p } }));
  if (p.email && isEmail(p.email) && s.accountId !== DEMO && !s.accounts.some(a => a.id !== s.accountId && sameEmail(a.email, p.email!))) {
    const accounts = s.accounts.map(a => a.id === s.accountId ? { ...a, email: p.email!.trim() } : a); useApp.setState({ accounts }); try { localStorage.setItem(ACCOUNTS, JSON.stringify(accounts)); } catch { useApp.setState({ saveFailed: true }); }
  }
};
/** Half-finished forms and drafts, kept so that leaving a page loses nothing. */
export const keepUnfinished = (key: string, value: unknown) => useApp.getState().update(w => { const u = { ...w.unfinished }; if (value == null) delete u[key]; else u[key] = value; return { ...w, unfinished: u }; });

/** Finds the workspace an invoice link belongs to. Links work only in the browser that made them. */
export function workspaceByCode(code: string): Workspace | null {
  const { accounts } = useApp.getState();
  for (const id of [DEMO, ...accounts.map(a => a.id)]) { const w = read<Workspace | null>(WORK + id, null); if (w?.code === code) { clock(w); return w; } }
  return null;
}

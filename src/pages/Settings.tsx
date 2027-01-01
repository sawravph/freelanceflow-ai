import { useState } from 'react';
import { saveFile } from '../components/download';
import { handlers } from '../components/form';
import { useParam } from '../components/params';
import { exportFiles } from '../domain/csv';
import { isEmail } from '../domain/format';
import type { Settings as Saved } from '../domain/types';
import { DEMO_ACCOUNT, saveSettings, useApp, useWorkspace } from '../store/app';
import { withSample, withoutSample } from '../store/workspace';
import { SettingsView } from './Settings.view';

const TABS = [['Profile and workspace', 'prof'], ['Invoices and payment', 'inv'], ['Copilot', 'cop'], ['Notifications', 'note'], ['Security and data', 'safe']] as const;
type Tab = typeof TABS[number][1];
/** Names used in the form, and where each one is saved. */
const KEY = { name: 'name', email: 'email', job: 'job', mine: 'jobOther', city: 'city', ws: 'workspace', cur: 'currency', tz: 'timeZone', wk: 'weekStart', ds: 'dayStart', de: 'dayEnd', addr: 'address', gstin: 'gstin', terms: 'terms', bn: 'accountName', bk: 'bank', ac: 'accountNumber', ifsc: 'ifsc', upi: 'upi', c1: 'seeWork', c2: 'seeCalendar', c3: 'seeClients', c4: 'seeInvoices', n1: 'notifyDeadlines', n2: 'notifyOverdue', n3: 'notifyRisks', n4: 'notifyWeekly' } as const satisfies Record<string, keyof Saved>;
type Form = { [K in keyof typeof KEY]: Saved[typeof KEY[K]] };

function useSettings() {
  const w = useWorkspace(), { update, logOut, checkPassword, setPassword } = useApp.getState(), id = useApp(s => s.accountId), demo = id === DEMO_ACCOUNT, [tab, setTab] = useParam<Tab>('tab', 'prof'), [p, setP] = useState({ p1: '', p2: '' }), [pass, setPass] = useState({ say: '', bad: false, done: false }), [exp, setExp] = useState('Export data'), [sure, setSure] = useState(false);
  const saved = Object.fromEntries(Object.entries(KEY).map(([k, to]) => [k, w.settings[to]])) as Form, v = { ...saved, ...p };
  const on = { ...handlers(saved, (k, x) => saveSettings({ [KEY[k]]: k === 'gstin' || k === 'ifsc' ? String(x).toUpperCase() : x })), ...handlers(p, (k, x) => { setP({ ...p, [k]: x as string }); setPass({ say: '', bad: false, done: false }); }) };
  const no = (say: string) => setPass({ say, bad: true, done: false });
  return {
    v, on, is: Object.fromEntries(TABS.map(t => [t[1], tab === t[1]])) as Record<Tab, boolean>, tabs: TABS.map(([t, k]) => ({ t, sel: tab === k, bg: tab === k ? 'var(--white)' : 'transparent', w: tab === k ? 600 : 500, go: () => setTab(k) })),
    other: v.job === 'Other', jobT: v.job === 'Other' && v.mine ? v.mine : v.job, ini: (v.name.trim()[0] || 'A').toUpperCase(), sv: isEmail(v.email) ? 'Changes save automatically' : 'Enter a full email address, like name@example.com',
    pk: pass.bad ? 'er' : 'hn', pc: pass.bad ? 'var(--status-overdue-text)' : 'var(--slate)', pm: pass.say || 'At least 10 characters', pb: pass.done ? 'Password changed' : 'Change password',
    pw: async () => {
      if (demo) return no('The demo account has no password to change.'); if (!p.p1) return no('Enter your current password first.'); if (p.p2.length < 10) return no('Use at least 10 characters.'); if (!await checkPassword(p.p1)) return no('Your current password is not right.');
      await setPassword(id!, p.p2); setP({ p1: '', p2: '' }); setPass({ say: '', bad: false, done: true });
    },
    exp, export: async () => { setExp('Preparing files'); for (const f of exportFiles(w)) { saveFile(f.name, new Blob([f.text], { type: 'text/csv;charset=utf-8' })); await new Promise(r => setTimeout(r, 400)); } setExp('3 files downloaded'); setTimeout(() => setExp('Export data'), 2500); },
    smT: !w.sample ? 'Fill the workspace with example clients, projects and invoices.' : sure ? 'This deletes the examples and any changes you made to them. Anything you added stays. It cannot be undone.' : 'Remove the example clients, projects and invoices. Anything you added stays.', smB: !w.sample ? 'Use sample data' : sure ? 'Yes, clear it' : 'Clear sample data', sure: sure && w.sample, unsure: () => setSure(false),
    sample: () => { if (!w.sample) { update(withSample); setSure(false); } else if (!sure) setSure(true); else { update(withoutSample); setSure(false); } }, out: () => { logOut(); return '/login'; },
  };
}
export type SettingsVM = ReturnType<typeof useSettings>;
export function Settings() { return <SettingsView vm={useSettings()} />; }

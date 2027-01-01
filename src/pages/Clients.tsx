import { useState, type SyntheticEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { useFlash } from '../components/flash';
import { useFields } from '../components/form';
import { shortDate } from '../domain/dates';
import { count, money } from '../domain/format';
import { bill } from '../domain/rules';
import { add, useApp, useWorkspace } from '../store/app';
import { ClientsView } from './Clients.view';
import { blankClient } from './ProjectForm';

const ANY = 'Any payment status', EMPTY = { n: '', c: '', e: '', ph: '', web: '', city: '' };
function useClients() {
  const w = useWorkspace(), { update } = useApp.getState(), [form, setForm] = useState(useSearchParams()[0].has('new')), [tried, setTried] = useState(false), { v, on, set } = useFields({ q: '', st: ANY, ...EMPTY }), archived = v.st === 'Archived', live = w.clients.filter(c => !c.archived);
  const all = w.clients.filter(c => !!c.archived === archived).map(c => {
    const ps = w.projects.filter(p => p.clientId === c.id && !p.archived), cur = ps.find(p => p.status === 'In Progress') ?? ps.find(p => p.status !== 'Cancelled') ?? ps[0], bills = w.invoices.filter(i => i.clientId === c.id && i.stage !== 'Cancelled').sort((a, b) => a.issued < b.issued ? 1 : -1), i = bills.find(x => bill(x).status === 'Overdue') ?? bills[0], b = i && bill(i), val = w.projects.filter(p => p.clientId === c.id && p.status !== 'Cancelled').reduce((a, p) => a + p.budget, 0), k = statusColors(b?.status ?? 'Draft');
    return { n: c.name, c: c.company || 'No company', e: c.email, noe: !c.email, p: cur ? cur.name + (['On Hold', 'Completed', 'Cancelled'].includes(cur.status) ? `, ${cur.status.toLowerCase()}` : '') : 'No project yet', cv: cur ? cover(cur.cover) : '', val, t: money(val), st: b?.status ?? '', m: !b ? 'No invoices yet' : b.status === 'Draft' ? `${money(b.total)} not shared yet` : b.status === 'Paid' ? `${money(b.total)} on ${shortDate(b.lastPaid)}` : `${money(b.left)} ${b.status === 'Overdue' ? 'since' : 'due'} ${shortDate(i.due)}`, bg: k.bg, fg: k.fg, go: `/clients/${c.id}` };
  });
  const L = all.filter(a => (v.st === ANY || archived || a.st === v.st) && `${a.n} ${a.c}`.toLowerCase().includes(v.q.trim().toLowerCase()));
  return {
    v, on, L, sub: archived ? `${count(all.length, 'archived client')}` : live.length ? `${count(live.length, 'client')}, ${money(all.reduce((a, x) => a + x.val, 0))} in total project value` : '', any: w.clients.length > 0, has: L.length > 0, none: !L.length, zero: !w.clients.length && !form, clear: () => set({ q: '', st: ANY }),
    form, noform: !form, err: tried && !v.n.trim(), open: () => setForm(true), add: () => { setForm(!form); setTried(false); },
    save: (e: SyntheticEvent) => { e.preventDefault(); const c = blankClient({ name: v.n.trim(), company: v.c.trim(), email: v.e.trim(), phone: v.ph.trim(), website: v.web.trim(), city: v.city.trim() }); if (!c.name) return setTried(true); update(add('clients', c), { say: `${c.name} was added.` }); set(EMPTY); setForm(false); setTried(false); },
    ctx: '/copilot', ...useFlash(),
  };
}
export type ClientsVM = ReturnType<typeof useClients>;
export function Clients() { return <ClientsView vm={useClients()} />; }

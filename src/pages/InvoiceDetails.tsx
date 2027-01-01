import { useState, type SyntheticEvent } from 'react';
import { useParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { useFlash } from '../components/flash';
import { useFields } from '../components/form';
import { NotFound } from '../components/NotFound';
import { daysBetween, shortDate, today } from '../domain/dates';
import { count, currencyWord, money } from '../domain/format';
import { bill, billedTo, invoiceDoc } from '../domain/rules';
import type { Invoice } from '../domain/types';
import { patch, remove, useApp, useWorkspace } from '../store/app';
import { InvoiceDetailsView } from './InvoiceDetails.view';

function useInvoiceDetails(i: Invoice) {
  const w = useWorkspace(), { update } = useApp.getState(), b = bill(i), x = invoiceDoc(i, w, w.settings), [panel, setPanel] = useState<'' | 'pay' | 'delete'>(''), [err, setErr] = useState(false), { v, on, set } = useFields({ amt: String(b.left), dt: today() });
  const p = w.projects.find(q => q.id === i.projectId), c = w.clients.find(q => q.id === i.clientId), days = daysBetween(today(), i.due), sum = p ? w.invoices.filter(q => q.projectId === p.id && q.stage === 'Shared').reduce((a, q) => a + bill(q).total, 0) : 0, k = statusColors(b.status);
  let run = 0; const past = [...i.log.map(l => ({ t: l.text, d: l.date })), ...i.payments.map(q => { run += q.amount; return { t: run >= b.total ? 'Paid in full' : `${money(q.amount)} received`, d: q.date }; })].sort((a, z) => a.d < z.d ? -1 : a.d > z.d ? 1 : 0).map(y => ({ t: y.t, d: shortDate(y.d), done: true }));
  const H = [...past, ...(b.open ? [{ t: 'Payment due', d: `${shortDate(i.due)}${days > 0 ? `, in ${count(days, 'day')}` : days ? `, ${count(-days, 'day')} ago` : ', today'}`, done: false }] : [])];
  return {
    v, on, x, st: b.status, bg: k.bg, fg: k.fg, draft: b.status === 'Draft', canE: b.status === 'Draft', share1: b.status === 'Draft', share2: b.open, shT: b.status === 'Overdue' ? 'Send a reminder' : 'Share with client', canP: b.open, amtL: `Amount in ${currencyWord()}`, min: money(1),
    H: H.map((y, n, a) => ({ t: y.t, d: y.d, dot: y.done ? 'var(--flow-cobalt)' : 'var(--white)', bd: y.done ? 'var(--flow-cobalt)' : b.status === 'Overdue' ? 'var(--status-overdue-text)' : 'var(--border-control)', ln: n === a.length - 1 ? 'transparent' : a[n + 1].done ? 'var(--flow-cobalt)' : '#D5DDEB' })),
    hasP: !!p, cn: c?.name ?? billedTo(i, w.clients)?.name ?? 'No client', so: money(sum) + (p?.budget ? ` of ${money(p.budget)}` : ''), sw: `${p?.budget ? Math.min(100, sum / p.budget * 100) : 0}%`, toP: `/projects/${i.projectId}`, toC: c ? `/clients/${c.id}` : '/clients', toS: `/finance/${i.id}/share`, edit: `/finance/${i.id}/edit`, dup: `/finance/new?from=${i.id}`,
    del: panel === 'delete', delD: () => setPanel(panel === 'delete' ? '' : 'delete'), kill: () => { update(remove('invoices', i.id), { say: `${i.id} was deleted.`, canUndo: false, carry: true }); }, form: panel === 'pay' && b.open, err, pay: () => { setPanel(panel === 'pay' ? '' : 'pay'); setErr(false); set({ amt: String(b.left), dt: today() }); },
    save: (e: SyntheticEvent) => { e.preventDefault(); const n = Math.round(+v.amt * 100) / 100; if (!(n > 0 && n <= b.left && (n >= 1 || n === b.left)) || !v.dt) return setErr(true); update(patch('invoices', i.id, { payments: [...i.payments, { amount: n, date: v.dt }] }), { say: n >= b.left ? 'Paid in full. Nice work.' : `${money(n)} recorded. ${money(b.left - n)} is left to pay.`, undone: 'The payment was removed.' }); setPanel(''); setErr(false); }, ...useFlash(),
  };
}
export type InvoiceDetailsVM = ReturnType<typeof useInvoiceDetails>;
function Page({ i }: { i: Invoice }) { return <InvoiceDetailsView vm={useInvoiceDetails(i)} />; }
export function InvoiceDetails() { const { id } = useParams(), i = useWorkspace().invoices.find(x => x.id === id); return i ? <Page key={i.id} i={i} /> : <NotFound what="invoice" back="Finance" to="/finance" />; }

import { statusColors } from '../components/colors';
import { useFlash } from '../components/flash';
import { handlers } from '../components/form';
import { useParam } from '../components/params';
import { longDate, longFullDate, shortDate } from '../domain/dates';
import { count, money } from '../domain/format';
import { bill, billedTo, byDue, companyOf } from '../domain/rules';
import { useWorkspace } from '../store/app';
import { FinanceView } from './Finance.view';

const ALL = 'All invoices';
function useFinance() {
  const w = useWorkspace(), [st, setSt] = useParam<string>('status', ALL), v = { st }, on = handlers(v, (_, x) => setSt(x as string));
  const I = w.invoices.map(i => ({ i, b: bill(i), co: companyOf(billedTo(i, w.clients)) })).sort((a, b) => byDue(a.i, b.i)), open = I.filter(x => x.b.open), owe = open.reduce((a, x) => a + x.b.left, 0), late = I.filter(x => x.b.status === 'Overdue'), payers = new Set(open.map(x => x.i.clientId || x.co)).size, first = w.invoices.map(i => i.issued).sort()[0];
  type Row = typeof I[number];
  const part = (n: string, c: string, f: (x: Row) => boolean, val: (x: Row) => number, d: (x: Row[]) => string) => { const x = I.filter(f), a = x.reduce((q, y) => q + val(y), 0); return { n, c, v: a || 0.001, a: money(a), d: x.length ? d(x) : 'None', tt: `Show ${n.toLowerCase()} invoices`, go: () => setSt(st === n ? ALL : n) }; };
  const L = I.filter(x => st === ALL || x.b.status === st || (st === 'Shared' && x.b.status === 'Part paid')).sort((a, b) => a.i.id < b.i.id ? 1 : -1).map(({ i, b, co }) => { const k = statusColors(b.status); return { id: i.id, co, f: i.title, d: b.when, st: b.status, bg: k.bg, fg: k.fg, a: money(b.total), sh: b.open || b.status === 'Draft', share: `/finance/${i.id}/share`, go: `/finance/${i.id}` }; });
  return {
    v, on, L, any: I.length > 0, zero: !I.length, has: L.length > 0, none: !L.length, sub: first ? `Invoices since ${longFullDate(first)}` : '', ttl: st === ALL ? st : `${st} invoices`,
    segs: [part('Paid', 'var(--dot-done)', x => x.b.received > 0, x => x.b.received, x => count(x.length, 'invoice')), part('Shared', 'var(--dot-progress)', x => x.b.status === 'Shared' || x.b.status === 'Part paid', x => x.b.left, x => `${count(x.length, 'invoice')}, due ${shortDate(x[0].i.due)}`), part('Overdue', 'var(--dot-overdue)', x => x.b.status === 'Overdue', x => x.b.left, x => `${count(x.length, 'invoice')}, since ${shortDate(x[0].i.due)}`), part('Draft', 'var(--dot-todo)', x => x.b.status === 'Draft', x => x.b.total, x => `${count(x.length, 'invoice')}, not shared`)],
    h: owe ? `${money(owe)} is waiting to be paid by ${count(payers, 'client')}` : open.length || I.some(x => x.b.received) ? 'Everything is paid' : 'Nothing is waiting to be paid', hd: late[0] ? `${late[0].co} has ${money(late[0].b.left)} overdue since ${longDate(late[0].i.due)}.` : 'Nothing is overdue.', late: late.length > 0, toL: late[0] ? `/finance/${late[0].i.id}/share` : '/finance', newI: '/finance/new', ctx: '/copilot', ...useFlash(),
  };
}
export type FinanceVM = ReturnType<typeof useFinance>;
export function Finance() { return <FinanceView vm={useFinance()} />; }

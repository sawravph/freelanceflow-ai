import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { handlers } from '../components/form';
import { useParam } from '../components/params';
import { copilot } from '../copilot/provider';
import { longDate, monthName } from '../domain/dates';
import { count, money } from '../domain/format';
import { bill, billedTo, byDue, companyOf } from '../domain/rules';
import { hasHistory, rangeDates, stats, type Range } from '../domain/stats';
import type { ProjectStatus } from '../domain/types';
import { useWorkspace } from '../store/app';
import { AnalyticsView } from './Analytics.view';

const ORDER: ProjectStatus[] = ['In Progress', 'Not Started', 'On Hold', 'Completed', 'Cancelled'];
function useAnalytics() {
  const w = useWorkspace(), [r, setR] = useParam<Range>('range', w.sample ? 'last' : 'this'), v = { r }, on = handlers(v, (_, x) => setR(x as Range)), s = stats(w, r), any = hasHistory(w), tip = copilot.trend(s, w);
  const chart = (V: number[], f: (n: number) => string) => { const m = Math.max(1, ...V); return { B: V.map((x, i) => ({ v: f(x), l: s.bars[i].label, h: `${Math.round(x / m * 184)}px`, tt: `${s.bars[i].label}: ${f(x)}` })), mw: `${V.length * 66}px`, al: `${s.span}: ${V.map((x, i) => `${s.bars[i].label} ${f(x)}`).join(', ')}` }; };
  const P = w.projects.filter(p => !p.archived), bills = w.invoices.map(i => ({ i, b: bill(i) })).filter(x => x.b.open).sort((a, b) => byDue(a.i, b.i));
  return {
    v, on, any, zero: !any, ranges: [{ v: 'this', t: monthName(rangeDates('this')[0]) }, { v: 'last', t: monthName(rangeDates('last')[0]) }, { v: '3', t: 'Last 3 months' }, { v: '6', t: 'Last 6 months' }],
    e: { ...chart(s.bars.map(b => b.earned), money), t: `${money(s.earned)} earned`, d: s.span }, k: { ...chart(s.bars.map(b => b.done), String), t: s.planned ? `${s.done} of ${count(s.planned, 'task')} completed` : 'No tasks planned', d: s.planned ? `${Math.round(s.done / s.planned * 100)}%, ${s.overdue ? `${s.overdue} overdue` : 'none overdue'}` : 'Nothing was due in this period' },
    np: count(P.length, 'project'), G: ORDER.map(st => { const L = P.filter(p => p.status === st), c = statusColors(st); return { st, bg: c.bg, fg: c.fg, k: L.length, I: L.slice(0, 5).map(p => ({ s: cover(p.cover), n: p.name })), go: `/projects?status=${encodeURIComponent(st)}` }; }).filter(x => x.k),
    owe: money(bills.reduce((a, x) => a + x.b.left, 0)), bills: bills.slice(0, 3).map(({ i, b }) => ({ co: companyOf(billedTo(i, w.clients)), d: b.status === 'Overdue' ? `Overdue since ${longDate(i.due)}` : `Due ${longDate(i.due)}`, c: b.status === 'Overdue' ? 'var(--status-overdue-text)' : 'var(--slate)', a: money(b.left), go: `/finance/${i.id}` })),
    tip: !!tip, tipT: tip?.title ?? '', tipX: tip?.text ?? '', ctx: '/copilot',
  };
}
export type AnalyticsVM = ReturnType<typeof useAnalytics>;
export function Analytics() { return <AnalyticsView vm={useAnalytics()} />; }

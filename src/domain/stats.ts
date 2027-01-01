import { addDays, addMonths, longDate, monthName, shortMonth, today } from './dates';
import { sampleData } from './sample';
import type { Day, Workspace } from './types';

export interface Bar { label: string; earned: number; done: number }
export interface Stats { by: 'week' | 'month'; span: string; bars: Bar[]; earned: number; done: number; planned: number; overdue: number; /** True when these numbers include the example history. */ history: boolean }
export type Range = 'this' | 'last' | '3' | '6';

/** Work from before the example workspace begins, so there are trends to show. */
const HISTORY: Record<string, { earned: number; done: number; weeks?: [number[], number[]] }> = {
  '2026-07': { earned: 38000, done: 18 }, '2026-08': { earned: 31000, done: 20 }, '2026-09': { earned: 52000, done: 24 }, '2026-10': { earned: 44000, done: 22 }, '2026-11': { earned: 36000, done: 27 },
  '2026-12': { earned: 70500, done: 28, weeks: [[42500, 0, 0, 28000], [8, 9, 5, 6]] },
};
const PLANNED: Partial<Record<Range, number>> = { last: 35, 3: 91, 6: 162 };
const inside = (d: Day | undefined, a: Day, b: Day) => !!d && d >= a && d <= b;

/** The history already counts what the example invoices and tasks had at the start, so only later changes are added. */
function activity(w: Workspace) {
  const s = w.sample ? sampleData() : null, paid = new Map(s?.invoices.map(i => [i.id, i.payments.length])), done = new Set(s?.tasks.filter(t => t.status === 'Completed').map(t => t.id)), known = new Set(s?.tasks.map(t => t.id));
  return {
    payments: w.invoices.filter(i => i.stage !== 'Cancelled').flatMap(i => i.payments.slice(i.sample ? paid.get(i.id) ?? 0 : 0)), finished: w.tasks.filter(t => t.status === 'Completed' && !(t.sample && done.has(t.id))),
    due: w.tasks.filter(t => t.due && !(t.sample && known.has(t.id) && t.due < today())),
  };
}
export function rangeDates(r: Range): [Day, Day] { const first = addMonths(today(), 0), last = (m: Day) => addDays(addMonths(m, 1), -1); return r === 'this' ? [first, last(first)] : r === 'last' ? [addMonths(first, -1), addDays(first, -1)] : [addMonths(first, -r), addDays(first, -1)]; }
export function stats(w: Workspace, r: Range): Stats {
  const [a, b] = rangeDates(r), { payments, finished, due } = activity(w), week = r === 'this' || r === 'last', old = w.sample ? HISTORY : {}, parts: [string, Day, Day, number, number][] = [];
  if (week) { const m = a.slice(0, 7), W = old[m]?.weeks; [1, 8, 15, 22].forEach((d, i) => { const z = i === 3 ? b : addDays(a, d + 5); parts.push([`${d}–${+z.slice(8)}`, addDays(a, d - 1), z, W?.[0][i] ?? 0, W?.[1][i] ?? 0]); }); }
  else for (let m = a; m <= b; m = addMonths(m, 1)) { const h = old[m.slice(0, 7)]; parts.push([shortMonth(m), m, addDays(addMonths(m, 1), -1), h?.earned ?? 0, h?.done ?? 0]); }
  const bars = parts.map(([label, x, z, e, n]) => ({ label, earned: e + payments.filter(p => inside(p.date, x, z)).reduce((q, p) => q + p.amount, 0), done: n + finished.filter(t => inside(t.completedOn, x, z)).length }));
  const open = due.filter(t => t.status !== 'Completed' && inside(t.due, a, b)), count = finished.filter(t => inside(t.completedOn, a, b)).length, history = w.sample && PLANNED[r] !== undefined, names = [monthName(a), monthName(b)].map(x => x.split(' ')[0]);
  return { by: week ? 'week' : 'month', span: week ? `1 to ${longDate(b)}` : `${names[0]} to ${names[1]}, by month`, bars, earned: bars.reduce((q, x) => q + x.earned, 0), done: bars.reduce((q, x) => q + x.done, 0), planned: (history ? PLANNED[r]! : 0) + count + open.length, overdue: open.filter(t => t.due < today()).length, history };
}
export const hasHistory = (w: Workspace) => w.sample || w.invoices.some(i => i.payments.length) || w.tasks.some(t => t.status === 'Completed');

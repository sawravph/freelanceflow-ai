import { useState } from 'react';
import { segment } from '../components/form';
import { useParam } from '../components/params';
import { addDays, addMonths, daysBetween, longDate, monthName, startOfWeek, today, weekday } from '../domain/dates';
import { entries, type Entry, type EventKind } from '../domain/events';
import { count } from '../domain/format';
import { clock, layOut, workingDay } from '../domain/schedule';
import { useWorkspace } from '../store/app';
import { CalendarView } from './Calendar.view';

const LOOK: Record<EventKind, [string, string]> = { task: ['#E4EAF4', 'var(--ink-navy)'], milestone: ['var(--ink-navy)', 'var(--white)'], event: ['#D6E2FF', 'var(--deep-navy)'], payment: ['#FFE9BD', '#6E4200'] };
const ROW = 62;
const show = (e: Entry) => ({ t: e.title, h: e.path, bg: LOOK[e.kind][0], fg: LOOK[e.kind][1], fl: e.kind === 'milestone', w: e.kind === 'milestone' ? 600 : 500 });
const WEEK = [0, 1, 2, 3, 4, 5, 6];

function useCalendar() {
  const w = useWorkspace(), now = today(), [view, setView] = useParam<'month' | 'week'>('view', 'month'), [month, setMonth] = useState(0), [week, setWeek] = useState(0), byWeek = view === 'week', all = entries(w), first = addMonths(now, month), last = addDays(addMonths(now, month + 1), -1), ws = w.settings.weekStart;
  const weeks = [];
  for (let a = startOfWeek(first, ws); a <= last; a = addDays(a, 7)) {
    const b = addDays(a, 6), lanes: [number, number][][] = [], E = all.filter(e => e.from <= b && e.to >= a).map(e => {
      const c = Math.max(0, daysBetween(a, e.from)), z = Math.min(6, daysBetween(a, e.to)); let r = 0; while (lanes[r]?.some(q => q[0] <= z && q[1] >= c)) r++; (lanes[r] ??= []).push([c, z]);
      return { ...show(e), c: `${c + 1} / span ${z - c + 1}`, r: r + 2 };
    });
    weeks.push({ E, gr: `34px ${lanes.map(() => '30px').join(' ')} minmax(3px, 1fr)`, mh: E.length ? 128 : 76, D: WEEK.map(i => { const d = addDays(a, i), off = d.slice(0, 7) !== first.slice(0, 7), is = d === now, rest = ['Saturday', 'Sunday'].includes(weekday(d)); return { i: i + 1, n: +d.slice(8), sp: '1 / -1', bl: i ? '1px solid var(--divider)' : '0', bg: is ? '#F1F5FF' : rest || off ? '#FAFBFD' : 'transparent', fg: off ? '#5C6980' : 'var(--ink-navy)', now: is, nor: !is }; }) });
  }
  const w0 = addDays(startOfWeek(now, ws), week * 7), w1 = addDays(w0, 6), day = workingDay(w.settings), top = Math.floor(day.a), hrs = Array.from({ length: Math.ceil(day.b) - top }, (_, i) => `${top + i}:00`), blocks = byWeek ? layOut(w, w0, w1) : [];
  const wdays = WEEK.map(i => { const d = addDays(w0, i); return { n: `${weekday(d, 'short')} ${+d.slice(8)}${d === now ? ', today' : ''}`, fg: d === now ? 'var(--flow-cobalt)' : 'var(--ink-navy)', due: all.filter(e => e.from <= d && e.to >= d && !blocks.some(b => b.event && b.day === d && b.title === e.title)).map(show),
    b: blocks.filter(b => b.day === d).map(b => ({ t: b.title, tm: `${clock(b.start)} to ${clock(b.end)}`, y: (b.start - top) * ROW + 2, z: Math.max(24, (b.end - b.start) * ROW - 4), bg: LOOK[b.event ? 'event' : 'task'][0], fg: LOOK[b.event ? 'event' : 'task'][1], h: b.path })) }; });
  const a = byWeek ? w0 : first, z = byWeek ? w1 : last, inside = all.filter(e => e.from >= a && e.from <= z), n = (k: EventKind) => inside.filter(e => e.kind === k).length, sub = ([[n('milestone'), 'milestone'], [n('task'), 'task'], [n('payment'), 'payment']] as const).filter(x => x[0]).map(x => count(x[0], x[1])).join(', '), step = (k: number) => () => byWeek ? setWeek(week + k) : setMonth(month + k);
  return {
    heads: WEEK.map(i => weekday(addDays(w0, i), 'short')), hrs, weeks, wdays, month: !byWeek, week: byWeek, sg: segment(['month', 'week'], view, setView), ttl: byWeek ? `${longDate(w0)} to ${longDate(w1)}` : monthName(first), sub: sub ? `${sub} due` : 'Nothing due', pl: byWeek ? 'Previous week' : 'Previous month', nl: byWeek ? 'Next week' : 'Next month', prev: step(-1), next: step(1), now: () => { setMonth(0); setWeek(0); }, newT: '/tasks?new=1',
    noA: !inside.length, agenda: [...new Set(inside.map(e => e.from))].map(d => ({ n: `${weekday(d, 'short')} ${+d.slice(8)}`, fg: d === now ? 'var(--flow-cobalt)' : 'var(--ink-navy)', E: inside.filter(e => e.from === d).map(show) })),
  };
}
export type CalendarVM = ReturnType<typeof useCalendar>;
export function Calendar() { return <CalendarView vm={useCalendar()} />; }

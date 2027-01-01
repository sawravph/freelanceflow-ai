import type { Day, Settings, Workspace } from './types';
import { addDays, daysBetween, isWeekend, today } from './dates';
import { byDue } from './rules';
import { isBusy, proposeDay } from './planning';
export interface Block { day: Day; start: number; end: number; title: string; path: string; event: boolean }
const hour = (s: string) => { const [h, m] = s.split(':').map(Number); return (h || 0) + (m || 0) / 60; };
export const workingDay = (s: Settings) => { const a = hour(s.dayStart), b = hour(s.dayEnd); return b > a ? { a, b } : { a: 10, b: 17 }; };
/** Lays open tasks due by `last` into free working hours, today's plan first, with a break at 13:00. */
export function layOut(w: Pick<Workspace, 'tasks' | 'projects' | 'events' | 'settings'>, first: Day, last: Day): Block[] {
  const { a, b } = workingDay(w.settings), out: Block[] = [], now = today(), day1 = first > now ? first : now, lunch = b - a > 4 && a < 13 && b > 14;
  for (const e of w.events) if (daysBetween(e.from, e.to) >= 1) for (let d = e.from > first ? e.from : first; d <= e.to && d <= last; d = addDays(d, 1)) out.push({ day: d, start: a, end: Math.max(a + 1, b - 1), title: e.title, path: `/projects/${e.projectId}`, event: true });
  const slots: { day: Day; at: number; end: number }[] = [];
  for (let d = day1; d <= last; d = addDays(d, 1)) if (!isWeekend(d) && !isBusy(d, w.events)) slots.push(...(lunch ? [{ day: d, at: a, end: 13 }, { day: d, at: 14, end: b }] : [{ day: d, at: a, end: b }]));
  const plan = first <= now && last >= now ? proposeDay(w, w.settings).filter(p => p.task.status !== 'Completed') : [], off = new Set(w.projects.filter(p => p.archived || p.status === 'On Hold' || p.status === 'Cancelled').map(p => p.id));
  const used = new Map(plan.map(p => [p.task.id, p.hours])), rest = w.tasks.filter(t => t.status !== 'Completed' && t.due && t.due <= last && t.hours && !off.has(t.projectId)).sort(byDue);
  const queue = [...plan.map(p => ({ t: p.task, h: p.hours })), ...rest.map(t => ({ t, h: t.hours - (used.get(t.id) ?? 0) }))];
  for (const { t, h } of queue) { let left = h; while (left > 0.01) { const s = slots.find(x => x.end - x.at > 0.01); if (!s) return out; const n = Math.min(left, s.end - s.at); out.push({ day: s.day, start: s.at, end: s.at + n, title: t.name, path: `/tasks/${t.id}`, event: false }); s.at += n; left -= n; } }
  return out;
}
export const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

import type { CalendarEvent, Day, Project, Settings, Task, Workspace } from './types';
import { addDays, daysBetween, isWeekend, startOfWeek, today } from './dates';

type Source = Pick<Workspace, 'tasks' | 'projects' | 'events'>;
const RANK = { High: 0, Medium: 1, Low: 2 };
const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return (h || 0) * 60 + (m || 0); };
/** Working hours in a day, less a one-hour break on days longer than four hours. */
export function dayHours(s: Pick<Settings, 'dayStart' | 'dayEnd'>): number { const h = (mins(s.dayEnd) - mins(s.dayStart)) / 60; return h <= 0 ? 6 : h > 4 ? h - 1 : h; }
export const isBusy = (d: Day, events: CalendarEvent[]) => events.some(e => e.from <= d && e.to >= d && daysBetween(e.from, e.to) >= 1);
const active = (w: Source) => { const off = new Set(w.projects.filter(p => p.archived || p.status === 'On Hold' || p.status === 'Cancelled').map(p => p.id)); return w.tasks.filter(t => !off.has(t.projectId)); };

export interface Planned { task: Task; hours: number }
/** Overdue and due today first, then by priority, then by date, until the working day is full. */
export function proposeDay(w: Source, s: Settings): Planned[] {
  const now = today(), soon = addDays(now, 14), late = (t: Task) => t.due && t.due <= now ? 0 : 1;
  const list = active(w).filter(t => t.status === 'Completed' ? t.completedOn === now : (t.due && t.due <= soon) || t.status === 'In Progress')
    .sort((a, b) => late(a) - late(b) || RANK[a.priority] - RANK[b.priority] || ((a.due || '9') < (b.due || '9') ? -1 : (a.due || '9') > (b.due || '9') ? 1 : 0) || b.hours - a.hours);
  let left = dayHours(s); const out: Planned[] = [];
  for (const task of list) { const h = Math.min(task.hours || 1, left); if (h <= 0 && task.status !== 'Completed') continue; out.push({ task, hours: h > 0 ? h : task.hours || 1 }); left -= Math.max(h, 0); }
  return out;
}
/** The approved plan for today if there is one, otherwise a fresh proposal. */
export function dayPlan(w: Workspace): Planned[] {
  const saved = w.dayPlan;
  if (saved?.date === today() && saved.approved) {
    const got = saved.items.flatMap(i => { const task = w.tasks.find(t => t.id === i.taskId); return task ? [{ task, hours: i.hours }] : []; });
    if (got.length) return got;
  }
  return proposeDay(w, w.settings);
}

/** Work due by Saturday against the working hours left, skipping days filled by events. */
export function weekLoad(w: Source, s: Settings) {
  const now = today(), start = isWeekend(now) ? addDays(startOfWeek(now), 7) : now, end = addDays(startOfWeek(start), 5), perDay = dayHours(s);
  const days: Day[] = []; for (let d = start; d < end; d = addDays(d, 1)) if (!isWeekend(d)) days.push(d);
  const busy = days.filter(d => isBusy(d, w.events)), open = days.filter(d => !busy.includes(d));
  const need = active(w).filter(t => t.status !== 'Completed' && t.due && t.due <= end).reduce((a, t) => a + t.hours, 0);
  return { end, need, free: open.length * perDay, perDay, busy, open, blocks: w.events.filter(e => busy.some(d => e.from <= d && e.to >= d)) };
}
export interface Move { task: Task; project?: Project; from: Day; to: Day; need: number; free: number; nextMilestone?: { name: string; date: Day } }
/** When the week is nearly full, one task that can wait until Monday without touching a milestone. */
export function suggestMove(w: Source, s: Settings, closed: string[]): Move | null {
  const load = weekLoad(w, s); if (!load.need || load.need < load.free * 0.9) return null;
  const to = addDays(startOfWeek(load.end), 7);
  const pick = active(w).filter(t => t.status === 'To Do' && t.due && t.due > today() && t.due <= load.end && t.hours >= 1 && !closed.includes(`move:${t.id}:${t.due}`)).flatMap(task => {
    const project = w.projects.find(p => p.id === task.projectId); const stones = project?.milestones.filter(m => !m.done && m.date > today()).sort((a, b) => a.date < b.date ? -1 : 1) ?? [];
    if (project && project.due <= to) return [];
    return [{ task, project, from: task.due, to, need: load.need, free: load.free, nextMilestone: stones.find(m => m.date >= to) }];
  }).sort((a, b) => RANK[b.task.priority] - RANK[a.task.priority] || b.task.hours - a.task.hours);
  return pick[0] ?? null;
}

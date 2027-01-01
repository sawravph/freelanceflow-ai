import type { Day, Workspace } from './types';
import { bill } from './rules';
export type EventKind = 'task' | 'milestone' | 'event' | 'payment';
export interface Entry { from: Day; to: Day; kind: EventKind; title: string; path: string }
const ORDER: Record<EventKind, number> = { event: 0, milestone: 1, payment: 2, task: 3 };
type Source = Pick<Workspace, 'tasks' | 'projects' | 'invoices' | 'events'>;
/** Everything with a date, in date order: open tasks, milestones not reached, unpaid invoices and events. */
export function entries(w: Source): Entry[] {
  const out: Entry[] = [];
  const quiet = new Set(w.projects.filter(p => p.archived || p.status === 'Cancelled').map(p => p.id));
  for (const t of w.tasks) if (t.due && t.status !== 'Completed' && !quiet.has(t.projectId)) out.push({ from: t.due, to: t.due, kind: 'task', title: t.name, path: `/tasks/${t.id}` });
  for (const p of w.projects) if (!quiet.has(p.id)) for (const m of p.milestones) if (!m.done && m.date) out.push({ from: m.date, to: m.date, kind: 'milestone', title: m.name, path: `/projects/${p.id}` });
  for (const i of w.invoices) if (bill(i).open) out.push({ from: i.due, to: i.due, kind: 'payment', title: `${i.id} due`, path: `/finance/${i.id}` });
  for (const e of w.events) out.push({ from: e.from, to: e.to, kind: 'event', title: e.title, path: w.projects.some(p => p.id === e.projectId) ? `/projects/${e.projectId}` : '/calendar' });
  return out.sort((a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : ORDER[a.kind] - ORDER[b.kind]);
}

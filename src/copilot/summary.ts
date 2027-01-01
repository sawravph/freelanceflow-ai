import { longDate, relative, today } from '../domain/dates';
import { count, hours } from '../domain/format';
import { byDue } from '../domain/rules';
import type { Project, Workspace } from '../domain/types';
/** The short status shown on a project page, worked out from its tasks. */
export function projectSummary(p: Project, w: Workspace): { title: string; text: string } {
  if (!w.settings.seeWork) return { title: 'Copilot cannot see this project', text: 'Projects and tasks are switched off in Settings, so there is no summary.' };
  const open = w.tasks.filter(t => t.projectId === p.id && t.status !== 'Completed').sort(byDue), late = open.filter(t => t.due && t.due < today()).length, big = [...open].sort((a, b) => b.hours - a.hours)[0], basis = ' Based on task statuses right now.';
  const title = p.status === 'Completed' ? 'This project is delivered' : p.status === 'On Hold' ? 'This project is paused' : p.status === 'Cancelled' ? 'This project is closed' : !open.length ? 'Nothing is planned yet' : late ? `${count(late, 'task')} ${late === 1 ? 'is' : 'are'} overdue` : p.due < today() ? `The due date, ${longDate(p.due)}, has passed` : `On course for ${longDate(p.due)}`;
  if (!open.length) return { title, text: 'There are no open tasks to report on.' + basis };
  return { title, text: `${count(open.length, 'task')} ${open.length === 1 ? 'is' : 'are'} open. Next is ${open[0].name}${open[0].due ? `, due ${relative(open[0].due)}` : ''}${big.hours && big.id !== open[0].id ? `. The largest is ${big.name} at ${hours(big.hours)}` : ''}.${basis}` };
}

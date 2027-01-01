import { useState, type SyntheticEvent } from 'react';
import { useParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { useFlash } from '../components/flash';
import { useFields } from '../components/form';
import { NotFound } from '../components/NotFound';
import { copilot } from '../copilot/provider';
import { addDays, longDate, longFullDate, startOfWeek, today } from '../domain/dates';
import { count, hours, money, newId } from '../domain/format';
import { bill, byDue, companyOf, progress } from '../domain/rules';
import type { Project, Task } from '../domain/types';
import { add, patch, useApp, useWorkspace } from '../store/app';
import { ProjectDetailsView } from './ProjectDetails.view';

/** Next Monday, the usual due date offered for new work. */
export const nextMonday = () => addDays(startOfWeek(today()), 7);
export const newTask = (p: Partial<Task>): Task => ({ id: newId('t'), name: '', projectId: '', due: '', priority: 'Medium', hours: 0, status: 'To Do', description: '', steps: [], tags: '', log: [], ...p });

function useProjectDetails(p: Project) {
  const w = useWorkspace(), { update } = useApp.getState(), [show, setShow] = useState(false), [form, setForm] = useState<'' | 'task' | 'stone'>(''), [tried, setTried] = useState(false);
  const { v, on, set } = useFields({ tn: '', td: nextMonday(), th: '', mn: '', md: nextMonday() });
  const own = w.tasks.filter(t => t.projectId === p.id), open = own.filter(t => t.status !== 'Completed').sort(byDue), done = own.filter(t => t.status === 'Completed'), g = progress(p, w.tasks), client = w.clients.find(c => c.id === p.clientId);
  const invoiced = w.invoices.filter(i => i.projectId === p.id && i.stage === 'Shared').reduce((a, i) => a + bill(i).total, 0), stones = p.milestones.map((m, i) => ({ m, i })).sort((a, b) => a.m.date < b.m.date ? -1 : 1), next = stones.findIndex(x => !x.m.done);
  const names = [...(p.earlierNames ?? []), ...done.map(t => t.name)], more = g.done - names.length, c = statusColors(p.status), ai = copilot.projectSummary(p, w);
  const flip = (k: 'task' | 'stone') => () => { setForm(form === k ? '' : k); setTried(false); };
  return {
    v, on, n: p.name, co: companyOf(client), cv: cover(p.cover), st: p.archived ? `${p.status}, archived` : p.status, bg: c.bg, fg: c.fg, hasMS: stones.length > 0,
    MS: stones.map((x, i) => ({ n: x.m.name, d: (i === next ? 'Next, ' : '') + longDate(x.m.date), ok: x.m.done, open: i === next, bar: x.m.done ? 'var(--flow-cobalt)' : i === next ? 'linear-gradient(90deg, var(--flow-cobalt) 40%, #CBD3E0 40%)' : '#CBD3E0', go: () => update(patch('projects', p.id, { milestones: p.milestones.map((m, j) => j === x.i ? { ...m, done: true } : m) }), { say: `${x.m.name} marked as reached.` }) })),
    open: open.map(t => { const k = statusColors(t.status); return { n: t.name, m: `${t.due ? `Due ${longDate(t.due)}` : 'No date'}, ${t.priority.toLowerCase()} priority`, h: hours(t.hours), st: t.status, bg: k.bg, fg: k.fg, go: `/tasks/${t.id}` }; }), noT: !open.length, k: g.total ? `${g.done} of ${g.total} done` : '', un: p.notPlanned > 0, unT: `${count(p.notPlanned, 'more task')} not planned yet`,
    hasD: g.done > 0, show, flip: () => setShow(!show), lab: `${show ? 'Hide' : 'Show'} ${count(g.done, 'completed task')}`, dones: names.join(', ') + (more > 0 ? (names.length ? ', and ' : '') + count(more, 'earlier task') : '') + '.',
    aiT: ai.title, aiX: ai.text, desc: p.description || 'No description yet.', who: client?.name ?? 'No client', toC: client ? `/clients/${client.id}` : '/clients', a: longFullDate(p.start), b: longFullDate(p.due), pr: p.priority, cat: p.category, bud: p.budget ? money(p.budget) : 'Not set', inv: money(invoiced), iw: `${Math.min(100, p.budget ? invoiced / p.budget * 100 : 0)}%`,
    tform: form === 'task', mform: form === 'stone', addT: flip('task'), addM: flip('stone'), tErr: tried && !v.tn.trim(), mErr: tried && !v.mn.trim(),
    saveT: (e: SyntheticEvent) => { e.preventDefault(); const name = v.tn.trim(); if (!name) return setTried(true); update(add('tasks', newTask({ name, projectId: p.id, due: v.td, hours: Math.max(0, +v.th || 0) })), { say: `${name} was added. It is on your board too.` }); set({ tn: '', th: '' }); setForm(''); setTried(false); },
    saveM: (e: SyntheticEvent) => { e.preventDefault(); const name = v.mn.trim(); if (!name || !v.md) return setTried(true); update(patch('projects', p.id, { milestones: [...p.milestones, { name, date: v.md, done: false }] }), { say: `${name} was added to milestones and calendar.` }); set({ mn: '' }); setForm(''); setTried(false); },
    archT: p.archived ? 'Restore' : 'Archive', arch: () => update(patch('projects', p.id, { archived: !p.archived }), { say: p.archived ? `${p.name} is back in your projects.` : 'Archived. Find it in Projects by choosing the Archived status.' }),
    edit: `/projects/${p.id}/edit`, ctx: `/copilot?project=${p.id}`, upd: `/copilot?project=${p.id}&ask=update`, ...useFlash(),
  };
}
export type ProjectDetailsVM = ReturnType<typeof useProjectDetails>;
function Page({ p }: { p: Project }) { return <ProjectDetailsView vm={useProjectDetails(p)} />; }
export function ProjectDetails() { const { id } = useParams(), p = useWorkspace().projects.find(x => x.id === id); return p ? <Page key={p.id} p={p} /> : <NotFound what="project" back="All projects" to="/projects" />; }

import { useState, type SyntheticEvent } from 'react';
import { useParams } from 'react-router-dom';
import { cover } from '../components/covers';
import { handlers, segment } from '../components/form';
import { NotFound } from '../components/NotFound';
import { copilot } from '../copilot/provider';
import { shortDate } from '../domain/dates';
import { count, hours } from '../domain/format';
import { companyOf } from '../domain/rules';
import type { Task, TaskStatus } from '../domain/types';
import { patch, remove, useApp, useWorkspace } from '../store/app';
import { TaskDetailsView } from './TaskDetails.view';
import { moveTo } from './Tasks';

function useTaskDetails(t: Task) {
  const w = useWorkspace(), { update } = useApp.getState(), [del, setDel] = useState(false), [answer, setAnswer] = useState<'' | 'yes' | 'no'>('');
  // Text being typed is held here, so clearing a field does not fight the saved value.
  const [local, setLocal] = useState({ n: t.name, h: t.hours ? String(t.hours) : '', ns: '' }), v = { ...local, st: t.status as string, p: t.projectId, due: t.due, tags: t.tags };
  const save = (p: Partial<Task>) => update(patch('tasks', t.id, p));
  const on = handlers(v, (k, raw) => { const x = raw as string;
    if (k === 'n') { setLocal({ ...local, n: x }); save({ name: x.trim() || 'Untitled task' }); } else if (k === 'h') { setLocal({ ...local, h: x }); save({ hours: Math.max(0, +x || 0) }); } else if (k === 'ns') setLocal({ ...local, ns: x });
    else if (k === 'st') save(moveTo(t, x as TaskStatus)); else if (k === 'p') save({ projectId: x }); else if (k === 'due') save({ due: x }); else if (k === 'tags') save({ tags: x }); });
  const p = w.projects.find(x => x.id === t.projectId), left = t.steps.filter(s => !s.done).reduce((a, s) => a + s.hours, 0), fin = t.status === 'Completed', idea = copilot.missingStep(t, w);
  return {
    v, on, n: t.name, cv: p ? cover(p.cover) : '', psub: p ? `${p.name} for ${companyOf(w.clients.find(c => c.id === p.clientId))}` : 'Not linked to a project', desc: t.description || 'No description yet.',
    steps: t.steps.map((s, i) => ({ n: s.name, h: hours(s.hours), on: s.done, ln: s.done ? 'line-through' : 'none', go: () => save({ steps: t.steps.map((y, j) => j === i ? { ...y, done: !y.done } : y) }) })), stepT: t.steps.length ? `${t.steps.filter(s => s.done).length} of ${t.steps.length} done${left ? `, ${count(left, 'hour')} left` : ''}` : 'No steps yet',
    pO: [{ v: '', t: 'No project' }, ...w.projects.filter(x => !x.archived || x.id === t.projectId).map(x => ({ v: x.id, t: x.name }))], del, ask: () => setDel(!del), kill: () => { update(remove('tasks', t.id), { say: `${t.name} was deleted.`, canUndo: false, carry: true }); },
    doneLab: fin ? 'Reopen task' : 'Mark as completed', done: () => save(moveTo(t, fin ? 'In Progress' : 'Completed')), sg: segment(['Low', 'Medium', 'High'], t.priority, x => save({ priority: x })),
    sug: !!idea && !answer, sugT: idea?.title ?? '', sugX: idea?.why ?? '', nosug: !!answer, msg: answer === 'yes' ? 'You approved this step. It is now in the list.' : 'Suggestion dismissed. Nothing changed.',
    yes: () => { if (idea) save({ steps: [...t.steps, { name: idea.name, hours: idea.hours, done: false }], stepIdeaClosed: true }); setAnswer('yes'); }, no: () => { save({ stepIdeaClosed: true }); setAnswer('no'); },
    addS: (e: SyntheticEvent) => { e.preventDefault(); const name = local.ns.trim(); if (!name) return; save({ steps: [...t.steps, { name, hours: 0, done: false }] }); setLocal({ ...local, ns: '' }); },
    hasLog: t.log.length > 0, log: t.log.map(x => ({ d: shortDate(x.date), t: x.text })), ctx: t.projectId ? `/copilot?project=${t.projectId}` : '/copilot',
  };
}
export type TaskDetailsVM = ReturnType<typeof useTaskDetails>;
function Page({ t }: { t: Task }) { return <TaskDetailsView vm={useTaskDetails(t)} />; }
export function TaskDetails() { const { id } = useParams(), t = useWorkspace().tasks.find(x => x.id === id); return t ? <Page key={t.id} t={t} /> : <NotFound what="task" back="My Tasks" to="/tasks" />; }

import { useRef, useState, type DragEvent, type SyntheticEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { focusNext } from '../components/assist';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { useFlash } from '../components/flash';
import { segment, useFields } from '../components/form';
import { useParam } from '../components/params';
import { shortDate, today } from '../domain/dates';
import { count, hours } from '../domain/format';
import { byDue } from '../domain/rules';
import type { Priority, Task, TaskStatus } from '../domain/types';
import { add, patch, useApp, useWorkspace } from '../store/app';
import { newTask, nextMonday } from './ProjectDetails';
import { TasksView } from './Tasks.view';

const COLUMNS: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Completed'], ALL = 'All projects', ANY = 'Any priority';
const DOT: Record<TaskStatus, string> = { 'To Do': 'var(--dot-todo)', 'In Progress': 'var(--dot-progress)', 'In Review': 'var(--dot-review)', Completed: 'var(--dot-done)' };
/** Changes a status, notes it in the task's activity and remembers when it was completed. */
export const moveTo = (t: Task, status: TaskStatus): Partial<Task> => ({ status, completedOn: status === 'Completed' ? today() : undefined, doneFrom: undefined, log: [{ date: today(), text: status === 'Completed' ? 'You completed this task' : `You moved this task to ${status}` }, ...t.log] });

function useTasks() {
  const w = useWorkspace(), { update } = useApp.getState(), [params] = useSearchParams(), from = params.get('project') ?? '', [view, setView] = useParam<'board' | 'list'>('view', innerWidth <= 860 ? 'list' : 'board');
  const [form, setForm] = useState(params.has('new')), [tried, setTried] = useState(false), [menu, setMenu] = useState(''), dragged = useRef<string>('');
  const { v, on, set } = useFields({ q: '', p: from || ALL, pr: ANY, n: '', np: from, nd: nextMonday(), nh: '', npr: 'Medium' });
  const projects = w.projects.filter(p => !p.archived), shown = w.tasks.filter(t => !t.projectId || projects.some(p => p.id === t.projectId)), q = v.q.trim().toLowerCase(), filtered = !!q || v.p !== ALL || v.pr !== ANY;
  const move = (id: string, s: TaskStatus) => { const t = w.tasks.find(x => x.id === id); if (!t || t.status === s) return; setMenu(''); update(patch('tasks', id, moveTo(t, s)), { say: `${t.name} moved to ${s}.` }); };
  const all = shown.filter(t => (v.p === ALL || (t.projectId || '-') === v.p) && (v.pr === ANY || t.priority === v.pr) && t.name.toLowerCase().includes(q)).sort((a, b) => +(a.status === 'Completed') - +(b.status === 'Completed') || byDue(a, b)).map(t => {
    const p = projects.find(x => x.id === t.projectId), done = t.status === 'Completed', c = statusColors(t.status), isOpen = menu === t.id, urgent = t.priority === 'High' && !done;
    return { n: t.name, p: p?.name ?? 'No project', cv: p ? cover(p.cover) : '', due: shortDate(t.due), pr: t.priority, st: t.status, when: done ? `Done${t.completedOn ? ` ${shortDate(t.completedOn)}` : ''}` : `${t.due ? `Due ${shortDate(t.due)}` : 'No date'}${t.hours ? `, ${hours(t.hours)}` : ''}`, pc: urgent ? 'var(--status-overdue-text)' : 'var(--slate)', pw: t.priority === 'High' ? 600 : 400, bg: c.bg, fg: c.fg, go: `/tasks/${t.id}`,
      drag: (e: DragEvent) => { dragged.current = t.id; e.dataTransfer.setData('text/plain', t.name); }, mo: isOpen, me: isOpen ? '1' : '0', mb: isOpen ? 'var(--hover)' : 'transparent', mt: () => setMenu(isOpen ? '' : t.id), to: COLUMNS.filter(x => x !== t.status).map(x => ({ t: x, dt: DOT[x], go: () => { focusNext(`Move ${t.name}`); move(t.id, x); } })) };
  });
  const openN = shown.filter(t => t.status !== 'Completed').length;
  return {
    v, on, all, sub: shown.length ? `${count(openN, 'open task')} across all projects` : '', any: shown.length > 0, zero: !shown.length && !form, board: view === 'board' && all.length > 0, list: view === 'list' && all.length > 0, none: !all.length, sg: segment(['board', 'list'], view, setView),
    cols: COLUMNS.map(n => { const items = all.filter(t => t.st === n); return { n, items, k: items.length, none: !items.length && !filtered, dt: DOT[n], over: (e: DragEvent) => e.preventDefault(), drop: (e: DragEvent) => { e.preventDefault(); if (dragged.current) move(dragged.current, n); dragged.current = ''; } }; }),
    pO: [{ v: ALL, t: ALL }, ...projects.map(p => ({ v: p.id, t: p.name })), { v: '-', t: 'No project' }], npO: [{ v: '', t: 'No project' }, ...projects.filter(p => p.status !== 'Completed' && p.status !== 'Cancelled').map(p => ({ v: p.id, t: p.name }))],
    clear: () => set({ q: '', p: ALL, pr: ANY }), form, noform: !form, err: tried && !v.n.trim(), open: () => setForm(true), add: () => { setForm(!form); setTried(false); },
    save: (e: SyntheticEvent) => { e.preventDefault(); const name = v.n.trim(); if (!name) return setTried(true); update(add('tasks', newTask({ name, projectId: v.np, due: v.nd, hours: Math.max(0, +v.nh || 0), priority: v.npr as Priority })), { say: `${name} was added to To Do.` }); set({ n: '', nh: '' }); setForm(false); setTried(false); },
    ctx: '/copilot', ...useFlash(),
  };
}
export type TasksVM = ReturnType<typeof useTasks>;
export function Tasks() { return <TasksView vm={useTasks()} />; }

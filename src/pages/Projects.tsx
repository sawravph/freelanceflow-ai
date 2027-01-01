import { useState } from 'react';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { useFlash } from '../components/flash';
import { handlers, segment } from '../components/form';
import { useParam } from '../components/params';
import { shortDate } from '../domain/dates';
import { money } from '../domain/format';
import { companyOf, progress } from '../domain/rules';
import type { Project } from '../domain/types';
import { patch, useApp, useWorkspace } from '../store/app';
import { ProjectsView } from './Projects.view';

export const dueWord = (p: Project) => p.status === 'Completed' ? 'Delivered' : p.status === 'Cancelled' ? 'Closed' : 'Due';
export const barColor = (p: Project) => p.status === 'Completed' ? 'var(--dot-done)' : p.status === 'Cancelled' || p.status === 'On Hold' ? 'var(--border-control)' : 'var(--flow-cobalt)';

function useProjects() {
  const w = useWorkspace(), { update } = useApp.getState(), [view, setView] = useParam<'cards' | 'table'>('view', 'cards'), [st, setSt] = useParam<string>('status', 'All statuses'), [q, setQ] = useState(''), [del, setDel] = useState('');
  const v = { q, st }, on = handlers(v, (k, x) => k === 'q' ? setQ(x as string) : setSt(x as string));
  const live = w.projects.filter(p => !p.archived), archived = st === 'Archived', clientOf = (p: Project) => companyOf(w.clients.find(c => c.id === p.clientId));
  const L = (archived ? w.projects.filter(p => p.archived) : live.filter(p => st === 'All statuses' || p.status === st)).filter(p => (p.name + ' ' + clientOf(p)).toLowerCase().includes(q.trim().toLowerCase())).map(p => {
    const g = progress(p, w.tasks), c = statusColors(p.status);
    return { n: p.name, c: clientOf(p), st: p.status, cv: cover(p.cover), b: p.budget ? money(p.budget) : 'No budget', k: g.total ? `${g.done} of ${g.total}` : 'None yet', k0: `${g.done} of ${g.total}`, dw: dueWord(p), dd: shortDate(p.due), due: `${dueWord(p)} ${shortDate(p.due)}`, w: `${g.percent}%`, op: p.status === 'Cancelled' ? 0.55 : 1, bc: barColor(p), bg: c.bg, fg: c.fg, go: `/projects/${p.id}`,
      back: () => update(patch('projects', p.id, { archived: false }), { say: `${p.name} is back in your projects.` }), ask: () => setDel(p.id) };
  });
  const num = (...s: string[]) => live.filter(p => s.includes(p.status)).length, target = w.projects.find(p => p.id === del);
  const sub = ([[num('In Progress'), 'active'], [num('Not Started'), 'not started'], [num('On Hold'), 'on hold'], [num('Completed', 'Cancelled'), 'closed']] as const).filter(x => x[0]).map(x => x.join(' ')).join(', ');
  return {
    v, on, L, sub, any: w.projects.length > 0, zero: !w.projects.length, sg: segment(['cards', 'table'], view, setView), cards: view === 'cards' && L.length > 0 && !archived, table: view === 'table' && L.length > 0 && !archived, arch: archived && L.length > 0,
    none: !L.length, noneT: archived && !q ? 'Nothing archived' : 'No projects match', clear: () => { setQ(''); setSt('All statuses'); },
    del: !!target, delN: target?.name ?? '', keep: () => setDel(''),
    kill: () => { setDel(''); update(x => ({ ...x, projects: x.projects.filter(p => p.id !== del), tasks: x.tasks.filter(t => t.projectId !== del), events: x.events.filter(e => e.projectId !== del) }), { say: `${target?.name} was deleted.`, canUndo: false }); },
    ctx: '/copilot', newP: '/projects/new', ...useFlash(),
  };
}
export type ProjectsVM = ReturnType<typeof useProjects>;
export function Projects() { return <ProjectsView vm={useProjects()} />; }

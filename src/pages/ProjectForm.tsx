import { useState, type ChangeEvent } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { handlers, segment } from '../components/form';
import { readCover } from '../components/image';
import { NotFound } from '../components/NotFound';
import { useUnfinished } from '../components/unfinished';
import { monthName, shortDate, today, workdays } from '../domain/dates';
import { currencyWord, money, newId } from '../domain/format';
import { companyOf, progress } from '../domain/rules';
import type { Client, Priority, Project, ProjectStatus } from '../domain/types';
import { add, patch, pipe, useApp, useWorkspace } from '../store/app';
import { ProjectFormView } from './ProjectForm.view';

const CHOICES = [['Desk calendar', 'clinic'], ['Building model', 'iyer'], ['Coffee and menu', 'cafe'], ['Sketchbook and flower', 'fieldnote'], ['Phone with app icons', 'pilot'], ['Record and trumpet', 'jazz'], ['Fresh bread', 'crumb'], ['Pens and paper plane', 'studio']];
const AUTO: Record<string, string> = { 'App design': 'clinic', Website: 'iyer', Branding: 'cafe', Illustration: 'fieldnote' };
export const autoCover = (category: string) => AUTO[category] ?? 'studio';
export const blankClient = (p: Partial<Client>): Client => ({ id: newId('c'), name: '', company: '', email: '', phone: '', website: '', city: '', since: monthName(today()), note: '', ...p });
const NEW = '+';

function useProjectForm(p0: Project | undefined) {
  const w = useWorkspace(), { update } = useApp.getState(), forClient = useSearchParams()[0].get('client'), clients = w.clients.filter(c => !c.archived || c.id === p0?.clientId), own = p0?.cover.startsWith('data:');
  const f = useUnfinished(`project.${p0?.id ?? 'new'}`, () => ({
    name: p0?.name ?? '', client: p0 ? p0.clientId : forClient || clients[0]?.id || NEW, cat: p0?.category ?? 'Website', desc: p0?.description ?? '', a: p0?.start ?? today(), b: p0?.due ?? '', bud: p0?.budget ? String(p0.budget) : '', st: p0?.status ?? 'Not Started' as ProjectStatus,
    cn: '', cc: '', ce: '', priority: p0?.priority ?? 'Medium' as Priority, cv: p0 && !own ? p0.cover : '', up: own ? p0!.cover : '',
  }), !forClient);
  const { priority, cv, up, ...v } = f.value, on = handlers(v, (k, x) => f.set({ [k]: x })), [tried, setTried] = useState(false), [leave, setLeave] = useState(false), [upErr, setUpErr] = useState('');
  const bad = !!(v.a && v.b && v.b < v.a), newC = v.client === NEW, noname = !v.name.trim(), nocn = newC && !v.cn.trim(), valid = !noname && !bad && !!v.b && !nocn, days = workdays(v.a, v.b), shownCover = cv || autoCover(v.cat), budget = Math.max(0, +v.bud || 0), c = statusColors(v.st), g = p0 ? progress(p0, w.tasks) : null;
  const ring = (on: boolean) => on ? '0 0 0 2px var(--white), 0 0 0 4px var(--flow-cobalt)' : '0 0 0 1px rgb(23 35 63 / .12)', dateErr = bad || (tried && !v.b);
  return {
    v, on, newC, nocn: nocn && tried, noname: noname && tried, nob: tried && !v.b, bad, dl: dateErr ? '2px solid var(--status-overdue-text)' : '1px solid var(--border-control)', budL: `Budget in ${currencyWord()}`,
    clientO: [...(p0 && !p0.clientId ? [{ v: '', t: 'No client' }] : []), ...clients.map(x => ({ v: x.id, t: companyOf(x) })), { v: NEW, t: 'Add a new client' }], ttl: p0 ? 'Edit project' : 'New project', sv: p0 ? 'Save changes' : 'Save project', isNew: !p0, to: p0 ? `/projects/${p0.id}` : '/projects', valid, inval: !valid, try: () => setTried(true),
    kept: f.kept, keptT: p0 ? 'Your unfinished changes are still here.' : 'Your unfinished project is still here.', fresh: f.fresh, drop: () => { f.forget(); return p0 ? `/projects/${p0.id}` : '/projects'; },
    save: () => {
      const client = newC ? blankClient({ name: v.cn.trim(), company: v.cc.trim(), email: v.ce.trim() }) : null;
      const o = { name: v.name.trim(), clientId: client?.id ?? v.client, category: v.cat, description: v.desc.trim(), start: v.a || today(), due: v.b, budget, status: v.st, priority, cover: up || shownCover };
      const id = p0?.id ?? newId('p'), change = p0 ? patch('projects', id, o) : add('projects', { id, earlierDone: 0, notPlanned: 0, milestones: [{ name: 'Delivery', date: v.b, done: false }], ...o }, true);
      f.forget(); update(client ? pipe(add('clients', client), change) : change, { say: p0 ? 'Changes saved.' : `${o.name} was saved. Open it to add tasks.`, canUndo: false, carry: true });
    },
    cancel: () => setLeave(true), stay: () => setLeave(false), leave, dirty: f.dirty, clean: !f.dirty,
    cov: cover(up || shownCover), cn: up ? 'your own image' : CHOICES.find(x => x[1] === shownCover)?.[0] ?? 'Pens and paper plane', why: up ? 'Your own image.' : !cv ? `Picked automatically for ${v.cat}.` : 'You chose this one.', mine: !!up || !!cv, auto: () => { setUpErr(''); f.set({ cv: '', up: '' }); },
    ul: up ? 'Replace image' : 'Upload an image', fm: upErr || 'JPG, PNG or WebP, up to 5 MB.', fc: upErr ? 'var(--status-overdue-text)' : 'var(--slate)',
    file: async (e: ChangeEvent<HTMLInputElement>) => { const box = e.target, file = box.files?.[0]; if (!file) return; const r = await readCover(file); box.value = ''; if ('error' in r) setUpErr(r.error); else { setUpErr(''); f.set({ up: r.url }); } },
    covs: CHOICES.map(([n, k]) => { const sel = !up && shownCover === k; return { n, s: cover(k), sel, ring: ring(sel), go: () => { setUpErr(''); f.set({ cv: k, up: '' }); } }; }),
    shown: v.name || 'Untitled project', cshown: newC ? v.cc || v.cn || 'New client' : companyOf(clients.find(x => x.id === v.client)), days: String(days), fk: g?.total ? `${g.done} of ${g.total}` : 'None yet', fb: budget ? money(budget) : 'No budget', fw: v.st === 'Completed' ? 'Delivered' : v.st === 'Cancelled' ? 'Closed' : 'Due', fd: v.b ? shortDate(v.b) : 'Not set',
    rate: days && budget ? `${money(Math.round(budget / days))} per day` : 'no budget yet', bg: c.bg, fg: c.fg, sg: segment(['Low', 'Medium', 'High'], priority, x => f.set({ priority: x })),
  };
}
export type ProjectFormVM = ReturnType<typeof useProjectForm>;
function Form({ p }: { p?: Project }) { return <ProjectFormView vm={useProjectForm(p)} />; }
export function ProjectForm() {
  const { id } = useParams(), p = useWorkspace().projects.find(x => x.id === id);
  return id && !p ? <NotFound what="project" back="All projects" to="/projects" /> : <Form key={id ?? 'new'} p={p} />;
}

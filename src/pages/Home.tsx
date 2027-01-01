import { useState } from 'react';
import { RED, SLATE, statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { copilot } from '../copilot/provider';
import { addDays, hourNow, longDate, relative, today, weekday } from '../domain/dates';
import { entries } from '../domain/events';
import { count, firstName, hours, money } from '../domain/format';
import { dayPlan, type Move } from '../domain/planning';
import { bill, billedTo, byDue, companyOf, progress } from '../domain/rules';
import type { Task } from '../domain/types';
import { patch, useApp, useWorkspace } from '../store/app';
import { withSample } from '../store/workspace';
import { HomeView } from './Home.view';

export const toggleDone = (t: Task) => useApp.getState().update(patch('tasks', t.id, t.status === 'Completed' ? { status: t.doneFrom ?? 'To Do', completedOn: undefined, doneFrom: undefined } : { status: 'Completed', completedOn: today(), doneFrom: t.status }));

function useHome() {
  const w = useWorkspace(), { update } = useApp.getState(), now = today();
  const [choice, setChoice] = useState<{ idea: Move; done: 'yes' | 'no' } | null>(null);
  const plan = dayPlan(w), open = plan.filter(p => p.task.status !== 'Completed'), left = open.reduce((a, p) => a + p.hours, 0), projectOf = (id: string) => w.projects.find(p => p.id === id);
  const steps = [w.clients.length > 0, w.projects.length > 0, w.invoices.length > 0], stepN = steps.filter(Boolean).length, fresh = !w.sample && stepN < 3 && !w.tasks.length;
  const mark = (y: boolean) => ({ y, n: !y, bg: y ? 'var(--flow-cobalt)' : 'var(--white)', bd: y ? 'var(--flow-cobalt)' : 'var(--border-control)' });

  const first = open[0]?.task, stone = first && projectOf(first.projectId)?.milestones.filter(m => !m.done && m.date >= now).sort((a, b) => a.date < b.date ? -1 : 1)[0];
  const when = (d: string) => { const r = relative(d); return r === longDate(d) || /^[A-Z]/.test(r) ? `on ${r}` : r; };
  const sub = `${weekday(now)} ${longDate(now)}. ` + (first ? `Start with ${first.name}${stone ? `: ${stone.name} is ${when(stone.date)}` : ''}.` : plan.length ? 'Today’s tasks are done.' : 'Nothing is planned for today.');

  const all = entries(w), days = Array.from({ length: 7 }, (_, i) => {
    const from = addDays(now, i), to = i === 6 ? addDays(now, 13) : from;
    const list = i === 0 ? [{ t: `${count(open.length, 'task')} planned`, w: 400, c: 'var(--status-todo-text)', fl: false }, ...all.filter(e => e.kind !== 'task' && e.from <= now && e.to >= now).map(e => ({ t: e.title, w: e.kind === 'milestone' ? 600 : 400, c: e.kind === 'milestone' ? 'var(--ink-navy)' : 'var(--status-todo-text)', fl: e.kind === 'milestone' }))].slice(0, 3)
      : all.filter(e => e.from <= to && e.to >= from).map(e => ({ t: e.title + (i === 6 ? `, ${weekday(e.from < from ? from : e.from, 'short')}` : e.kind === 'task' ? ' due' : ''), fl: e.kind === 'milestone', w: e.kind === 'milestone' ? 600 : 400, c: e.kind === 'milestone' ? 'var(--ink-navy)' : 'var(--status-todo-text)' })).slice(0, 3);
    return { n: i === 6 ? 'Next 7 days' : `${weekday(from, 'short')} ${+from.slice(8)}${i ? '' : ', today'}`, L: list, bl: i ? '1px solid var(--divider)' : '0', bg: i ? 'transparent' : '#F1F5FF', fg: i ? 'var(--ink-navy)' : 'var(--flow-cobalt)' };
  });
  if (weekday(addDays(now, 6)) === 'Sunday') days[6].n = 'Next week';

  const live = copilot.weekMove(w), idea = choice?.idea ?? live, done = choice?.done ?? 'open';
  const text = !idea ? ['', '', ''] : {
    open: ['AI suggestion, not saved', `Move ${idea.task.name} to ${weekday(idea.to)} ${longDate(idea.to)}?`, `You have about ${idea.free} working hours before Saturday and ${idea.need} hours of work due. Moving this ${idea.task.hours}-hour task gives the rest of the week some room.`],
    yes: ['Approved by you', `${idea.task.name} is now due ${weekday(idea.to)} ${longDate(idea.to)}`, `Your calendar and board are updated.${idea.nextMilestone ? ` The date for ${idea.nextMilestone.name} has not changed.` : ''}`],
    no: ['Suggestion dismissed', 'Nothing changed', `${idea.task.name} is still due ${weekday(idea.from)} ${longDate(idea.from)}.`],
  }[done];
  const key = idea && `move:${idea.task.id}:${idea.from}`;
  const bills = w.invoices.map(i => ({ i, b: bill(i) })).filter(x => x.b.open).sort((a, b) => byDue(a.i, b.i));
  const active = w.projects.filter(p => p.status === 'In Progress' && !p.archived).sort(byDue).slice(0, 3), h = hourNow(), name = firstName(w.settings.name);
  return {
    nf: !fresh, fr: fresh, hi: `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}, ${name}`, welcome: `Welcome, ${name}`, sub, days,
    left: left ? `About ${count(left, 'hour')} left` : plan.length ? 'All done' : '', noTasks: !plan.length, noProjs: !active.length,
    tasks: plan.map(({ task: t, hours: n }) => { const d = t.status === 'Completed', c = statusColors(t.status); return { name: t.name, label: `Mark ${t.name} as ${d ? 'not completed' : 'completed'}`, meta: `${projectOf(t.projectId)?.name ?? 'No project'}, due ${relative(t.due)}`, hours: !t.hours ? '' : n < t.hours ? `${n} of ${t.hours} h` : hours(n), status: t.status, bg: c.bg, fg: c.fg, done: d, strike: d ? 'line-through' : 'none', go: `/tasks/${t.id}`, toggle: () => toggleDone(t) }; }),
    ai: !!idea, aiLabel: text[0], aiTitle: text[1], aiText: text[2], open: done === 'open', shut: done !== 'open',
    approve: () => { if (!idea) return; setChoice({ idea, done: 'yes' }); update(patch('tasks', idea.task.id, { due: idea.to })); },
    dismiss: () => { if (!idea || !key) return; setChoice({ idea, done: 'no' }); update(x => ({ ...x, closedIdeas: [...x.closedIdeas, key] })); },
    reopen: () => { if (!idea) return; setChoice(null); update(x => patch('tasks', idea.task.id, { due: idea.from })({ ...x, closedIdeas: x.closedIdeas.filter(c => c !== key) })); },
    projs: active.map(p => { const g = progress(p, w.tasks); return { n: p.name, cv: cover(p.cover), k: `${g.done} of ${g.total}`, due: `Due ${longDate(p.due)}`, w: `${g.percent}%`, go: `/projects/${p.id}` }; }),
    owed: bills.length > 0, owe: money(bills.reduce((a, x) => a + x.b.left, 0)),
    bills: bills.slice(0, 4).map(({ i, b }) => ({ co: companyOf(billedTo(i, w.clients)), d: b.status === 'Overdue' ? `Overdue since ${longDate(i.due)}` : `Due ${longDate(i.due)}`, c: b.status === 'Overdue' ? RED : SLATE, a: money(b.left), go: `/finance/${i.id}` })),
    ctx: '/copilot', newP: '/projects/new', s1: mark(steps[0]), s2: mark(steps[1]), s3: mark(steps[2]), stepN, toC: '/clients?new=1', toP: '/projects/new', toI: '/finance/new',
    sample: () => update(withSample),
  };
}
export type HomeVM = ReturnType<typeof useHome>;
export function Home() { return <HomeView vm={useHome()} />; }

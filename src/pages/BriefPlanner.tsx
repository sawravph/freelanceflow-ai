import { useEffect, useRef, useState } from 'react';
import { handlers } from '../components/form';
import { useOffline } from '../components/Frame';
import { useUnfinished } from '../components/unfinished';
import { copilot } from '../copilot/provider';
import { addDays, addWorkdays, isWeekend, longDate, startOfWeek, today } from '../domain/dates';
import { count, newId } from '../domain/format';
import { companyOf } from '../domain/rules';
import type { Day, Milestone, Task, Workspace } from '../domain/types';
import { add, pipe, useApp, useWorkspace } from '../store/app';
import { BriefPlannerView } from './BriefPlanner.view';
import { newTask } from './ProjectDetails';
import { autoCover } from './ProjectForm';

const EXAMPLE = 'We run three small clinics. Patients phone to book, and reception writes it in a paper diary. We want an app where patients can see free times, book, move or cancel a visit, and get a reminder the day before. Reception needs one shared list for all three clinics. It should be easy for older patients.';
interface Stage { n: string; k: number; on: boolean; T: { n: string; h: number; on: boolean }[] }
interface Plan { category: string; unsure: string[]; deadline?: Day; stages: Stage[] }
const workday = (d: Day) => d && isWeekend(d) ? addDays(startOfWeek(d), 7) : d;

function useBriefPlanner() {
  const w = useWorkspace(), { update } = useApp.getState(), offline = useOffline(), broken = useApp(s => s.demo.copilotError), clients = w.clients.filter(c => !c.archived);
  const f = useUnfinished('brief', () => ({ name: w.sample ? 'Clinic booking app' : '', cl: (w.sample && clients.find(c => c.company === 'Pilot Health')?.id) || clients[0]?.id || '', start: addDays(startOfWeek(today()), 14), brief: w.sample ? EXAMPLE : '', plan: null as Plan | null }));
  const { plan, ...v } = f.value, on = handlers(v, (k, x) => f.set({ [k]: x })), [busy, setBusy] = useState(false), [fail, setFail] = useState(''), [ok, setOk] = useState(''), [open, setOpen] = useState<number[]>([0]), back = useRef<((w: Workspace) => Workspace) | null>(null), turn = useRef(0);
  const make = async () => {
    if (!v.brief.trim()) return setFail('Paste the client’s message first.');
    const mine = ++turn.current; setBusy(true); setFail(''); setOk('');
    try {
      if (offline) throw new Error('offline');
      const [p] = await Promise.all([copilot.planBrief({ text: v.brief, start: v.start }, w), broken ? new Promise((_, no) => setTimeout(() => no(new Error('demo')), 900)) : null]);
      if (mine !== turn.current) return;
      f.set({ plan: { category: p.category, unsure: p.unsure, deadline: p.deadline, stages: p.stages.map(s => ({ n: s.name, k: s.days, on: true, T: s.tasks.map(t => ({ n: t.name, h: t.hours, on: true })) })) } }); setOpen([0]);
    } catch { if (mine === turn.current) setFail(offline ? 'You are offline. Your brief is kept, so you can try again when you reconnect.' : 'Copilot could not read the brief. It is kept, so you can try again.'); }
    if (mine === turn.current) setBusy(false);
  };
  // The example brief comes with its plan, so there is something to look at straight away.
  const first = useRef(false); useEffect(() => { if (!first.current && !plan && v.brief.trim()) void make(); first.current = true; }, []);

  const all = plan?.stages ?? [], saved = !!ok, act = all.filter(x => x.on), total = act.reduce((a, x) => a + x.k, 0), nt = act.reduce((a, x) => a + x.T.filter(t => t.on).length, 0), start = workday(v.start), end = start && total ? addWorkdays(start, total - 1) : '';
  const upd = (i: number, change: (x: Stage) => Partial<Stage>) => { if (plan) f.set({ plan: { ...plan, stages: all.map((x, j) => j === i ? { ...x, ...change(x) } : x) } }); };
  let c = 0;
  const S = all.map((x, i) => {
    const l = c, on_ = x.T.filter(t => t.on).length, shown = open.includes(i); if (x.on) c += x.k;
    return { n: x.n, on: x.on, open: shown, days: count(x.k, 'day'), op: x.on ? 'var(--ink-navy)' : 'var(--slate)', l: `${total ? l / total * 100 : 0}%`, w: `${x.on && total ? x.k / total * 100 : 0}%`, bb: saved ? 'var(--flow-cobalt)' : '#C98BDC', tl: `${shown ? 'Hide' : 'Show'} ${count(on_, 'task')}`,
      flip: () => setOpen(shown ? open.filter(k => k !== i) : [...open, i]), tog: () => upd(i, y => ({ on: !y.on })), less: () => upd(i, y => ({ k: Math.max(1, y.k - 1) })), more: () => upd(i, y => ({ k: Math.min(60, y.k + 1) })),
      T: x.T.map((t, k) => ({ n: t.n, h: `${t.h} h`, on: t.on, op: t.on ? 'var(--ink-navy)' : 'var(--slate)', tog: () => { if (!saved) upd(i, y => ({ T: y.T.map((q, j) => j === k ? { ...q, on: !q.on } : q) })); } })).filter(t => !saved || t.on) };
  }).filter(x => !saved || x.on);
  const yes = () => {
    if (!plan || !act.length || !start) return;
    const id = newId('p'), milestones: Milestone[] = [], tasks: Task[] = []; let h = 0;
    act.forEach((x, i) => {
      const a = addWorkdays(start, h), T = x.T.filter(t => t.on); h += x.k; milestones.push({ name: x.n, date: addWorkdays(start, h - 1), done: false });
      T.forEach((t, j) => tasks.push(newTask({ name: t.n, projectId: id, due: addWorkdays(a, Math.max(0, Math.round((j + 1) / T.length * x.k) - 1)), priority: i ? 'Medium' : 'High', hours: t.h, description: `Part of ${x.n}.` })));
    });
    back.current = update(pipe(add('projects', { id, name: v.name.trim() || 'Untitled project', clientId: clients.some(q => q.id === v.cl) ? v.cl : '', status: 'Not Started', start, due: end, budget: 0, priority: 'High', category: plan.category, cover: autoCover(plan.category), description: v.brief.trim(), milestones, earlierDone: 0, notPlanned: 0 }, true), q => ({ ...q, tasks: [...q.tasks, ...tasks] })));
    f.forget(); setOk(id);
  };
  const unsure = [...(plan?.unsure ?? []), ...(plan?.deadline && end && end > plan.deadline ? [`The brief asks for ${longDate(plan.deadline)}, but this plan ends on ${longDate(end)}.`] : [])];
  return {
    v, on, S, total, n: act.length, nt, unsure, sure: !!plan && !unsure.length, head: plan ? `${total} working days, ${count(act.length, 'stage')}, ${count(nt, 'task')}` : busy ? 'Making a plan' : 'No plan yet', clO: clients.length ? clients.map(q => ({ v: q.id, t: companyOf(q) })) : [{ v: '', t: 'No clients yet' }],
    range: !plan ? (busy ? '' : 'Paste what the client sent, then make a plan.') : end ? `${longDate(start)} to ${longDate(end)}` : v.start ? 'Choose at least one stage' : 'Choose a start date', draft: !saved, ok: saved, busy, show: !busy && !!plan, fail, lab: saved ? 'Approved by you' : plan ? 'AI-generated plan, not saved' : 'AI Copilot', pst: saved ? 'solid' : 'dashed', pc: saved ? 'var(--border-card)' : '#B679CD', pt: saved ? 'var(--flow-cobalt)' : 'var(--orchid-dark)',
    gen: busy ? 'Reading the brief' : plan ? 'Generate again' : 'Make a plan', make, cant: !act.length || !start, yes, undo: () => { if (back.current) update(back.current); setOk(''); f.set({}); }, toB: `/tasks?project=${ok}`, toP: `/projects/${ok}`,
  };
}
export type BriefPlannerVM = ReturnType<typeof useBriefPlanner>;
export function BriefPlanner() { return <BriefPlannerView vm={useBriefPlanner()} />; }

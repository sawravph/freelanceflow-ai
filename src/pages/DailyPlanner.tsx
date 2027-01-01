import { useRef, useState } from 'react';
import { cover } from '../components/covers';
import { copilot } from '../copilot/provider';
import { visible } from '../copilot/visible';
import { longDate, relative, today, weekday } from '../domain/dates';
import { count } from '../domain/format';
import { dayHours, weekLoad } from '../domain/planning';
import { clock, workingDay } from '../domain/schedule';
import type { Workspace } from '../domain/types';
import { patch, useApp, useWorkspace } from '../store/app';
import { DailyPlannerView } from './DailyPlanner.view';

const list = (x: string[]) => x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} and ${x.at(-1)}`;
function useDailyPlanner() {
  const w = useWorkspace(), { update } = useApp.getState(), S = w.settings, now = today(), mine = w.dayPlan?.date === now ? w.dayPlan : null, ok = !!mine?.approved, ideas = copilot.orderDay(w), [moved, setMoved] = useState(''), back = useRef<((w: Workspace) => Workspace) | null>(null);
  const items = (mine ? mine.items : ideas.map(i => ({ taskId: i.task.id, hours: i.hours }))).flatMap(i => { const t = w.tasks.find(x => x.id === i.taskId); return t && t.status !== 'Completed' ? [{ t, h: i.hours }] : []; });
  const save = (approved: boolean, order = items) => update(x => ({ ...x, dayPlan: { date: now, approved, items: order.map(i => ({ taskId: i.t.id, hours: i.h })) } }));
  const { a, b } = workingDay(S), lunch = b - a > 4; let at = a;
  const L = items.map(({ t, h }, i) => {
    const p = w.projects.find(x => x.id === t.projectId), from = at, swap = (d: number) => () => { const n = [...items]; if (!n[i + d]) return; [n[i], n[i + d]] = [n[i + d], n[i]]; save(false, n); }; at += h; if (lunch && from < 13 && at >= 13) at++;
    return { n: t.name, p: p?.name ?? 'No project', cv: cover(p?.cover ?? 'studio'), w: ideas.find(x => x.task.id === t.id)?.why ?? (t.due ? `Due ${relative(t.due)}.` : 'It has no due date.'), h, at: clock(from), first: i === 0, last: i === items.length - 1, up: swap(-1), down: swap(1), go: `/tasks/${t.id}` };
  });
  const load = weekLoad(visible(w), S), spare = load.free - load.need, block = load.blocks[0], days = (x: string[]) => list(x.map(d => weekday(d))), each = load.open.length ? `${days(load.open)} at ${load.perDay} hours${load.open.length > 1 ? ' each' : ''}` : '';
  const idea = copilot.weekMove(w), off = !S.seeWork;
  return {
    L, any: !off && L.length > 0, zero: off || !L.length, say: `${ok ? 'Order saved: ' : 'Order: '}${L.map(x => `${x.at} ${x.n}`).join(', ')}`, sub: `${weekday(now)} ${longDate(now)}, ${clock(a)} to ${clock(b)}${lunch ? ' with a one-hour break' : ''}`,
    ok, draft: !ok, one: L[0]?.n ?? '', start: L[0]?.go ?? '/tasks', lab: ok ? 'Your order for today' : 'AI suggestion, not saved', pst: ok ? 'solid' : 'dashed', pc: ok ? 'var(--border-card)' : '#B679CD', pt: ok ? 'var(--flow-cobalt)' : 'var(--orchid-dark)', yes: () => { save(true); }, undo: () => { save(false); },
    need: load.need, free: load.free, hours: dayHours(S), spare: count(Math.abs(spare), 'hour'), sl: spare < 0 ? 'too many this week.' : spare <= 1 ? 'spare this week. It is tight.' : 'spare this week. That is comfortable.', pw: `${load.free ? Math.min(100, load.need / load.free * 100) : load.need ? 100 : 0}%`,
    week: !S.seeCalendar ? 'Copilot cannot see your calendar, so events are not counted here.' : block ? `The ${block.title} takes all of ${days(load.busy)}. ${each ? `That leaves ${each}.` : 'No free days are left this week.'}` : each ? `You have ${each}.` : 'No working days are left this week.',
    open: !!idea && !moved, shut: !!moved, msg: moved, moveT: idea ? `Move ${idea.task.name} to ${longDate(idea.to)}?` : '', moveX: idea ? `${idea.nextMilestone ? `It is not needed before ${idea.nextMilestone.name} on ${longDate(idea.nextMilestone.date)}.` : 'No milestone depends on it before then.'} Moving it frees ${count(idea.task.hours, 'hour')} this week.` : '', keepT: idea ? `Keep ${weekday(idea.from)}` : '',
    mv: () => { if (!idea) return; back.current = update(patch('tasks', idea.task.id, { due: idea.to })); setMoved(`Approved. ${idea.task.name} is now due on ${longDate(idea.to)}.`); },
    keep: () => { if (!idea) return; back.current = update(x => ({ ...x, closedIdeas: [...x.closedIdeas, `move:${idea.task.id}:${idea.from}`] })); setMoved(`Kept. ${idea.task.name} is still due on ${weekday(idea.from)} ${longDate(idea.from)}.`); },
    back: () => { if (back.current) update(back.current); setMoved(''); },
    zT: off ? 'Copilot cannot see your tasks' : 'Nothing to plan yet', zX: off ? 'Projects and tasks are switched off in Settings. Switch them on and Copilot can suggest an order for your day.' : 'Add tasks with a due date and rough hours, and Copilot can suggest an order for your day.', zB: off ? 'Open Copilot settings' : 'Add a task', zTo: off ? '/settings?tab=cop' : '/tasks?new=1',
  };
}
export type DailyPlannerVM = ReturnType<typeof useDailyPlanner>;
export function DailyPlanner() { return <DailyPlannerView vm={useDailyPlanner()} />; }

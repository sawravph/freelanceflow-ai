import { isBusy, proposeDay } from '../domain/planning';
import { longDate, relative, today, weekday } from '../domain/dates';
import { firstName, money } from '../domain/format';
import { bill, byDue, progress } from '../domain/rules';
import type { Workspace } from '../domain/types';
import { answer } from './answers';
import { planFromBrief } from './brief';
import type { CopilotProvider, DaySlot, Draft } from './provider';
import { suggestStep, suggestWeekMove } from './suggestions';
import { projectSummary } from './summary';
import { trend } from './trend';
import { visible } from './visible';

const pause = (ms: number) => new Promise(r => setTimeout(r, ms));
const words = ['', 'One hour', 'Two hours', 'Three hours', 'Four hours', 'Five hours', 'Six hours'];

function orderDay(w: Workspace): DaySlot[] {
  const s = visible(w); if (!s.settings.seeWork) return [];
  const now = today(), open = s.tasks.filter(t => t.status !== 'Completed'), biggest = Math.max(0, ...open.map(t => t.hours));
  const blocked = s.events.filter(e => e.from > now).sort((a, b) => a.from < b.from ? -1 : 1).find(e => isBusy(e.from, s.events));
  return proposeDay(s, s.settings).filter(p => p.task.status !== 'Completed').map(({ task, hours }) => {
    const project = s.projects.find(p => p.id === task.projectId), stone = project?.milestones.filter(m => !m.done && m.date >= now).sort((a, b) => a.date < b.date ? -1 : 1)[0], due = relative(task.due), part = hours < task.hours;
    const first = !task.due ? 'It has no due date.' : task.due < now ? `Was due on ${longDate(task.due)}.` : `Due ${due}.`;
    const why = part && task.hours === biggest ? `The largest piece left. ${words[hours] ?? `${hours} hours`} today makes a clear start${blocked ? ` before the ${blocked.title} on ${weekday(blocked.from)}` : ''}.`
      : task.status === 'In Review' ? `${first} It is waiting on feedback, so a quick answer keeps it moving.`
      : stone && task.priority === 'High' ? `${first} ${stone.name} on ${longDate(stone.date)} comes next in this project.`
      : !task.hours ? `${first} It has no estimate, so one hour is a guess.` : `${first} ${task.priority} priority.`;
    return { task, hours, why };
  });
}
function clientDraft(clientId: string, w: Workspace): Draft | null {
  const s = visible(w), c = s.clients.find(x => x.id === clientId); if (!c || !s.settings.seeWork) return null;
  const mine = s.projects.filter(p => p.clientId === c.id), p = mine.filter(x => x.status === 'In Progress').sort(byDue)[0] ?? mine.find(x => x.status === 'Not Started'); if (!p) return null;
  const g = progress(p, s.tasks), late = s.invoices.filter(i => i.clientId === c.id).find(i => bill(i).status === 'Overdue');
  const body = g.done ? `${p.name} has ${g.done} of ${g.total} tasks done and is due on ${longDate(p.due)}.` : p.start >= today() ? `I start ${p.name} on ${longDate(p.start)}. It is due on ${longDate(p.due)}.` : `I am working on ${p.name}. It is due on ${longDate(p.due)}.`;
  const end = late ? ` Invoice ${late.id} for ${money(bill(late).left)} was due on ${longDate(late.due)}. Could you let me know when to expect it?` : ' Tell me if anything has changed on your side.';
  return { text: `Hi ${firstName(c.name)}, ${body}${end}`, projectId: p.id, sees: s.settings.seeInvoices ? 'Copilot used projects, tasks and invoices.' : 'Copilot cannot see invoices, so it left payments out.' };
}

/** Copilot without an AI service: rules and templates that read the live workspace. */
export const simulated: CopilotProvider = {
  async ask(q, w) { await pause(900); return answer(q, visible(w)); },
  async planBrief(b) { await pause(900); return planFromBrief(b); },
  orderDay, clientDraft, trend, weekMove: suggestWeekMove, missingStep: suggestStep, projectSummary,
};

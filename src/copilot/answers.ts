import { longDate, relative, today } from '../domain/dates';
import { count, firstName, hours, money } from '../domain/format';
import { proposeDay, weekLoad } from '../domain/planning';
import { bill, byDue, companyOf, progress } from '../domain/rules';
import type { Project, Task } from '../domain/types';
import type { Intent, Question, Reply } from './provider';
import type { Visible } from './visible';

export const PROMPTS: Record<Exclude<Intent, 'unsure' | 'money'>, string> = { focus: 'What should I prioritize today?', risk: 'Show me my upcoming deadlines.', sum: 'Summarize my project progress.', update: 'Draft a client update.' };
export function intentOf(text: string): Intent {
  const t = text.toLowerCase();
  return /invoice|payment|\bpaid\b|\bowes?\b|\bowed\b|money|earn/.test(t) ? 'money' : /update|message|draft|email|write to/.test(t) ? 'update' : /deadline|\bdue\b|risk|late|overdue|upcoming|calendar/.test(t) ? 'risk' : /priorit|today|focus|next|first|start/.test(t) ? 'focus' : /summar|progress|status|how is|how's/.test(t) ? 'sum' : 'unsure';
}
const open = (s: Visible, p?: Project) => s.tasks.filter(t => t.status !== 'Completed' && (!p || t.projectId === p.id)).sort(byDue);
const line = (t: Task) => `${t.name}${t.hours ? `, ${hours(t.hours)}` : ''}${t.due ? `. ${t.due < today() ? `Was due ${longDate(t.due)}` : `Due ${relative(t.due)}`}.` : '.'}`;
const settings = { label: 'Open Copilot settings', to: '/settings?tab=cop' };

/** Finds the project a question is about: chosen, named in the text, or the client's. */
function about(q: Question, s: Visible): Project | undefined {
  const t = q.text.toLowerCase(), by = (name: string) => name.trim().length > 2 && t.includes(name.toLowerCase());
  return s.projects.find(p => p.id === q.projectId) ?? s.projects.find(p => by(p.name)) ?? s.clients.filter(c => by(firstName(c.name)) || by(c.company)).map(c => s.projects.find(p => p.clientId === c.id && p.status === 'In Progress') ?? s.projects.find(p => p.clientId === c.id)).find(Boolean)
    ?? s.projects.find(p => p.name.toLowerCase().split(/\s+/).some(x => x.length > 4 && !['website', 'design', 'project'].includes(x) && new RegExp(`\\b${x.replace(/[^a-z0-9]/g, '')}\\b`).test(t)));
}
export function answer(q: Question, s: Visible): Reply {
  const intent = q.intent ?? intentOf(q.text), p = about(q, s), set = s.settings, me = firstName(set.name), base = { intent, projectId: p?.id };
  if (intent !== 'money' && !set.seeWork) return { ...base, heading: 'I cannot see your projects and tasks.', points: ['They are switched off in Settings.', 'Switch them on and ask again, or open My Tasks yourself.'], basis: 'I never use anything that is switched off.', action: settings };
  if (intent === 'money') {
    if (!set.seeInvoices) return { ...base, heading: 'I cannot see your invoices and payments.', points: ['They are switched off in Settings.', 'Finance shows who owes you and what is overdue.'], basis: 'I never use anything that is switched off.', action: settings };
    const due = s.invoices.map(i => ({ i, b: bill(i) })).filter(x => x.b.open).sort((a, b) => byDue(a.i, b.i)), late = due.filter(x => x.b.status === 'Overdue'), total = due.reduce((a, x) => a + x.b.left, 0);
    if (!due.length) return { ...base, heading: 'Nobody owes you anything right now.', points: ['Every shared invoice is paid.'], basis: 'I used your invoices and recorded payments.', action: { label: 'Open Finance', to: '/finance' } };
    return { ...base, heading: `${money(total)} is waiting to be paid${late.length ? `, and ${money(late.reduce((a, x) => a + x.b.left, 0))} of it is overdue` : ''}.`, points: due.slice(0, 4).map(({ i, b }) => `${companyOf(s.clients.find(c => c.id === i.clientId))}: ${i.id}, ${money(b.left)}, ${b.status === 'Overdue' ? 'overdue since' : 'due'} ${longDate(i.due)}.`), basis: 'I used your invoices and recorded payments.', action: late[0] ? { label: 'Send a reminder', to: `/finance/${late[0].i.id}/share` } : { label: 'Open Finance', to: '/finance' } };
  }
  if (!s.tasks.length && !s.projects.length) return { ...base, heading: 'I need some work to look at first.', points: ['Add a project with a due date.', 'Add two or three tasks with rough hours.'], basis: 'I would rather ask than guess.', action: { label: 'Create a project', to: '/projects/new' } };
  if (intent === 'unsure') return { ...base, heading: 'I need a little more detail to answer that.', points: ['Which project or client is this about?', 'What would you like back: a plan, a summary or a message?'], basis: 'I would rather ask than guess.', action: { label: 'Choose a project', to: '/projects' } };

  if (intent === 'focus') {
    if (p) { const o = open(s, p); return { ...base, heading: o[0] ? `Start with ${o[0].name}.` : 'Nothing is planned for this project yet.', points: o.slice(0, 3).map(line), basis: 'I used due dates, priorities and your hour estimates.', action: { label: 'Open project', to: `/projects/${p.id}` } }; }
    const plan = proposeDay(s, set).filter(x => x.task.status !== 'Completed'), review = plan.find(x => x.task.status === 'In Review'), guessed = plan.some(x => !x.task.hours);
    if (!plan.length) return { ...base, heading: 'Nothing is pressing today.', points: ['No open task is due in the next two weeks.'], basis: 'I used due dates and task statuses.', action: { label: 'Open my tasks', to: '/tasks' } };
    return { ...base, heading: `Start with ${plan[0].task.name}.`, points: plan.map(({ task: t, hours: h }) => { const stone = s.projects.find(x => x.id === t.projectId)?.milestones.filter(m => !m.done && m.date >= today()).sort((a, b) => a.date < b.date ? -1 : 1)[0]; return `${t.name}, ${h < t.hours ? `${h} of ${t.hours}` : h} h. ${!t.due ? 'No due date' : t.due < today() ? `Was due ${longDate(t.due)}` : `Due ${relative(t.due)}`}${stone && t.priority === 'High' ? `, and ${stone.name} follows on ${longDate(stone.date)}` : ''}.`; }),
      basis: `I used due dates, priorities and your hour estimates.${review ? ` I have not seen the feedback on ${review.task.name}, so its hours are a guess.` : guessed ? ' Tasks without an estimate count as one hour, which is a guess.' : ''}`, action: { label: 'Open daily plan', to: '/copilot/today' } };
  }
  if (intent === 'risk') {
    const stones = (p ? [p] : s.projects.filter(x => x.status !== 'Cancelled' && x.status !== 'On Hold')).flatMap(x => x.milestones.filter(m => !m.done && m.date).map(m => ({ ...m, p: x }))).sort((a, b) => a.date < b.date ? -1 : 1), action = { label: 'Open calendar', to: '/calendar' };
    if (p) return { ...base, heading: stones[0] ? `The next milestone is ${stones[0].name} on ${longDate(stones[0].date)}.` : 'No milestones are left.', points: open(s, p).slice(0, 4).map(line), basis: 'I used due dates and milestones from this project.', action };
    const o = open(s).filter(t => t.due), late = o.filter(t => t.due < today()), load = weekLoad(s, set), next = o.find(t => t.due >= today()), same = o.filter(t => t.due === next?.due), after = o.filter(t => t.due > load.end).slice(0, 2), close = stones.filter(m => m.date >= today()).slice(0, 2);
    return { ...base, heading: close.length > 1 ? `Two milestones are close: ${close[0].name} on ${longDate(close[0].date)} and ${close[1].name} on ${longDate(close[1].date)}.` : close[0] ? `The next milestone is ${close[0].name} on ${longDate(close[0].date)}.` : next ? `The next deadline is ${next.name}, ${relative(next.due)}.` : 'Nothing with a date is coming up.',
      points: [late.length ? `Overdue: ${late.map(t => t.name).slice(0, 3).join(', ')}.` : '', next ? `Due ${relative(next.due)}: ${same.map(t => t.name).join(' and ')}.` : '', load.need ? `Due by Saturday: ${count(load.need, 'hour')} of work, with about ${load.free} working hours free.` : '', after.length ? `After that: ${after.map(t => `${t.name} on ${longDate(t.due)}`).join(' and ')}.` : ''].filter(Boolean),
      basis: !set.seeCalendar ? 'I cannot see your calendar, so the free hours leave out your events.' : `The free hours assume a ${load.perDay}-hour working day${load.blocks[0] ? ` and no other work during ${load.blocks[0].title}` : ''}.`, action };
  }
  const main = p ?? s.projects.filter(x => x.status === 'In Progress').sort((a, b) => b.budget - a.budget || byDue(a, b))[0] ?? s.projects[0];
  if (!main) return { ...base, heading: 'There is no project to report on yet.', points: ['Create a project, then link your tasks to it.'], basis: 'I would rather ask than guess.', action: { label: 'Create a project', to: '/projects/new' } };
  const g = progress(main, s.tasks), o = open(s, main), stone = main.milestones.filter(m => !m.done).sort((a, b) => a.date < b.date ? -1 : 1)[0], client = s.clients.find(c => c.id === main.clientId);
  if (intent === 'update') {
    const who = client ? firstName(client.name) : 'there';
    return { ...base, projectId: main.id, heading: `Here is a draft for ${client ? who : 'your client'}. Edit it before you send it.`, points: [], draft: `Hi ${who},\n\n${main.name} has ${g.done} of ${g.total} tasks done.${o[0] ? ` Next is ${o[0].name}${o[0].due ? `, due ${longDate(o[0].due)}` : ''}.` : ''}\n\nWe are working toward ${longDate(main.due)}. Tell me if anything has changed on your side.\n\nThank you,\n${me}`, basis: client ? 'I used task statuses only. Add anything you agreed on by phone.' : 'I used task statuses only. I cannot see who the client is, so add their name.', action: client ? { label: 'Open client', to: `/clients/${client.id}` } : { label: 'Open project', to: `/projects/${main.id}` } };
  }
  const big = [...o].sort((a, b) => b.hours - a.hours)[0];
  return { ...base, projectId: p?.id, heading: `${main.name} has ${g.done} of ${g.total} tasks completed.`, points: [stone ? `Next milestone: ${stone.name} on ${longDate(stone.date)}.` : 'No milestones are left.', o[0] ? `Next task: ${o[0].name}${o[0].due ? `, due ${relative(o[0].due)}` : ''}.` : 'No open tasks.', big?.hours ? `Largest piece left: ${big.name}, ${hours(big.hours)}.` : 'No hour estimates yet.'], basis: 'This covers one project. Open another project and ask there to compare them.', action: { label: 'Open project', to: `/projects/${main.id}` } };
}
export const dayLabel = (d: string) => { const r = relative(d); return r === 'today' ? 'Today' : r === 'yesterday' ? 'Yesterday' : longDate(d); };

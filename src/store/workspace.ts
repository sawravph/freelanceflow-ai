import type { Settings, Workspace } from '../domain/types';
import { sampleData } from '../domain/sample';

export const SAMPLE_SETTINGS: Settings = {
  name: 'Alex Mathew', email: 'alex@alexmathew.example', job: 'Creative', jobOther: '', city: 'Kochi', workspace: 'Alex Mathew Design',
  currency: 'Indian rupee (₹)', timeZone: 'Kolkata (GMT+5:30)', weekStart: 'Monday', dayStart: '10:00', dayEnd: '17:00',
  seeWork: true, seeCalendar: true, seeClients: true, seeInvoices: false, notifyDeadlines: true, notifyOverdue: true, notifyRisks: true, notifyWeekly: false,
  address: 'Kochi, Kerala, India', gstin: '', accountName: 'Alex Mathew', bank: 'Sample Bank', accountNumber: '000012345678', ifsc: 'SMPL0001234', upi: 'alex@samplebank', terms: '14',
};
const code = () => Math.random().toString(36).slice(2, 8).padEnd(6, '0');
export function emptyWorkspace(name = '', email = ''): Workspace {
  return {
    clients: [], projects: [], tasks: [], invoices: [], events: [],
    settings: { ...SAMPLE_SETTINGS, name, email, city: '', workspace: '', address: '', accountName: name, bank: '', accountNumber: '', ifsc: '', upi: '' },
    sample: false, dayPlan: null, closedIdeas: [], chats: [], unfinished: {}, code: code(),
  };
}
export function demoWorkspace(): Workspace { return { ...withSample(emptyWorkspace()), settings: { ...SAMPLE_SETTINGS }, code: 'alex' }; }

/** Adds the example data beside anything already there. An invoice number in use is skipped. */
export function withSample(w: Workspace): Workspace {
  const s = sampleData(), join = <T extends { id: string }>(mine: T[], extra: T[]) => { const own = new Set(mine.map(x => x.id)); return [...extra.filter(x => !own.has(x.id)), ...mine]; };
  return {
    ...w, clients: join(w.clients, s.clients), projects: join(w.projects, s.projects), tasks: join(w.tasks, s.tasks), invoices: join(w.invoices, s.invoices), events: join(w.events, s.events),
    chats: [...SAMPLE_CHATS, ...w.chats.filter(c => !c.sample)], sample: true, dayPlan: null,
  };
}
/** Takes the example data out and keeps everything the person made. */
export function withoutSample(w: Workspace): Workspace {
  const mine = <T extends { sample?: boolean }>(l: T[]) => l.filter(x => !x.sample);
  const clients = mine(w.clients), projects = mine(w.projects), keepC = new Set(clients.map(c => c.id)), keepP = new Set(projects.map(p => p.id));
  return {
    ...w, clients, projects: projects.map(p => keepC.has(p.clientId) ? p : { ...p, clientId: '' }), tasks: mine(w.tasks).map(t => keepP.has(t.projectId) ? t : { ...t, projectId: '' }),
    invoices: mine(w.invoices).map(i => ({ ...i, clientId: keepC.has(i.clientId) ? i.clientId : '', projectId: keepP.has(i.projectId) ? i.projectId : '' })), events: mine(w.events), chats: mine(w.chats), sample: false, dayPlan: null, closedIdeas: [],
  };
}
const SAMPLE_CHATS: Workspace['chats'] = [
  { id: 'chat-today', question: 'What should I prioritize today?', title: 'Priorities for today', date: '2027-01-04', intent: 'focus', sample: true },
  { id: 'chat-risk', question: 'Show me my upcoming deadlines.', title: 'Upcoming deadlines', date: '2027-01-03', intent: 'risk', sample: true },
  { id: 'chat-sum', question: 'Summarize my project progress.', title: 'Portfolio progress', date: '2027-01-02', intent: 'sum', projectId: 'portfolio', sample: true },
  { id: 'chat-update', question: 'Draft a client update.', title: 'Update for Rohan', date: '2026-12-30', intent: 'update', projectId: 'portfolio', sample: true },
];

import { beforeEach, describe, expect, it } from 'vitest';
import { setClock } from '../domain/dates';
import type { Settings } from '../domain/types';
import { demoWorkspace, emptyWorkspace } from '../store/workspace';
import { answer, intentOf } from './answers';
import { findDate, planFromBrief } from './brief';
import { simulated } from './simulated';
import { visible } from './visible';

const CLINIC = 'We run three small clinics. Patients phone to book, and reception writes it in a paper diary. We want an app where patients can see free times, book, move or cancel a visit, and get a reminder the day before. Reception needs one shared list for all three clinics. It should be easy for older patients.';
const w = demoWorkspace(), off = (p: Partial<Settings>) => ({ ...w, settings: { ...w.settings, ...p } }), plan = (text: string) => planFromBrief({ text, start: '2027-01-18' });
beforeEach(() => setClock({ sample: true, timeZone: 'Kolkata (GMT+5:30)' }));

describe('plans from a brief', () => {
  it('gives the designed clinic plan for the clinic brief', () => { const p = plan(CLINIC); expect(p.stages.map(s => [s.name, s.days, s.tasks.length])).toEqual([['Research and discovery', 4, 3], ['Information architecture', 3, 2], ['Wireframing', 5, 2], ['UI design', 10, 3], ['Prototype and testing', 5, 3], ['Final handoff', 3, 2]]); expect(p.stages[0].tasks[1].name).toBe('Interview the reception team'); expect(p.unsure.slice(0, 2)).toEqual(['The brief does not name a launch date.', 'It does not say if login already exists.']); });
  it('changes with the brief', () => { const a = plan('A website for a bakery with six pages, photos and an order form. Launch by 15 March.'), b = plan('We need eight illustrations for a magazine about birds.'); expect(a.category).toBe('Website'); expect(a.deadline).toBe('2027-03-15'); expect(JSON.stringify(a)).toContain('Five page layouts'); expect(b.category).toBe('Illustration'); expect(JSON.stringify(b)).toContain('eight final'); });
  it('is honest when the brief says little', () => expect(plan('Help me with something').unsure.join(' ')).toMatch(/could not tell.*very short/));
  it('reads dates', () => { expect(findDate('ready by March 3rd', '2027-01-18')).toBe('2027-03-03'); expect(findDate('by 5 January', '2027-01-18')).toBe('2028-01-05'); expect(findDate('soon', '2027-01-18')).toBeUndefined(); });
});
describe('answers use live work', () => {
  it('names the real first task and changes when it is done', () => { const q = { text: 'What should I prioritize today?' }; expect(answer(q, visible(w)).heading).toBe('Start with Order form fixes.'); const done = { ...w, tasks: w.tasks.map(t => t.id === 'form' ? { ...t, status: 'Completed' as const } : t) }; expect(answer(q, visible(done)).heading).toBe('Start with Homepage design.'); });
  it('finds the project in the question', () => { expect(answer({ text: 'How is the bakery going?' }, visible(w)).projectId).toBe('bakery'); expect(answer({ text: 'Draft a message to Daniel' }, visible(w)).projectId).toBe('blog'); });
  it('sorts questions', () => expect(['Who owes me money?', 'What is due soon?', 'Write to Rohan', 'What first?', 'Tell me a joke'].map(intentOf)).toEqual(['money', 'risk', 'update', 'focus', 'unsure']));
  it('asks for work when there is none', () => expect(answer({ text: 'Summarize progress' }, visible(emptyWorkspace())).heading).toBe('I need some work to look at first.'));
});
describe('privacy switches', () => {
  const ALL = ['What should I prioritize today?', 'Upcoming deadlines', 'Summarize my progress', 'Draft a client update', 'Who owes me money?'];
  const said = (s: Partial<Settings>) => ALL.map(text => JSON.stringify(answer({ text }, visible(off(s))))).join(' ');
  it('keeps invoices out, which is how it starts', () => { expect(said({})).not.toMatch(/INV-|₹/); expect(said({ seeInvoices: true })).toContain('INV-013'); });
  it('keeps work out', () => { const s = off({ seeWork: false }), t = said({ seeWork: false }); for (const x of [...w.tasks, ...w.projects]) expect(t).not.toContain(x.name); expect(simulated.orderDay(s)).toEqual([]); expect(simulated.weekMove(s)).toBeNull(); expect(simulated.missingStep(w.tasks.find(x => x.id === 'page')!, s)).toBeNull(); expect(simulated.clientDraft('rohan', s)).toBeNull(); });
  it('keeps clients out', () => { expect(said({ seeClients: false })).not.toMatch(/Rohan|Leela|Iyer Architects/); expect(simulated.clientDraft('rohan', off({ seeClients: false }))).toBeNull(); });
  it('keeps the calendar out', () => { expect(said({ seeCalendar: false })).not.toContain('workshop'); expect(simulated.weekMove(off({ seeCalendar: false }))).toBeNull(); });
  it('never mixes clients in a draft', () => { const d = simulated.clientDraft('leela', off({ seeInvoices: true }))!.text; expect(d).toContain('INV-013'); expect(d).not.toMatch(/Rohan|Portfolio|INV-014/); });
});

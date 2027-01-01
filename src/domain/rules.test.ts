import { beforeEach, describe, expect, it } from 'vitest';
import { addMonths, addWorkdays, relative, setClock, startOfWeek, today, workdays } from './dates';
import { money, setCurrency } from './format';
import { entries } from './events';
import { dayHours, proposeDay, suggestMove, weekLoad } from './planning';
import { bill, invoiceDoc, nextInvoiceId, progress } from './rules';
import type { Invoice } from './types';
import { demoWorkspace } from '../store/workspace';

const w = demoWorkspace(), find = (id: string) => w.invoices.find(i => i.id === id)!;
const make = (p: Partial<Invoice>): Invoice => ({ id: 'INV-100', clientId: 'rohan', projectId: 'portfolio', title: 'Test', stage: 'Shared', issued: '2027-01-01', due: '2027-01-15', rows: [{ title: 'A', detail: '', qty: 3, rate: 1000 }], gst: 0, note: '', payments: [], log: [], ...p });
beforeEach(() => { setClock({ sample: true, timeZone: 'Kolkata (GMT+5:30)' }); setCurrency('Indian rupee (₹)'); });

describe('invoice totals', () => {
  it('adds rows', () => expect(bill(find('INV-014')).total).toBe(48000));
  it('adds GST to the subtotal', () => expect(bill(make({ gst: 18 }))).toMatchObject({ subtotal: 3000, tax: 540, total: 3540 }));
  it('handles part quantities without rounding errors', () => expect(bill(make({ rows: [{ title: 'A', detail: '', qty: 0.1, rate: 3 }, { title: 'B', detail: '', qty: 0.2, rate: 3 }] })).total).toBe(0.9));
  it('takes part payments off what is left', () => expect(bill(make({ payments: [{ amount: 1000, date: '2027-01-02' }] }))).toMatchObject({ received: 1000, left: 2000, status: 'Part paid', open: true }));
  it('never shows less than nothing left', () => expect(bill(make({ payments: [{ amount: 5000, date: '2027-01-02' }] }))).toMatchObject({ left: 0, status: 'Paid' }));
});
describe('invoice status', () => {
  it('is overdue the day after the due date, not on it', () => { expect(bill(make({ due: '2027-01-04' })).status).toBe('Shared'); expect(bill(make({ due: '2027-01-03' })).status).toBe('Overdue'); });
  it('stays overdue when part paid late', () => expect(bill(make({ due: '2027-01-03', payments: [{ amount: 1, date: '2027-01-02' }] })).status).toBe('Overdue'));
  it('keeps drafts and cancelled invoices out of money owed', () => { expect(bill(find('INV-015'))).toMatchObject({ status: 'Draft', open: false }); expect(bill(find('INV-009'))).toMatchObject({ status: 'Cancelled', open: false }); });
  it('matches every status in the sample', () => expect(w.invoices.map(i => bill(i).status)).toEqual(['Draft', 'Shared', 'Overdue', 'Paid', 'Paid', 'Paid', 'Cancelled', 'Paid']));
  it('numbers the next invoice', () => { expect(nextInvoiceId(w.invoices)).toBe('INV-016'); expect(nextInvoiceId([])).toBe('INV-001'); });
  it('shows what the client sees', () => expect(invoiceDoc(find('INV-014'), w, w.settings)).toMatchObject({ who: 'Rohan Iyer, Iyer Architects', big: '₹48,000', leftLabel: 'Total due', issued: '1 Jan 2027' }));
});
describe('money', () => {
  it('groups rupees the Indian way', () => { expect(money(120000)).toBe('₹1,20,000'); expect(money(12345678)).toBe('₹1,23,45,678'); expect(money(999.5)).toBe('₹999.50'); });
  it('follows the chosen currency', () => { setCurrency('US dollar ($)'); expect(money(120000)).toBe('$120,000'); });
});
describe('dates', () => {
  it('pins the sample workspace to 4 January 2027', () => expect(today()).toBe('2027-01-04'));
  it('uses the real day otherwise', () => { setClock({ sample: false, timeZone: 'Kolkata (GMT+5:30)' }); expect(Math.abs(+new Date(today()) - Date.now())).toBeLessThan(2 * 864e5); });
  it('says dates the way people do', () => expect(['2027-01-04', '2027-01-05', '2027-01-07', '2027-01-11', ''].map(relative)).toEqual(['today', 'tomorrow', 'Thursday', '11 January', 'no date']));
  it('counts and adds working days', () => { expect(workdays('2027-01-04', '2027-01-10')).toBe(5); expect(workdays('2027-01-10', '2027-01-04')).toBe(0); expect(addWorkdays('2027-01-08', 1)).toBe('2027-01-11'); });
  it('finds the start of the week and month', () => { expect(startOfWeek('2027-01-10')).toBe('2027-01-04'); expect(startOfWeek('2027-01-04', 'Sunday')).toBe('2027-01-03'); expect(addMonths('2027-01-31', 1)).toBe('2027-02-01'); });
});
describe('planning', () => {
  it('counts progress', () => expect(progress(w.projects[0], w.tasks)).toMatchObject({ done: 6, total: 10, percent: 60 }));
  it('plans the designed day', () => expect(proposeDay(w, w.settings).map(p => [p.task.id, p.hours])).toEqual([['form', 3], ['home', 1], ['page', 2]]));
  it('keeps the plan steady when a task is completed', () => { const t = w.tasks.map(x => x.id === 'page' ? { ...x, status: 'Completed' as const, completedOn: '2027-01-04' } : x); expect(proposeDay({ ...w, tasks: t }, w.settings).map(p => p.task.id)).toEqual(['form', 'home', 'page']); });
  it('weighs the week around the workshop', () => expect(weekLoad(w, w.settings)).toMatchObject({ need: 17, free: 18 }));
  it('suggests the task that can wait', () => { expect(suggestMove(w, w.settings, [])).toMatchObject({ task: { id: 'contact' }, to: '2027-01-11' }); expect(suggestMove(w, w.settings, ['move:contact:2027-01-08'])?.task.id).not.toBe('contact'); });
  it('reads working hours', () => { expect(dayHours({ dayStart: '10:00', dayEnd: '17:00' })).toBe(6); expect(dayHours({ dayStart: '17:00', dayEnd: '10:00' })).toBe(6); });
  it('lists only unpaid invoices and unreached milestones', () => { const e = entries(w); expect(e.filter(x => x.kind === 'payment').map(x => x.title)).toEqual(['INV-013 due', 'INV-014 due']); expect(e.some(x => x.title === 'Kick-off')).toBe(false); });
});

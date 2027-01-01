import { beforeEach, describe, expect, it } from 'vitest';
import { demoWorkspace, emptyWorkspace } from '../store/workspace';
import { exportFiles } from './csv';
import { setClock } from './dates';
import { layOut } from './schedule';
import { stats } from './stats';

const w = demoWorkspace(); beforeEach(() => setClock({ sample: true, timeZone: 'Kolkata (GMT+5:30)' }));
describe('analytics', () => {
  it('shows the designed history', () => { const d = stats(w, 'last'); expect([d.earned, d.done, d.planned, d.overdue]).toEqual([70500, 28, 35, 0]); expect(stats(w, '3').earned).toBe(150500); expect(stats(w, '6').bars.map(b => b.done)).toEqual([18, 20, 24, 22, 27, 28]); });
  it('adds a new payment and a finished task once', () => {
    const x = { ...w, invoices: w.invoices.map(i => i.id === 'INV-013' ? { ...i, payments: [...i.payments, { amount: 42500, date: '2027-01-04' }] } : i), tasks: w.tasks.map(t => t.id === 'form' ? { ...t, status: 'Completed' as const, completedOn: '2027-01-04' } : t) };
    expect(stats(w, 'this').earned).toBe(0); const s = stats(x, 'this'); expect([s.earned, s.done]).toEqual([42500, 1]); expect(stats(x, 'last').earned).toBe(70500); expect(s.planned).toBe(stats(w, 'this').planned);
  });
  it('starts at zero without sample data', () => { const s = stats(emptyWorkspace(), 'this'); expect([s.earned, s.done, s.planned]).toEqual([0, 0, 0]); });
});
describe('export', () => {
  it('makes three sheets that open correctly', () => { const f = exportFiles({ ...w, clients: [{ ...w.clients[0], name: '=SUM(A1)', note: 'Likes "quiet", calm\nwork' }] }); expect(f.map(x => x.name)).toEqual(['freelanceflow-projects.csv', 'freelanceflow-clients.csv', 'freelanceflow-invoices.csv']); expect(f[1].text).toContain("'=SUM(A1)"); expect(f[1].text).toContain('"Likes ""quiet"", calm\nwork"'); expect(f[2].text).toContain('INV-013'); });
});
describe('week view', () => {
  it('never overlaps, skips the workshop and keeps the break free', () => { const b = layOut(w, '2027-01-04', '2027-01-10'), work = b.filter(x => !x.event); expect(b.filter(x => x.event).map(x => x.day)).toEqual(['2027-01-06', '2027-01-07']); expect(work.some(x => ['2027-01-06', '2027-01-07'].includes(x.day))).toBe(false); for (const x of work) { expect(x.start >= 14 || x.end <= 13).toBe(true); for (const y of work) if (x !== y && x.day === y.day) expect(x.end <= y.start || y.end <= x.start).toBe(true); } expect(work[0].title).toBe('Order form fixes'); });
});

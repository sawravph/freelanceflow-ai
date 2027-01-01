import { bill, billedTo, companyOf, progress } from './rules';
import type { Workspace } from './types';
type Cell = string | number;
/** A text starting with = + - or @ is read as a formula by spreadsheets, so it gets a leading apostrophe. */
const cell = (x: Cell) => { const s = typeof x === 'string' && /^[=+\-@\t\r]/.test(x) ? `'${x}` : String(x); return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const sheet = (head: string[], rows: Cell[][]) => '\uFEFF' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n';
export function exportFiles(w: Workspace): { name: string; text: string }[] {
  const client = (id: string) => companyOf(w.clients.find(c => c.id === id)), project = (id: string) => w.projects.find(p => p.id === id)?.name ?? '', yes = (x?: boolean) => x ? 'Yes' : 'No';
  return [
    { name: 'freelanceflow-projects.csv', text: sheet(['Project', 'Client', 'Status', 'Category', 'Priority', 'Start', 'Due', 'Budget', 'Tasks done', 'Tasks', 'Archived'], w.projects.map(p => { const g = progress(p, w.tasks); return [p.name, client(p.clientId), p.status, p.category, p.priority, p.start, p.due, p.budget, g.done, g.total, yes(p.archived)]; })) },
    { name: 'freelanceflow-clients.csv', text: sheet(['Name', 'Company', 'Email', 'Phone', 'Website', 'City', 'Client since', 'Note', 'Archived'], w.clients.map(c => [c.name, c.company, c.email, c.phone, c.website, c.city, c.since, c.note, yes(c.archived)])) },
    { name: 'freelanceflow-invoices.csv', text: sheet(['Invoice', 'Client', 'Project', 'For', 'Status', 'Issued', 'Due', 'Subtotal', 'GST', 'Total', 'Received', 'Left to pay', 'Currency'], w.invoices.map(i => { const b = bill(i); return [i.id, companyOf(billedTo(i, w.clients)), project(i.projectId), i.title, b.status, i.issued, i.due, b.subtotal, b.tax, b.total, b.received, b.left, w.settings.currency]; })) },
  ];
}

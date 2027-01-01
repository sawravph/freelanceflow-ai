import { money, count } from './format';
import { fullDate, longDate, shortDate, today } from './dates';
import type { Client, Day, Invoice, InvoiceStatus, Project, Settings, Task, Workspace } from './types';

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Everything about an invoice that follows from its rows, payments and dates. */
export function bill(i: Invoice) {
  const subtotal = round2(i.rows.reduce((a, r) => a + r.qty * r.rate, 0));
  const tax = Math.round(subtotal * (i.gst || 0) / 100);
  const total = round2(subtotal + tax);
  const received = round2(i.payments.reduce((a, p) => a + p.amount, 0));
  const left = Math.max(0, round2(total - received));
  const status: InvoiceStatus = i.stage !== 'Shared' ? i.stage : received >= total ? 'Paid' : i.due < today() ? 'Overdue' : received ? 'Part paid' : 'Shared';
  const lastPaid = i.payments.at(-1)?.date ?? '';
  const when = status === 'Draft' ? 'Not shared' : status === 'Paid' ? 'Paid ' + shortDate(lastPaid) : status === 'Cancelled' ? 'Cancelled' : 'Due ' + shortDate(i.due);
  return { subtotal, tax, total, received, left, status, open: status === 'Shared' || status === 'Overdue' || status === 'Part paid', when, lastPaid };
}

export function progress(p: Project, tasks: Task[]) {
  const own = tasks.filter(t => t.projectId === p.id);
  const done = p.earlierDone + own.filter(t => t.status === 'Completed').length;
  const total = p.earlierDone + p.notPlanned + own.length;
  return { done, total, percent: total ? Math.round(done / total * 100) : 0 };
}

export const nextInvoiceId = (all: Invoice[]) => 'INV-' + String(Math.max(0, ...all.map(i => +i.id.slice(4) || 0)) + 1).padStart(3, '0');
type Named = Pick<Client, 'name' | 'company' | 'email'>;
export const companyOf = (c?: Named) => c ? c.company || c.name : 'No client';
/** Who an invoice is for, even after the client was deleted. */
export const billedTo = (i: Invoice, clients: Client[]): Named | undefined => clients.find(c => c.id === i.clientId) ?? i.billTo;
export const byDue = <T extends { due: Day }>(a: T, b: T) => (a.due || '9') < (b.due || '9') ? -1 : (a.due || '9') > (b.due || '9') ? 1 : 0;

/** The line used when an invoice has no note of its own. It names only the ways to pay that are filled in. */
function payText(s: Settings) { const ways = [s.bank && s.accountNumber ? 'bank transfer' : '', s.upi ? 'UPI' : ''].filter(Boolean).join(' or '); return `Payment${ways ? ' by ' + ways : ''} within ${s.terms} days.`; }
/** What a client sees on the invoice, already formatted. Shared by the page, the preview and the PDF. */
export function invoiceDoc(i: Invoice, w: Pick<Workspace, 'clients' | 'projects'>, s: Settings) {
  const b = bill(i), c = billedTo(i, w.clients), p = w.projects.find(x => x.id === i.projectId);
  const company = companyOf(c), part = b.received > 0 && b.left > 0, paid = b.received > 0 && !b.left;
  return {
    id: i.id, company, who: c ? c.name + (c.company && c.company !== c.name ? ', ' + c.company : '') : company, first: c ? c.name.split(' ')[0] : company, email: c?.email ?? '',
    issued: fullDate(i.issued), due: fullDate(i.due), dueLong: longDate(i.due) + ' ' + i.due.slice(0, 4),
    project: p ? p.name : i.title, cover: p?.cover ?? 'studio',
    rows: i.rows.map(r => ({ title: r.title || 'Untitled work', detail: r.detail, qty: `${r.qty} × ${money(r.rate)}`, amount: money(round2(r.qty * r.rate)) })),
    hasTax: b.tax > 0, subtotal: money(b.subtotal), gst: money(b.tax), gstLabel: `GST ${i.gst}%`, total: money(b.total),
    part, paid, unpaid: !paid, received: money(b.received), left: money(b.left), leftLabel: part ? 'Left to pay' : 'Total due', big: paid ? money(b.total) : money(b.left),
    workspace: s.workspace, from: s.email, address: s.address, gstin: s.gstin, hasGstin: !!s.gstin,
    accountName: s.accountName, bank: s.bank, accountNumber: s.accountNumber, ifsc: s.ifsc, upi: s.upi, hasUpi: !!s.upi, hasBank: !!(s.bank && s.accountNumber),
    terms: i.note || payText(s),
  };
}
export type InvoiceDoc = ReturnType<typeof invoiceDoc>;

/** Why a client cannot be deleted yet, or null when they can. */
export function clientDeleteBlock(id: string, projects: Project[]): string | null {
  const n = projects.filter(p => p.clientId === id).length; return n ? count(n, 'linked project') : null;
}

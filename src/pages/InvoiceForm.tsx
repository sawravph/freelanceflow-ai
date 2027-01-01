import { useState, type ChangeEvent } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { handlers } from '../components/form';
import { NotFound } from '../components/NotFound';
import { useUnfinished } from '../components/unfinished';
import { addDays, today } from '../domain/dates';
import { count, currencySymbol, money } from '../domain/format';
import { companyOf, invoiceDoc, nextInvoiceId } from '../domain/rules';
import type { Invoice, InvoiceStage } from '../domain/types';
import { add, patch, saveSettings, useApp, useWorkspace } from '../store/app';
import { InvoiceFormView } from './InvoiceForm.view';

interface Line { t: string; d: string; q: string; r: string }
const BLANK: Line = { t: '', d: '', q: '1', r: '' }, red = '2px solid var(--status-overdue-text)';
function useInvoiceForm(old: Invoice | undefined) {
  const w = useWorkspace(), { update } = useApp.getState(), [q] = useSearchParams(), copy = w.invoices.find(i => i.id === q.get('from')), src = old ?? copy, want = q.get('project'), S = w.settings, usable = w.projects.filter(p => p.status !== 'Cancelled' && !p.archived);
  const f = useUnfinished(`invoice.${old?.id ?? 'new'}`, () => ({ R: src ? src.rows.map(r => ({ t: r.title, d: r.detail, q: String(r.qty), r: String(r.rate) })) : [BLANK], p: src?.projectId || want || usable.find(p => p.status === 'In Progress')?.id || usable[0]?.id || '', iss: old?.issued ?? today(), due: old?.due ?? addDays(today(), +S.terms || 14), g: !!src?.gst, gst: src?.gst ? String(src.gst) : '18', note: src?.note ?? '' }), !want && !copy);
  const { R, ...v } = f.value, on = handlers(v, (k, x) => f.set({ [k]: x })), [tried, setTried] = useState(false), [leave, setLeave] = useState(false), id = old?.id ?? nextInvoiceId(w.invoices), P = w.projects.filter(p => usable.includes(p) || p.id === v.p), pr = P.find(p => p.id === v.p);
  const faults = R.map(r => [!r.t.trim(), !(+r.q > 0), !(+r.r > 0)]), good = R.filter((_, i) => !faults[i].some(Boolean)), bad = !!(v.iss && v.due && v.due < v.iss), rate = Math.min(100, Math.max(0, +v.gst || 0)), valid = !!pr && good.length === R.length && !bad && !!v.due && !!v.iss;
  const line = (i: number, k: keyof Line) => (e: ChangeEvent<HTMLInputElement>) => f.set({ R: R.map((r, j) => j === i ? { ...r, [k]: e.target.value } : r) });
  const made: Invoice = { id, clientId: pr?.clientId ?? '', projectId: v.p, title: good[0] ? good.length > 1 ? `${good[0].t.trim()} and ${count(good.length - 1, 'more line')}` : good[0].t.trim() : 'Untitled work', stage: 'Draft' as InvoiceStage, issued: v.iss || today(), due: v.due || today(), rows: R.map(r => ({ title: r.t.trim(), detail: r.d.trim(), qty: +r.q || 0, rate: +r.r || 0 })), gst: v.g ? rate : 0, note: v.note.trim(), payments: [], log: old?.log ?? [{ date: today(), text: 'Draft created' }] };
  const save = (say?: string) => { f.forget(); update(old ? patch('invoices', id, made) : add('invoices', made), say ? { say, canUndo: false, carry: true } : undefined); };
  const words = (x: boolean[]) => { const n = ['description', 'quantity above 0', 'rate above 0'].filter((_, k) => x[k]); return n.length > 2 ? `a ${n[0]}, a ${n[1]} and a ${n[2]}` : n.map(y => `a ${y}`).join(' and '); };
  return {
    v, on, x: invoiceDoc(made, w, S), ttl: old ? `Edit ${id}` : 'New invoice', valid, inval: !valid, try: () => setTried(true), noP: tried && !pr, bad, dl: bad || (tried && !v.due) ? red : '1px solid var(--border-control)', rateL: `Rate in ${currencySymbol()}`, pO: P.length ? P.map(p => ({ v: p.id, t: `${p.name}, ${companyOf(w.clients.find(c => c.id === p.clientId))}` })) : [{ v: '', t: 'No projects yet' }],
    kept: f.kept, keptT: old ? 'Your unfinished changes are still here.' : 'Your unfinished invoice is still here.', fresh: f.fresh, dirty: f.dirty, clean: !f.dirty, leave: leave && f.dirty, cancel: () => setLeave(true), stay: () => setLeave(false), drop: () => { f.forget(); return old ? `/finance/${id}` : '/finance'; }, canDraft: valid,
    R: R.map((r, i) => { const x = faults[i], on = tried && x.some(Boolean), flag = (y: boolean) => tried && y ? 'true' as const : 'false' as const; return { k: i + 1, t: r.t, d: r.d, q: r.q, r: r.r, a: money(Math.round((+r.q || 0) * (+r.r || 0) * 100) / 100), i0: flag(x[0]), i2: flag(x[1]), i3: flag(x[2]), ed: on ? `line-${i + 1}` : undefined, er: on ? `Line ${i + 1} needs ${words(x)}.` : '', only: R.length === 1, ot: line(i, 't'), od: line(i, 'd'), oq: line(i, 'q'), or: line(i, 'r'), x: () => R.length > 1 && f.set({ R: R.filter((_, j) => j !== i) }) }; }),
    addR: () => f.set({ R: [...R, BLANK] }), gsn: S.gstin, gso: (e: ChangeEvent<HTMLInputElement>) => saveSettings({ gstin: e.target.value.toUpperCase() }), saveD: () => { save(`${id} was saved as a draft.`); }, saveS: () => { save(); return `/finance/${id}/share`; },
  };
}
export type InvoiceFormVM = ReturnType<typeof useInvoiceForm>;
function Form({ i }: { i?: Invoice }) { return <InvoiceFormView vm={useInvoiceForm(i)} />; }
export function InvoiceForm() {
  const { id } = useParams(), [q] = useSearchParams(), i = useWorkspace().invoices.find(x => x.id === id);
  return id && i?.stage !== 'Draft' ? <NotFound what="draft" back="Finance" to="/finance" /> : <Form key={id ?? `new${q}`} i={i} />;
}

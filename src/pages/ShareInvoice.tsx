import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { copyText, segment, useFields } from '../components/form';
import { NotFound } from '../components/NotFound';
import { usePdf } from '../components/usePdf';
import { longDate, today } from '../domain/dates';
import { firstName, isEmail, money } from '../domain/format';
import { bill, invoiceDoc } from '../domain/rules';
import type { Invoice, Workspace } from '../domain/types';
import { patch, useApp, useWorkspace } from '../store/app';
import { ShareInvoiceView } from './ShareInvoice.view';

function useShareInvoice(i: Invoice) {
  const w = useWorkspace(), { update } = useApp.getState(), b = bill(i), x = invoiceDoc(i, w, w.settings), link = `${location.origin}/i/${w.code}/${i.id}`, late = b.status === 'Overdue', k = statusColors(b.status), [by, setBy] = useState<'link' | 'email'>('link'), [s, setS] = useState({ sent: false, err: false, copied: false, opened: false }), back = useRef<((w: Workspace) => Workspace) | null>(null);
  const { v, on } = useFields(() => ({ to: x.email, subj: late ? `Reminder: invoice ${i.id} was due on ${longDate(i.due)}` : `Invoice ${i.id} from ${x.workspace}`, msg: `Hi ${x.first},\n\n${late ? `Invoice ${i.id} for ${money(b.left)} was due on ${longDate(i.due)}. Could you let me know when to expect it?` : `Here is invoice ${i.id} for ${money(b.left)}. It is due on ${longDate(i.due)}.`}\n\nView it here: ${link}\n\nThank you,\n${firstName(w.settings.name)}` }));
  const was = i.log.filter(l => /^(Shared|Opened|Reminder)/.test(l.text)).at(-1), good = isEmail(v.to);
  return {
    v, on, x, yes: true, st: b.status, bg: k.bg, fg: k.fg, sub: `${x.company}. ${late ? `Due on ${longDate(i.due)}, not paid yet.` : was ? `${was.text} on ${longDate(was.date)}.` : 'Not shared yet.'}`, sg: segment(['link', 'email'], by, setBy), bylink: by === 'link', byemail: by === 'email', form: !s.sent, sent: s.sent, link,
    cpt: s.copied ? 'Copied' : 'Copy link', copyL: async () => { const ok = await copyText(link); setS(q => ({ ...q, copied: ok })); }, okE: good, badE: !good, err: s.err && !good, ln: s.err && !good ? '2px solid var(--status-overdue-text)' : '1px solid var(--border-control)', tryE: () => setS({ ...s, err: true }), sentM: () => setS({ ...s, opened: true }),
    mail: `mailto:${encodeURIComponent(v.to.trim())}?subject=${encodeURIComponent(v.subj)}&body=${encodeURIComponent(v.msg.replace(/\n/g, '\r\n'))}`, mk: s.copied || s.opened ? 'Did you share it?' : 'Already shared it?',
    mark: () => { back.current = update(patch('invoices', i.id, { stage: 'Shared', log: [...i.log, { date: today(), text: late ? 'Reminder shared' : `Shared with ${x.first}` }] })); setS({ ...s, sent: true }); }, undo: () => { if (back.current) update(back.current); setS({ ...s, sent: false }); }, toV: `/i/${w.code}/${i.id}`, ...usePdf(x),
  };
}
export type ShareInvoiceVM = ReturnType<typeof useShareInvoice>;
function Page({ i }: { i: Invoice }) { return <ShareInvoiceView vm={useShareInvoice(i)} />; }
export function ShareInvoice() { const { id } = useParams(), i = useWorkspace().invoices.find(x => x.id === id); return i && i.stage !== 'Cancelled' ? <Page key={i.id} i={i} /> : <NotFound what="invoice" back="Finance" to="/finance" />; }

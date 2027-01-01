import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { copyText } from '../components/form';
import { usePdf } from '../components/usePdf';
import { longDate } from '../domain/dates';
import { firstName, money } from '../domain/format';
import { bill, invoiceDoc } from '../domain/rules';
import type { Invoice, Workspace } from '../domain/types';
import { workspaceByCode } from '../store/app';
import { ClientInvoiceView } from './ClientInvoice.view';

function useClientInvoice(w: Workspace, i: Invoice) {
  const b = bill(i), x = invoiceDoc(i, w, w.settings), [copied, setCopied] = useState(false), me = firstName(w.settings.name), ways = [x.hasBank && 'bank transfer', x.hasUpi && 'UPI'].filter(Boolean).join(' and '), cancelled = b.status === 'Cancelled';
  return { x, me, owes: b.left > 0 && !cancelled, h: cancelled ? 'This invoice was cancelled' : !b.left ? 'Paid in full' : b.status === 'Overdue' ? `${money(b.left)} was due on ${longDate(i.due)}` : `${money(b.left)} due on ${longDate(i.due)}`, how: ways ? `${me} accepts ${ways}. Nothing is charged on this page.` : `Ask ${me} how to pay. Nothing is charged on this page.`, cpt: copied ? 'Copied' : 'Copy UPI ID', copy: async () => setCopied(await copyText(x.upi)), ...usePdf(x) };
}
export type ClientInvoiceVM = ReturnType<typeof useClientInvoice>;
function Page({ w, i }: { w: Workspace; i: Invoice }) { return <ClientInvoiceView vm={useClientInvoice(w, i)} />; }
/** What the client opens. It shows one invoice and nothing else from the workspace. */
export function ClientInvoice() {
  const { code = '', id } = useParams(), [w, setW] = useState(() => workspaceByCode(code)), i = w?.invoices.find(x => x.id === id);
  useEffect(() => { const again = (e: StorageEvent) => { if (e.key?.startsWith('freelanceflow.workspace.')) setW(workspaceByCode(code)); }; addEventListener('storage', again); return () => removeEventListener('storage', again); }, [code]);
  if (w && i) return <Page w={w} i={i} />;
  return <main id="main" tabIndex={-1} className="sheet" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}><div style={{ maxWidth: '44ch' }}><h1 className="page-title">This invoice cannot be shown</h1><p className="page-sub">The link may be wrong, or the invoice was made in another browser. In this prototype, links only open in the browser that made them.</p></div></main>;
}

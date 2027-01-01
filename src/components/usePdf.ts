import { useEffect, useRef, useState } from 'react';
import type { InvoiceDoc } from '../domain/rules';
import { downloadInvoice } from './download';
/** The Download PDF button and the words on it. */
export function usePdf(x: InvoiceDoc) {
  const [s, set] = useState<'' | 'busy' | 'done' | 'failed'>(''), timer = useRef(0); useEffect(() => () => clearTimeout(timer.current), []);
  return { dlt: { '': 'Download PDF', busy: 'Preparing PDF', done: 'PDF downloaded', failed: 'PDF failed, try again' }[s], down: async () => { if (s === 'busy') return; set('busy'); try { await downloadInvoice(x); set('done'); } catch (e) { console.error(e); set('failed'); } timer.current = window.setTimeout(() => set(''), 2500); } };
}

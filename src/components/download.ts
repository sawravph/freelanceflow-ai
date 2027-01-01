import type { InvoiceDoc } from '../domain/rules';
export function saveFile(name: string, data: Blob) { const a = document.createElement('a'), url = URL.createObjectURL(data); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 10_000); }
/** The PDF code is large, so it loads the first time someone asks for a PDF. */
export async function downloadInvoice(x: InvoiceDoc) { const { invoicePdf } = await import('../pdf/invoice'); saveFile(`${x.id}.pdf`, await invoicePdf(x)); }

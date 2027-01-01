import type { InvoiceDoc } from '../domain/rules';

const PAD = { small: '28px 30px 26px', medium: '36px 40px 32px', large: '40px 48px 36px' };
const line = { display: 'block', color: 'var(--slate)' } as const, name = { fontWeight: 600, overflowWrap: 'anywhere' } as const, head = { display: 'block', font: '700 20px/28px Manrope, sans-serif', letterSpacing: '-0.015em' } as const;
const Pair = ({ label, value }: { label: string; value: string }) => <div className="pair"><span className="muted">{label}</span><span className="num">{value}</span></div>;
/** The invoice as the client sees it. */
export function InvoicePaper({ x, size = 'large' }: { x: InvoiceDoc; size?: keyof typeof PAD }) {
  return (
    <article className="card" style={size === 'large' ? undefined : { borderRadius: 8 }}>
      <div className="pp" style={{ padding: PAD[size] }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
          <div style={{ minWidth: 0 }}>
            <b style={{ ...head, overflowWrap: 'anywhere' }}>{x.workspace}</b>
            <span style={{ ...line, overflowWrap: 'anywhere' }}>{x.address}</span>
            {x.hasGstin && <span style={line}>GSTIN {x.gstin}</span>}
          </div>
          <div style={{ textAlign: 'right', flex: 'none' }}><b style={head}>Invoice</b><span className="muted">{x.id}</span></div>
        </div>
        <div className="pm" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 1fr) minmax(0, 1fr)', gap: 16, margin: '30px 0 24px' }}>
          <div style={{ minWidth: 0 }}><span style={line}>Billed to</span><b style={name}>{x.who}</b><span style={{ display: 'block', overflowWrap: 'anywhere' }}>{x.email}</span></div>
          <div style={{ minWidth: 0 }}><span style={line}>Issued</span><b style={name}>{x.issued}</b></div>
          <div style={{ minWidth: 0 }}><span style={line}>Due</span><b style={name}>{x.due}</b></div>
        </div>
        <div style={{ borderTop: '1.5px solid var(--ink-navy)' }}>
          {x.rows.map((r, i) => (
            <div key={i} className="pl" style={{ display: 'flex', alignItems: 'baseline', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--divider)' }}>
              <div style={{ flex: 1, minWidth: 0 }}><b className="item-title" style={{ overflowWrap: 'anywhere' }}>{r.title}</b><span className="muted">{r.detail}</span></div>
              <span className="muted num" style={{ whiteSpace: 'nowrap' }}>{r.qty}</span>
              <span className="num" style={{ minWidth: 74, textAlign: 'right', fontWeight: 600 }}>{r.amount}</span>
            </div>
          ))}
        </div>
        {x.hasTax && <div style={{ paddingTop: 8 }}><Pair label="Subtotal" value={x.subtotal} /><Pair label={x.gstLabel} value={x.gst} /></div>}
        {x.part && <div style={{ paddingTop: 8 }}><Pair label="Invoice total" value={x.total} /><Pair label="Paid so far" value={x.received} /></div>}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, paddingTop: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>{x.paid ? 'Paid in full' : x.leftLabel}</span>
          <b className="num" style={{ font: '700 24px/32px Manrope, sans-serif' }}>{x.big}</b>
        </div>
        <div style={{ marginTop: 30, paddingTop: 16, borderTop: '1px solid var(--divider)', color: 'var(--slate)' }}>
          {x.terms}
          {(x.hasBank || x.hasUpi) && <span style={{ display: 'block', marginTop: 8, color: 'var(--ink-navy)', overflowWrap: 'anywhere' }}>
            {x.hasBank && <>{x.accountName}, {x.bank}<br />Account {x.accountNumber}{x.ifsc && `, IFSC ${x.ifsc}`}<br /></>}
            {x.hasUpi && <>UPI {x.upi}</>}
          </span>}
        </div>
      </div>
    </article>
  );
}

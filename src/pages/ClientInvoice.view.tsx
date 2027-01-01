import { Icon } from '../components/ui';
import { InvoicePaper } from '../components/InvoicePaper';
import { cover } from '../components/covers';
import type { ClientInvoiceVM } from './ClientInvoice';

/** Markup for design screen 23-Client-invoice. Logic lives in ClientInvoice.tsx. */
export function ClientInvoiceView({ vm }: { vm: ClientInvoiceVM }) {
  return (
    <>
      <main id="main" tabIndex={-1} className="sh" style={{ minHeight: "100vh", boxSizing: "border-box", background: "var(--cloud)", color: "var(--ink-navy)", fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: "22px", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 16px 40px" }}>
      <header style={{ width: "100%", maxWidth: 1040, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px", padding: "28px 0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={cover(vm.x.cover)} alt="" style={{ flex: "none", width: 64, height: 64, objectFit: "cover", borderRadius: 10 }} />
          <div>
            <h1 style={{ margin: 0, font: "700 28px/36px Manrope, sans-serif", letterSpacing: "-0.02em" }}>{vm.h}</h1>
            <p className="page-sub">{"Invoice "}{vm.x.id}{" from "}{vm.x.workspace}{" for "}{vm.x.project}</p>
          </div>
        </div>
        <button className="b btn-primary" type="button" onClick={vm.down}>
          <Icon name="download" size={18} color="var(--white)" />
          {vm.dlt}
        </button>
      </header>
      <div className="g2" style={{ width: "100%", maxWidth: 1040, display: "grid", gridTemplateColumns: "minmax(0, 1fr) 320px", gap: 20, alignItems: "start" }}>
        <InvoicePaper x={vm.x} />
        <div className="stack">
          {!!vm.owes && <section className="card">
              <div className="panel-head"><h2 className="card-title">How to pay</h2></div>
              <div style={{ padding: "0 24px 20px" }}>
                <p className="body-muted" style={{ paddingBottom: 12 }}>{vm.how}</p>
                {vm.x.hasUpi && <div className="dl fact">
                  <span className="muted">UPI</span>
                  <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.x.upi}</span>
                </div>}
                {vm.x.hasBank && <div className="dl fact">
                  <span className="muted">Account</span>
                  <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.x.accountNumber}</span>
                </div>}
                {vm.x.hasBank && !!vm.x.ifsc && <div className="dl fact">
                  <span className="muted">IFSC</span>
                  <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.x.ifsc}</span>
                </div>}
                <div className="dl fact">
                  <span className="muted">Reference</span>
                  <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.x.id}</span>
                </div>
                {vm.x.hasUpi && <div style={{ paddingTop: 12 }}>
                  <button className="b btn-secondary" type="button" onClick={vm.copy} style={{ width: "100%" }}>{vm.cpt}</button>
                </div>}
              </div>
            </section>}
          <section className="card">
            <div style={{ padding: "18px 24px 20px" }}>
              <h2 style={{ margin: "0 0 4px", font: "600 16px/24px Inter, sans-serif" }}>Question about this invoice?</h2>
              <p className="body-muted" style={{ marginBottom: 14 }}>Write to {vm.me} and mention the invoice number.</p>
              <a className="b" href={`mailto:${vm.x.from}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 44, boxSizing: "border-box", border: "1px solid var(--border-button)", borderRadius: 8, fontWeight: 600, color: "var(--ink-navy)" }}>Email {vm.me}</a>
            </div>
          </section>
        </div>
      </div>
      <footer style={{ marginTop: 28, fontSize: 13, color: "var(--slate)" }}>Shared with FreelanceFlow AI</footer>
    </main>
    </>
  );
}

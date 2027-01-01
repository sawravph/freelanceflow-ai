import { Go, Icon } from '../components/ui';
import { InvoicePaper } from '../components/InvoicePaper';
import type { ShareInvoiceVM } from './ShareInvoice';

/** Markup for design screen 20-Share-invoice. Logic lives in ShareInvoice.tsx. */
export function ShareInvoiceView({ vm }: { vm: ShareInvoiceVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/finance">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          Finance
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row">
              <h1 className="page-title">{"Share "}{vm.x.id}</h1>
              <span style={{ borderRadius: 99, padding: "1px 10px", fontSize: 13, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", background: vm.bg, color: vm.fg }}>{vm.st}</span>
            </div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/i" act={vm.toV}>Open client view</Go>
        <button className="b btn-secondary" type="button" onClick={vm.down}>
          <Icon name="download" size={18} color="var(--ink-navy)" />
          {vm.dlt}
        </button>
      </div>
    </header>
      <div className="g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 400px", gap: 20, alignItems: "start" }}>
      <section aria-label="Invoice preview" style={{ background: "var(--column)", borderRadius: 12, padding: "14px 20px 20px" }}>
        <h2 style={{ margin: "0 0 12px 4px", font: "500 14px/22px Inter, sans-serif", color: "var(--slate)" }}>{"What "}{vm.x.first}{" will see"}</h2>
        <InvoicePaper x={vm.x} size="medium" />
      </section>
      <div className="stack">
        {!!vm.form && <section className="card" style={{ padding: "18px 24px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <h2 className="card-title">{"Share with "}{vm.x.first}</h2>
              <div className="toggle" role="group" aria-label="How to share">
                <button className="b sg" type="button" aria-pressed={vm.sg.link.sel} onClick={vm.sg.link.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.link.bg }}>Link</button>
                <button className="b sg" type="button" aria-pressed={vm.sg.email.sel} onClick={vm.sg.email.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.email.bg }}>Email</button>
              </div>
            </div>
            {!!vm.bylink && <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <p style={{ margin: 0, color: "var(--slate)" }}>
                  Paste this link into WhatsApp, email or any chat. Anyone who has it can view the invoice and download the PDF, but cannot change it.
                </p>
                <input className="input" type="text" aria-label="Invoice link" readOnly={vm.yes} value={vm.link} style={{ backgroundColor: "var(--cloud)" }} />
                <button className="b btn-primary" type="button" onClick={vm.copyL} style={{ height: 48, fontSize: 15 }}>{vm.cpt}</button>
              </div>}
            {!!vm.byemail && <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label className="field">
                    To
                    <input className="input" type="email" value={vm.v.to} onChange={vm.on.to} style={{ border: vm.ln }} />
                  </label>
                  {!!vm.err && <span className="er error-text">Enter a full email address, like name@company.com.</span>}
                </div>
                <label className="field">
                  Subject
                  <input className="input" type="text" value={vm.v.subj} onChange={vm.on.subj} />
                </label>
                <label className="field">
                  Message
                  <textarea className="input" value={vm.v.msg} onChange={vm.on.msg} rows={9} style={{ height: "auto", padding: "10px 12px", lineHeight: "23px", resize: "vertical" }} />
                </label>
                <p style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>Opens your own email app with this message. The invoice link is included.</p>
                {!!vm.okE && <a className="b btn-primary" onClick={vm.sentM} href={vm.mail} style={{ height: 48, fontSize: 15 }}>Open in email app</a>}
                {!!vm.badE && <button className="b btn-primary" type="button" onClick={vm.tryE} style={{ height: 48, fontSize: 15 }}>Open in email app</button>}
              </div>}
            <div style={{ borderTop: "1px solid var(--divider)", marginTop: 20, paddingTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span className="muted">{vm.mk}</span>
              <button className="b btn-secondary" type="button" onClick={vm.mark}>Mark as shared</button>
            </div>
          </section>}
        {!!vm.sent && <section className="card" style={{ padding: 24 }}>
            <span style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--status-done-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="check" size={22} color="var(--status-done-text)" weight={2.5} /></span>
            <h2 data-say="1" style={{ margin: "14px 0 2px", font: "700 20px/28px Manrope, sans-serif", letterSpacing: "-0.01em" }}>{vm.x.id}{" is marked as shared"}</h2>
            <p style={{ margin: "0 0 18px", color: "var(--slate)" }}>{"It is due on "}{vm.x.dueLong}. Record the payment when it arrives.</p>
            <div className="row-wrap">
              <Go className="b btn-primary" to="/finance">Back to Finance</Go>
              <button className="b btn-secondary" type="button" onClick={vm.undo}>Undo</button>
            </div>
          </section>}
      </div>
    </div>
    </>
  );
}

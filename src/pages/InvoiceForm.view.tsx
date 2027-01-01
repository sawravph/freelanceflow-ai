import { Go, Icon } from '../components/ui';
import { InvoicePaper } from '../components/InvoicePaper';
import type { InvoiceFormVM } from './InvoiceForm';

/** Markup for design screen 22-Create-invoice. Logic lives in InvoiceForm.tsx. */
export function InvoiceFormView({ vm }: { vm: InvoiceFormVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/finance">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          Finance
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><div><div className="title-row"><h1 className="page-title">{vm.ttl}</h1></div></div></div>
      </div>
      <div className="actions">
        {!!vm.dirty && <button className="b btn-secondary" type="button" onClick={vm.cancel}>Cancel</button>}
        {!!vm.clean && <Go className="b btn-secondary" to="/finance">Cancel</Go>}
        {!!vm.valid && <>
          <Go className="b btn-secondary" to="/finance" act={vm.saveD}>Save draft</Go>
          <Go className="b btn-primary" to="/finance" act={vm.saveS}>Save and share</Go>
        </>}
        {!!vm.inval && <>
          <button className="b btn-secondary" type="button" onClick={vm.try}>Save draft</button>
          <button className="b btn-primary" type="button" onClick={vm.try}>Save and share</button>
        </>}
      </div>
    </header>
      {!!vm.leave && <div className="warning" role="alertdialog" aria-label="Leave without saving">
        <div style={{ flex: 1, minWidth: 260 }}>
          <b style={{ display: "block", fontWeight: 600 }}>Leave without saving?</b>
          This invoice has changes you have not saved.
        </div>
        <div className="row-wrap">
          <button className="b btn-secondary" type="button" onClick={vm.stay}>Keep editing</button>
          <Go className="b btn-secondary" to="/finance" act={vm.saveD}>Save draft</Go>
          <Go className="b btn-danger" to="/finance" act={vm.drop}>Discard changes</Go>
        </div>
      </div>}
      {!!vm.kept && <div style={{ background: "var(--cobalt-mist)", color: "var(--ink-navy)", borderRadius: 8, padding: "4px 8px 4px 16px", minHeight: 44, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 16px" }}>
        <span data-say="now">{vm.keptT}</span>
        <button className="q" type="button" onClick={vm.fresh} style={{ minHeight: 40, border: 0, background: "none", padding: "0 10px", font: "600 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>Start again</button>
      </div>}
      <div className="g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)", gap: 20, alignItems: "start" }}>
      <section className="card-clip">
        <div style={{ padding: "22px 24px 24px" }}>
          <h2 style={{ margin: "0 0 14px", font: "600 16px/24px Inter, sans-serif" }}>Who and when</h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px" }}>
            <div className="fd" style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="field">
                Project
                <select className="input" value={vm.v.p} onChange={vm.on.p}>{vm.pO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
              </label>
              {!!vm.noP && <span className="er error-text">Create a project first, so the invoice knows who to bill.</span>}
            </div>
            <label className="field">
              Issue date
              <input className="input" type="date" value={vm.v.iss} onChange={vm.on.iss} />
            </label>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="field">
                Due date
                <input className="input" type="date" value={vm.v.due} onChange={vm.on.due} style={{ border: vm.dl }} />
              </label>
              {!!vm.bad && <span className="er error-text">The due date is before the issue date.</span>}
            </div>
          </div>
        </div>
        <div style={{ padding: "22px 24px 8px", borderTop: "1px solid var(--divider)" }}>
          <h2 style={{ margin: "0 0 4px", font: "600 16px/24px Inter, sans-serif" }}>Work</h2>
          <div className="hp" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 84px 116px 92px 44px", gap: 10, padding: "6px 0", fontSize: 13, color: "var(--slate)" }}>
            <span>Description</span>
            <span>Quantity</span>
            <span>{vm.rateL}</span>
            <span style={{ textAlign: "right" }}>Amount</span>
            <span />
          </div>
          {vm.R.map((r, i) => <div key={i} className="li" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 84px 116px 92px 44px", gap: 10, alignItems: "start", padding: "14px 0", borderTop: "1px solid var(--divider)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input className="input" type="text" aria-label={`Work ${r.k}`} aria-invalid={r.i0} aria-describedby={r.ed} placeholder="What did you do?" value={r.t} onChange={r.ot} />
                <input className="input" type="text" aria-label={`Details ${r.k}`} placeholder="Details (optional)" value={r.d} onChange={r.od} style={{ height: 40, fontSize: 14 }} />
              </div>
              <div>
                <span className="po" style={{ marginBottom: 4, fontWeight: 500 }}>Quantity</span>
                <input className="input" type="number" min="0" aria-label={`Quantity ${r.k}`} aria-invalid={r.i2} aria-describedby={r.ed} value={r.q} onChange={r.oq} />
              </div>
              <div>
                <span className="po" style={{ marginBottom: 4, fontWeight: 500 }}>{vm.rateL}</span>
                <input className="input" type="number" min="0" aria-label={`Rate ${r.k}`} aria-invalid={r.i3} aria-describedby={r.ed} value={r.r} onChange={r.or} />
              </div>
              <span style={{ lineHeight: "44px", textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{r.a}</span>
              <button className="b btn-icon" type="button" aria-label={`Remove line ${r.k}`} disabled={r.only} onClick={r.x}><Icon name="close" size={18} color="var(--slate)" weight={2} /></button>
              {!!r.er && <span className="er" id={r.ed} style={{ gridColumn: "1 / -1", color: "var(--status-overdue-text)" }}>{r.er}</span>}
            </div>)}
          <div style={{ padding: "4px 0 12px" }}>
            <button className="b btn-quiet" type="button" onClick={vm.addR} style={{ color: "var(--flow-cobalt)", marginLeft: -10 }}>Add a line</button>
          </div>
        </div>
        <div style={{ padding: "16px 24px 24px", borderTop: "1px solid var(--divider)", display: "flex", flexDirection: "column", gap: 14 }}>
          <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, minHeight: 48, cursor: "pointer" }}>
            <span>
              <b className="item-title">Add GST</b>
              <span className="muted">Only if you are registered. Check the right rate for your work.</span>
            </span>
            <input className="sw" type="checkbox" role="switch" checked={vm.v.g} onChange={vm.on.g} />
          </label>
          {!!vm.v.g && <>
            <div className="g" style={{ display: "grid", gridTemplateColumns: "160px minmax(0, 1fr)", gap: 16 }}>
              <label className="field">
                GST rate in %
                <input className="input" type="number" value={vm.v.gst} onChange={vm.on.gst} />
              </label>
              <label className="field">
                <span>
                  Your GSTIN
                  <span className="optional">{" (optional)"}</span>
                </span>
                <input className="input" type="text" value={vm.gsn} onChange={vm.gso} />
              </label>
            </div>
            <p style={{ margin: "-6px 0 0", fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>Your GSTIN shows on your invoices. It is saved in Settings.</p>
          </>}
          <label className="field">
            <span>
              Note to client
              <span className="optional">{" (optional)"}</span>
            </span>
            <textarea className="input" value={vm.v.note} onChange={vm.on.note} rows={3} style={{ height: "auto", padding: "10px 12px", lineHeight: "23px", resize: "vertical" }} />
          </label>
        </div>
      </section>
      <section aria-label="Invoice preview" style={{ background: "var(--column)", borderRadius: 12, padding: "14px 20px 20px" }}>
        <h2 style={{ margin: "0 0 12px 4px", font: "500 14px/22px Inter, sans-serif", color: "var(--slate)" }}>Preview</h2>
        <InvoicePaper x={vm.x} size="small" />
      </section>
    </div>
    </>
  );
}

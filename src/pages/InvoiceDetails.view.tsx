import { Go, Icon } from '../components/ui';
import { InvoicePaper } from '../components/InvoicePaper';
import { cover } from '../components/covers';
import type { InvoiceDetailsVM } from './InvoiceDetails';

/** Markup for design screen 17-Invoice. Logic lives in InvoiceDetails.tsx. */
export function InvoiceDetailsView({ vm }: { vm: InvoiceDetailsVM }) {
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
              <h1 className="page-title">{vm.x.id}</h1>
              <span style={{ borderRadius: 99, padding: "1px 10px", fontSize: 13, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", background: vm.bg, color: vm.fg }}>{vm.st}</span>
            </div>
            <p className="page-sub">{vm.x.company}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        {!!vm.draft && <button className="b btn-quiet" type="button" onClick={vm.delD}>Delete draft</button>}
        <Go className="b btn-quiet" to="/finance/new" act={vm.dup}>Duplicate</Go>
        {!!vm.canE && <Go className="b btn-secondary" to="/finance/new" act={vm.edit}>Edit</Go>}
        {!!vm.share2 && <Go className="b btn-secondary" to="/finance" act={vm.toS}>{vm.shT}</Go>}
        {!!vm.share1 && <Go className="b btn-primary" to="/finance" act={vm.toS}>Share with client</Go>}
        {!!vm.canP && <button className="b btn-primary" type="button" onClick={vm.pay}>Record payment</button>}
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.del && <div className="warning" role="alertdialog" aria-label="Delete this draft">
        <div style={{ flex: 1, minWidth: 260 }}>{"Delete the draft "}{vm.x.id}? This cannot be undone.</div>
        <div className="row-wrap">
          <button className="b btn-secondary" type="button" onClick={vm.delD}>Keep draft</button>
          <Go className="b btn-danger" to="/finance" act={vm.kill}>Delete draft</Go>
        </div>
      </div>}
      <div className="g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 360px", gap: 20, alignItems: "start" }}>
      <InvoicePaper x={vm.x} />
      <div className="stack">
        {!!vm.form && <section className="card">
            <form onSubmit={vm.save} style={{ padding: "18px 24px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
              <h2 className="card-title">Record a payment</h2>
              <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label className="field">
                  {vm.amtL}
                  <input className="input" type="number" value={vm.v.amt} onChange={vm.on.amt} />
                </label>
                <span style={{ fontWeight: 400, color: "var(--slate)" }}>{vm.x.left}{" is left to pay. A part payment is fine."}</span>
                {!!vm.err && <span className="er error-text">{"Enter an amount between "}{vm.min}{" and "}{vm.x.left}.</span>}
              </div>
              <label className="field">
                Date received
                <input className="input" type="date" value={vm.v.dt} onChange={vm.on.dt} />
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="b btn-primary" type="button" onClick={vm.save}>Save payment</button>
                <button className="b btn-quiet" type="button" onClick={vm.pay}>Cancel</button>
              </div>
              <button type="submit" style={{ display: "none" }}>Save</button>
            </form>
          </section>}
        <section className="card">
          <div className="panel-head"><h2 className="card-title">Status</h2></div>
          <div style={{ padding: "4px 24px 12px" }}>
            {vm.H.map((y, i) => <div key={i} style={{ position: "relative", padding: "0 0 16px 26px" }}>
                <span aria-hidden="true" style={{ position: "absolute", left: 5, top: 12, bottom: -6, width: 2, background: y.ln }} />
                <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 5, width: 12, height: 12, boxSizing: "border-box", borderRadius: "50%", background: y.dot, border: `2px solid ${y.bd}` }} />
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ fontWeight: 500 }}>{y.t}</span>
                  <span className="muted">{y.d}</span>
                </div>
              </div>)}
          </div>
        </section>
        {!!vm.hasP && <section className="card-clip">
            <Go className="r" to="/projects" act={vm.toP} style={{ display: "block", color: "var(--ink-navy)" }}>
              <img src={cover(vm.x.cover)} alt="" style={{ display: "block", width: "100%", height: 168, objectFit: "cover" }} />
              <span style={{ display: "block", padding: "14px 24px 2px", fontSize: 15, fontWeight: 600 }}>{vm.x.project}</span>
            </Go>
            <div style={{ padding: "0 24px 18px" }}>
              <div className="dl" style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "9px 0" }}>
                <span className="muted">Client</span>
                <span style={{ textAlign: "right", overflowWrap: "anywhere" }}><Go to="/clients" act={vm.toC}>{vm.cn}</Go></span>
              </div>
              <div className="dl fact">
                <span className="muted">Invoiced so far</span>
                <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.so}</span>
              </div>
              <span className="track">
                <span style={{ display: "block", width: vm.sw, height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
              </span>
            </div>
          </section>}
      </div>
    </div>
    </>
  );
}

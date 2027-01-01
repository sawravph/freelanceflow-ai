import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { AnalyticsVM } from './Analytics';

/** Markup for design screen 18-Analytics. Logic lives in Analytics.tsx. */
export function AnalyticsView({ vm }: { vm: AnalyticsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">Analytics</h1></div>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <select className="input" aria-label="Date range" value={vm.v.r} onChange={vm.on.r} style={{ width: "auto" }}>
          {vm.ranges.map(x => <option key={x.v} value={x.v}>{x.t}</option>)}
        </select>
      </div>
    </header>
      {!!vm.any && <>
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: 20 }}>
        <section className="card">
          <div style={{ padding: "20px 24px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
              <h2 className="card-title">{vm.e.t}</h2>
              <Go to="/finance" style={{ display: "inline-block", padding: "4px 0", margin: "-4px 0", fontWeight: 500 }}>See payments</Go>
            </div>
            <p className="body-muted" style={{ marginBottom: 22 }}>{vm.e.d}</p>
            <div data-sx="Chart" style={{ overflowX: "auto" }}>
              <div style={{ minWidth: vm.e.mw }}>
                <div role="img" aria-label={vm.e.al} style={{ display: "flex", gap: 8, height: 216, borderBottom: "1px solid #B9C3D4" }}>
                  {vm.e.B.map((b, i) => <div key={i} className="b" title={b.tt} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 13, lineHeight: "20px", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{b.v}</span>
                      <span style={{ width: "min(44px, 64%)", height: b.h, borderRadius: "4px 4px 0 0", background: "var(--flow-cobalt)" }} />
                    </div>)}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 8, fontSize: 13, color: "var(--slate)" }}>
                  {vm.e.B.map((b, i) => <span key={i} style={{ flex: 1, textAlign: "center" }}>{b.l}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="card">
          <div style={{ padding: "20px 24px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}><h2 className="card-title">{vm.k.t}</h2></div>
            <p className="body-muted" style={{ marginBottom: 22 }}>{vm.k.d}</p>
            <div data-sx="Chart" style={{ overflowX: "auto" }}>
              <div style={{ minWidth: vm.k.mw }}>
                <div role="img" aria-label={vm.k.al} style={{ display: "flex", gap: 8, height: 216, borderBottom: "1px solid #B9C3D4" }}>
                  {vm.k.B.map((b, i) => <div key={i} className="b" title={b.tt} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 13, lineHeight: "20px", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{b.v}</span>
                      <span style={{ width: "min(44px, 64%)", height: b.h, borderRadius: "4px 4px 0 0", background: "var(--flow-cobalt)" }} />
                    </div>)}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 8, fontSize: 13, color: "var(--slate)" }}>
                  {vm.k.B.map((b, i) => <span key={i} style={{ flex: 1, textAlign: "center" }}>{b.l}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: 20, alignItems: "start" }}>
        <section className="card-clip">
          <div className="panel-head">
            <h2 className="card-title">{vm.np}</h2>
            <Go to="/projects" style={{ display: "inline-block", padding: "4px 0", margin: "-4px 0", fontWeight: 500 }}>All projects</Go>
          </div>
          {vm.G.map((x, i) => <Go key={i} className="r" to={x.go} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 60, padding: "0 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <span style={{ width: 104 }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></span>
              <span style={{ display: "flex", gap: 6 }}>
                {x.I.map((i, ii) => <img key={ii} src={i.s} alt="" title={i.n} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 8 }} />)}
              </span>
              <span style={{ marginLeft: "auto", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{x.k}</span>
            </Go>)}
        </section>
        <div className="stack">
          <section className="card-clip">
            <div className="panel-head"><h2 className="card-title">{vm.owe}{" still to come in"}</h2></div>
            {vm.bills.map((x, i) => <Go key={i} className="r" to="/finance" act={x.go} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
                <span>
                  <b className="item-title">{x.co}</b>
                  <span style={{ color: x.c }}>{x.d}</span>
                </span>
                <span style={{ fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.a}</span>
              </Go>)}
          </section>
          {!!vm.tip && <section className="ai-card">
            <div style={{ flex: "1 1 100%", minWidth: 0, display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <h2 className="ai-title">{vm.tipT}</h2>
                <p className="ai-text">
                  <span className="ai-label">AI-generated insight.</span>
                  {" "}{vm.tipX}
                </p>
              </div>
            </div>
            <div className="row-wrap" style={{ paddingLeft: 32 }}><Go className="b btn-ai-outline" to="/copilot" act={vm.ctx}>Ask why</Go></div>
          </section>}
        </div>
      </div>
    </>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('jazz')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">Nothing to measure yet</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>Finish a few tasks and record a payment. Your trends will show up here.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}><Go className="b btn-primary" to="/tasks">Open my tasks</Go></div>
        </div>
      </section>}
    </>
  );
}

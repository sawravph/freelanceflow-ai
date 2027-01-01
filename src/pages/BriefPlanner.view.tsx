import { Go, Icon } from '../components/ui';
import type { BriefPlannerVM } from './BriefPlanner';

/** Markup for design screen 14-Project-planner. Logic lives in BriefPlanner.tsx. */
export function BriefPlannerView({ vm }: { vm: BriefPlannerVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/copilot">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          AI Copilot
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">Plan from a brief</h1></div>
            <p className="page-sub">Paste what the client sent. You decide what gets saved.</p>
          </div>
        </div>
      </div>
      <div className="actions" />
    </header>
      <div className="g2" style={{ display: "grid", gridTemplateColumns: "360px minmax(0, 1fr)", gap: 20, alignItems: "start" }}>
      <div className="stack">
        <section className="card">
          <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
            <label className="field">
              Project name
              <input className="input" type="text" value={vm.v.name} onChange={vm.on.name} />
            </label>
            <label className="field">
              Client
              <select className="input" value={vm.v.cl} onChange={vm.on.cl}>{vm.clO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
            </label>
            <label className="field">
              Client brief
              <textarea className="input" value={vm.v.brief} onChange={vm.on.brief} rows={10} style={{ height: "auto", padding: "10px 12px", lineHeight: "23px", resize: "vertical" }} />
            </label>
            <label className="field">
              Start date
              <input className="input" type="date" value={vm.v.start} onChange={vm.on.start} />
            </label>
            <button className="b btn-secondary" type="button" onClick={vm.make}>{vm.gen}</button>
          </div>
        </section>
        <section style={{ padding: "0 24px" }}>
          <h2 style={{ margin: "0 0 6px", font: "600 14px/22px Inter, sans-serif" }}>What Copilot is unsure about</h2>
          {vm.unsure.length > 0 && <ul style={{ margin: 0, paddingLeft: 18, color: "var(--slate)" }}>{vm.unsure.map(x => <li key={x}>{x}</li>)}</ul>}
          {!vm.unsure.length && <p className="body-muted">{vm.sure ? "Nothing stands out. Check the durations before you approve." : "This fills in once there is a plan."}</p>}
        </section>
      </div>
      <section style={{ background: "var(--white)", border: `1.5px ${vm.pst} ${vm.pc}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px 18px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 500, color: vm.pt }}>
            {!!vm.draft && <Icon name="spark" size={18} color="var(--copilot-orchid)" />}
            {!!vm.ok && <Icon name="check" size={18} color="var(--flow-cobalt)" weight={2.25} />}
            {vm.lab}
          </span>
          <h2 data-say="1" style={{ margin: "6px 0 0", font: "700 20px/28px Manrope, sans-serif", letterSpacing: "-0.01em" }}>{vm.head}</h2>
          <p style={{ margin: 0, color: "var(--slate)" }}>{vm.range}</p>
        </div>
        {!!vm.fail && <p role="alert" style={{ margin: 0, padding: "14px 24px", borderTop: "1px solid var(--error-border)", background: "var(--error-bg)" }}>{vm.fail}</p>}
        {!!vm.busy && <div className="sk" style={{ padding: 24, borderTop: "1px solid var(--divider)", display: "grid", gap: 14 }}>
            <span data-say="1" style={{ color: "var(--orchid-dark)" }}>Reading the brief</span>
            <span style={{ height: 20, width: "70%", borderRadius: 6, background: "#F1E6F5" }} />
            <span style={{ height: 20, width: "86%", borderRadius: 6, background: "#F1E6F5" }} />
            <span style={{ height: 20, width: "62%", borderRadius: 6, background: "#F1E6F5" }} />
            <span style={{ height: 20, width: "78%", borderRadius: 6, background: "#F1E6F5" }} />
          </div>}
        {!!vm.show && <>
          <div>
            {vm.S.map((x, i) => <div key={i} style={{ borderTop: "1px solid var(--divider)" }}>
                <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, .85fr) 156px", gap: 20, alignItems: "center", padding: "12px 14px 12px 24px" }}>
                  <div style={{ display: "flex", gap: 14, color: x.op }}>
                    {!!vm.draft && <label style={{ display: "flex", padding: "2px 4px 12px 0", cursor: "pointer" }}>
                        <input type="checkbox" aria-label={`Include ${x.n}`} checked={x.on} onChange={x.tog} style={{ width: 20, height: 20, flex: "none", accentColor: "var(--copilot-orchid)", margin: 0 }} />
                      </label>}
                    <div>
                      <b className="item-title">{x.n}</b>
                      <button className="q" type="button" aria-expanded={x.open} onClick={x.flip} style={{ minHeight: 28, border: 0, background: "none", padding: 0, font: "500 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>{x.tl}</button>
                    </div>
                  </div>
                  <div className="hp" style={{ position: "relative", height: 24, borderRadius: 6, background: "#F1F4F9" }}>
                    <span style={{ position: "absolute", top: 0, bottom: 0, left: x.l, width: x.w, borderRadius: 6, background: x.bb }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {!!vm.draft && <button className="b btn-icon" type="button" aria-label={`One day less for ${x.n}`} onClick={x.less}><Icon name="minus" size={18} color="var(--ink-navy)" weight={2} /></button>}
                    <span className="num" style={{ whiteSpace: "nowrap", margin: "0 auto" }}>{x.days}</span>
                    {!!vm.draft && <button className="b btn-icon" type="button" aria-label={`One day more for ${x.n}`} onClick={x.more}><Icon name="plus" size={18} color="var(--ink-navy)" weight={2} /></button>}
                  </div>
                </div>
                {!!x.open && <div style={{ padding: "0 24px 14px 62px" }}>
                    {x.T.map((t, ii) => <div key={ii} style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 40 }}>
                        <label style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 12, minHeight: 40, cursor: "pointer" }}>
                          <input type="checkbox" checked={t.on} onChange={t.tog} style={{ width: 18, height: 18, flex: "none", accentColor: "var(--copilot-orchid)", margin: 0 }} />
                          <span style={{ color: t.op }}>{t.n}</span>
                        </label>
                        <span className="muted" style={{ whiteSpace: "nowrap" }}>{t.h}</span>
                      </div>)}
                  </div>}
              </div>)}
          </div>
          <div style={{ padding: "16px 24px", borderTop: "1px solid var(--divider)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
            {!!vm.draft && <>
              <button className="b btn-ai" type="button" disabled={vm.cant} onClick={vm.yes}><span>Approve plan</span></button>
              <span className="muted">Durations are estimates. Anything you untick is left out.</span>
            </>}
            {!!vm.ok && <>
              <Go className="b btn-primary" to="/tasks" act={vm.toB}>See the board</Go>
              <Go className="b btn-secondary" to="/projects" act={vm.toP}>Open the project</Go>
              <button className="b btn-quiet" type="button" onClick={vm.undo}>Undo</button>
              <span className="muted">Saved to Projects, My Tasks and Calendar.</span>
            </>}
          </div>
        </>}
      </section>
    </div>
    </>
  );
}

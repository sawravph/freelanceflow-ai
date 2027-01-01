import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { DailyPlannerVM } from './DailyPlanner';

/** Markup for design screen 15-Daily-planner. Logic lives in DailyPlanner.tsx. */
export function DailyPlannerView({ vm }: { vm: DailyPlannerVM }) {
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
            <div className="title-row"><h1 className="page-title">Plan for today</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions"><Go className="b btn-secondary" to="/tasks">Open my tasks</Go></div>
    </header>
      {!!vm.any && <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 380px", gap: 20, alignItems: "start" }}>
        <section style={{ background: "var(--white)", border: `1.5px ${vm.pst} ${vm.pc}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px 14px", display: "flex", alignItems: "center", gap: 8, fontWeight: 500, color: vm.pt }}>
            {!!vm.draft && <Icon name="spark" size={18} color="var(--copilot-orchid)" />}
            {!!vm.ok && <Icon name="check" size={18} color="var(--flow-cobalt)" weight={2.25} />}
            {vm.lab}
            <span className="vh" data-say="1">{vm.say}</span>
          </div>
          {vm.L.map((x, i) => <div key={i} className="w" style={{ display: "flex", alignItems: "flex-start", gap: 20, padding: "20px 14px 20px 24px", borderTop: "1px solid var(--divider)" }}>
              <div style={{ width: 58, flex: "none" }}>
                <b style={{ display: "block", font: "700 18px/26px Manrope, sans-serif", fontVariantNumeric: "tabular-nums" }}>{x.at}</b>
                <span className="muted">{x.h}{" h"}</span>
              </div>
              <img className="hp" src={x.cv} alt="" style={{ flex: "none", width: 120, height: 84, objectFit: "cover", borderRadius: 8 }} />
              <div style={{ flex: 1, minWidth: 200 }}>
                <Go to="/tasks" act={x.go} style={{ display: "inline-block", padding: "2px 0", fontSize: 16, lineHeight: "24px", fontWeight: 600, color: "var(--ink-navy)" }}>{x.n}</Go>
                <div className="muted">{x.p}</div>
                <p style={{ margin: "6px 0 0", maxWidth: "56ch", textWrap: "pretty" }}>{x.w}</p>
              </div>
              {!!vm.draft && <span style={{ display: "flex" }}>
                  <button className="b btn-icon" type="button" aria-label={`Move ${x.n} earlier`} disabled={x.first} onClick={x.up}>
                    <Icon name="chevron" size={18} color="var(--ink-navy)" weight={2} style={{ transform: "rotate(180deg)" }} />
                  </button>
                  <button className="b btn-icon" type="button" aria-label={`Move ${x.n} later`} disabled={x.last} onClick={x.down}><Icon name="chevron" size={18} color="var(--ink-navy)" weight={2} /></button>
                </span>}
            </div>)}
          <div style={{ padding: "16px 24px", borderTop: "1px solid var(--divider)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
            {!!vm.draft && <>
              <button className="b btn-ai" type="button" onClick={vm.yes}>Use this order</button>
              <span className="muted">Move tasks first if you prefer another order.</span>
            </>}
            {!!vm.ok && <>
              <Go className="b btn-primary" to="/tasks" act={vm.start}><span>{"Start "}{vm.one}</span></Go>
              <button className="b btn-secondary" type="button" onClick={vm.undo}>Change order</button>
            </>}
          </div>
        </section>
        <div className="stack">
          <section className="card">
            <div style={{ padding: "18px 24px 20px" }}>
              <h2 style={{ margin: "0 0 4px", font: "600 16px/24px Inter, sans-serif" }}>{vm.spare}{" "}{vm.sl}</h2>
              <div style={{ display: "flex", justifyContent: "space-between", margin: "12px 0 8px" }}>
                <span>{vm.need}{" h due by Saturday"}</span>
                <span className="muted">{vm.free}{" h free"}</span>
              </div>
              <span style={{ display: "block", height: 8, borderRadius: 99, background: "var(--track)" }}>
                <span style={{ display: "block", width: vm.pw, height: 8, borderRadius: 99, background: "var(--flow-cobalt)" }} />
              </span>
              <p className="body-muted" style={{ marginTop: 14 }}>
                {vm.week}
              </p>
            </div>
          </section>
          {!!vm.open && <section className="ai-card">
              <div style={{ flex: "1 1 100%", minWidth: 0, display: "flex", gap: 12 }}>
                <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
                <div>
                  <h2 className="ai-title">{vm.moveT}</h2>
                  <p className="ai-text">
                    <span className="ai-label">AI suggestion, not saved.</span>
                    {" "}{vm.moveX}
                  </p>
                </div>
              </div>
              <div className="row-wrap" style={{ paddingLeft: 32 }}>
                <button className="b btn-ai-outline" type="button" onClick={vm.mv}>Approve move</button>
                <button className="b btn-ai-quiet" type="button" onClick={vm.keep}>{vm.keepT}</button>
              </div>
            </section>}
          {!!vm.shut && <div style={{ background: "var(--status-done-bg)", color: "var(--status-done-text)", borderRadius: 8, padding: "12px 8px 12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span data-say="1">{vm.msg}</span>
              <button className="q btn-undo" type="button" onClick={vm.back}>Undo</button>
            </div>}
        </div>
      </div>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('clinic')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">{vm.zT}</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>{vm.zX}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}><Go className="b btn-primary" to={vm.zTo}>{vm.zB}</Go></div>
        </div>
      </section>}
    </>
  );
}

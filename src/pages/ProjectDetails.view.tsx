import { Go, Icon } from '../components/ui';
import type { ProjectDetailsVM } from './ProjectDetails';

/** Markup for design screen 07-Project-details. Logic lives in ProjectDetails.tsx. */
export function ProjectDetailsView({ vm }: { vm: ProjectDetailsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/projects">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          Projects
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={vm.cv} alt="" style={{ flex: "none", width: 64, height: 64, objectFit: "cover", borderRadius: 10 }} />
          <div>
            <div className="title-row">
              <h1 className="page-title">{vm.n}</h1>
              <span style={{ borderRadius: 99, padding: "1px 10px", fontSize: 13, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", background: vm.bg, color: vm.fg }}>{vm.st}</span>
            </div>
            <p className="page-sub">{vm.co}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <button className="b btn-secondary" type="button" onClick={vm.arch}>{vm.archT}</button>
        <Go className="b btn-secondary" to="/projects/new" act={vm.edit}>Edit project</Go>
        <button className="b btn-primary" type="button" onClick={vm.addT}>New task</button>
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.hasMS && <section className="card" aria-label="Milestones">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 12px", padding: "22px 24px 14px" }}>
          {vm.MS.map((m, i) => <div key={i} style={{ flex: 1, minWidth: 150 }}>
              <div style={{ height: 4, borderRadius: 99, background: m.bar }} />
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 10, fontWeight: 600 }}>
                {!!m.ok && <Icon name="check" size={16} color="var(--flow-cobalt)" weight={2.5} />}
                {m.n}
              </div>
              <span className="muted">{m.d}</span>
              {!!m.open && <button className="q" type="button" onClick={m.go} style={{ display: "block", minHeight: 32, border: 0, background: "none", padding: 0, font: "500 13px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>Mark as reached</button>}
            </div>)}
        </div>
      </section>}
      {!!vm.tform && <form className="g" onSubmit={vm.saveT} style={{ display: "grid", gap: 16, alignItems: "start", padding: "20px 24px", background: "var(--white)", border: "1px solid var(--border-card)", borderRadius: 12, gridTemplateColumns: "minmax(0, 2fr) 1fr 1fr" }}>
        <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label className="field">
            Task name
            <input className="input" type="text" value={vm.v.tn} onChange={vm.on.tn} />
          </label>
          {!!vm.tErr && <span className="er error-text">Add a task name.</span>}
        </div>
        <label className="field">
          Due date
          <input className="input" type="date" value={vm.v.td} onChange={vm.on.td} />
        </label>
        <label className="field">
          <span>
            Estimated hours
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="number" value={vm.v.th} onChange={vm.on.th} />
        </label>
        <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="b btn-primary" type="button" onClick={vm.saveT}>Add task</button>
          <button className="b btn-quiet" type="button" onClick={vm.addT}>Cancel</button>
        </div>
        <button type="submit" style={{ display: "none" }}>Save</button>
      </form>}
      {!!vm.mform && <form className="g" onSubmit={vm.saveM} style={{ display: "grid", gap: 16, alignItems: "start", padding: "20px 24px", background: "var(--white)", border: "1px solid var(--border-card)", borderRadius: 12, gridTemplateColumns: "minmax(0, 2fr) 1fr" }}>
        <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label className="field">
            Milestone name
            <input className="input" type="text" value={vm.v.mn} onChange={vm.on.mn} />
          </label>
          {!!vm.mErr && <span className="er error-text">Add a milestone name.</span>}
        </div>
        <label className="field">
          Date
          <input className="input" type="date" value={vm.v.md} onChange={vm.on.md} />
        </label>
        <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="b btn-primary" type="button" onClick={vm.saveM}>Add milestone</button>
          <button className="b btn-quiet" type="button" onClick={vm.addM}>Cancel</button>
        </div>
        <button type="submit" style={{ display: "none" }}>Save</button>
      </form>}
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 380px", gap: 20, alignItems: "start" }}>
      <div className="stack">
        <section className="card-clip">
          <div className="panel-head">
            <h2 className="card-title">Tasks</h2>
            <span className="muted">{vm.k}</span>
          </div>
          {vm.open.map((x, i) => <Go key={i} className="r w" to="/tasks" act={x.go} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <span style={{ flex: 1, minWidth: 180 }}>
                <b className="item-title">{x.n}</b>
                <span className="muted">{x.m}</span>
              </span>
              <span className="muted">{x.h}</span>
              <span className="ps p0"><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></span>
            </Go>)}
          {!!vm.noT && <div style={{ padding: 24, borderTop: "1px solid var(--divider)" }}><p className="body-muted">No open tasks. Add one to start planning this project.</p></div>}
          {!!vm.un && <div style={{ padding: "12px 24px", borderTop: "1px solid var(--divider)", color: "var(--slate)" }}>{vm.unT}</div>}
          {!!vm.hasD && <div style={{ borderTop: "1px solid var(--divider)", padding: "0 24px" }}>
              <button className="q" type="button" aria-expanded={vm.show} onClick={vm.flip} style={{ minHeight: 46, border: 0, background: "none", padding: 0, font: "500 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>{vm.lab}</button>
              {!!vm.show && <p className="body-muted" style={{ paddingBottom: 14 }}>{vm.dones}</p>}
            </div>}
        </section>
        <section className="ai-card">
          <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", gap: 12 }}>
            <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
            <div>
              <h2 className="ai-title">{vm.aiT}</h2>
              <p className="ai-text">
                <span className="ai-label">AI-generated summary.</span>
                {" "}{vm.aiX}
              </p>
            </div>
          </div>
          <div className="row-wrap"><Go className="b btn-ai-outline" to="/copilot" act={vm.upd}>Draft a client update</Go></div>
        </section>
      </div>
      <section className="card">
        <div className="panel-head">
          <h2 className="card-title">About</h2>
          <button className="b btn-quiet" type="button" onClick={vm.addM} style={{ height: 36, margin: "0 -10px 0 0", color: "var(--flow-cobalt)" }}>Add milestone</button>
        </div>
        <div style={{ padding: "0 24px 20px" }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: "22px", color: "var(--ink-navy)", textWrap: "pretty", paddingBottom: 14 }}>{vm.desc}</p>
          <div className="dl fact">
            <span className="muted">Client</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}><Go to="/clients" act={vm.toC}>{vm.who}</Go></span>
          </div>
          <div className="dl fact">
            <span className="muted">Started</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.a}</span>
          </div>
          <div className="dl fact">
            <span className="muted">Due</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.b}</span>
          </div>
          <div className="dl fact">
            <span className="muted">Priority</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.pr}</span>
          </div>
          <div className="dl fact">
            <span className="muted">Category</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.cat}</span>
          </div>
          <div className="dl fact">
            <span className="muted">Budget</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.bud}</span>
          </div>
          <div className="dl fact">
            <span className="muted">Invoiced</span>
            <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.inv}</span>
          </div>
          <span className="track">
            <span style={{ display: "block", width: vm.iw, height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
          </span>
        </div>
      </section>
    </div>
    </>
  );
}

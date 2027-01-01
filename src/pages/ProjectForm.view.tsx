import { Go, Icon } from '../components/ui';
import type { ProjectFormVM } from './ProjectForm';

/** Markup for design screen 06-Create-project. Logic lives in ProjectForm.tsx. */
export function ProjectFormView({ vm }: { vm: ProjectFormVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/projects">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          Projects
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><div><div className="title-row"><h1 className="page-title">{vm.ttl}</h1></div></div></div>
      </div>
      <div className="actions">
        {!!vm.dirty && <button className="b btn-secondary" type="button" onClick={vm.cancel}>Cancel</button>}
        {!!vm.clean && <Go className="b btn-secondary" to="/projects">Cancel</Go>}
        {!!vm.valid && <Go className="b btn-primary" to={vm.to} act={vm.save}>{vm.sv}</Go>}
        {!!vm.inval && <button className="b btn-primary" type="button" onClick={vm.try}>{vm.sv}</button>}
      </div>
    </header>
      {!!vm.leave && <div className="warning" role="alertdialog" aria-label="Leave without saving">
        <div style={{ flex: 1, minWidth: 260 }}>
          <b style={{ display: "block", fontWeight: 600 }}>Leave without saving?</b>
          Your changes to this project will be lost.
        </div>
        <div className="row-wrap">
          <button className="b btn-secondary" type="button" onClick={vm.stay}>Keep editing</button>
          <Go className="b btn-danger" to="/projects" act={vm.drop}>Discard changes</Go>
        </div>
      </div>}
      {!!vm.kept && <div style={{ background: "var(--cobalt-mist)", color: "var(--ink-navy)", borderRadius: 8, padding: "4px 8px 4px 16px", minHeight: 44, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 16px" }}>
        <span data-say="now">{vm.keptT}</span>
        <button className="q" type="button" onClick={vm.fresh} style={{ minHeight: 40, border: 0, background: "none", padding: "0 10px", font: "600 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>Start again</button>
      </div>}
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 360px", gap: 20, alignItems: "start" }}>
      <section className="card">
        <div style={{ padding: "22px 24px 24px" }}>
          <h2 style={{ margin: "0 0 14px", font: "600 16px/24px Inter, sans-serif" }}>What is it?</h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px" }}>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6, gridColumn: "1 / -1" }}>
              <label className="field">
                Project name
                <input className="input" type="text" value={vm.v.name} onChange={vm.on.name} />
              </label>
              {!!vm.noname && <span className="er error-text">Add a project name.</span>}
            </div>
            <label className="field">
              Client
              <select className="input" value={vm.v.client} onChange={vm.on.client}>{vm.clientO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
            </label>
            <label className="field">
              <span>
                Category
                <span className="optional">{" (optional)"}</span>
              </span>
              <select className="input" value={vm.v.cat} onChange={vm.on.cat}>
                <option value="App design">App design</option>
                <option value="Website">Website</option>
                <option value="Branding">Branding</option>
                <option value="Illustration">Illustration</option>
              </select>
            </label>
            {!!vm.newC && <div className="g" style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16, padding: 16, borderRadius: 8, background: "var(--cloud)" }}>
                <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label className="field">
                    Client name
                    <input className="input" type="text" name="cn" autoComplete="off" value={vm.v.cn} onChange={vm.on.cn} />
                  </label>
                  {!!vm.nocn && <span className="er error-text">Add the client’s name.</span>}
                </div>
                <label className="field">
                  <span>
                    Company
                    <span className="optional">{" (optional)"}</span>
                  </span>
                  <input className="input" type="text" name="cc" autoComplete="off" value={vm.v.cc} onChange={vm.on.cc} />
                </label>
                <label className="field">
                  <span>
                    Email
                    <span className="optional">{" (optional)"}</span>
                  </span>
                  <input className="input" type="email" name="ce" autoComplete="off" value={vm.v.ce} onChange={vm.on.ce} />
                </label>
              </div>}
            <label className="field" style={{ gridColumn: "1 / -1" }}>
              <span>
                Description
                <span className="optional">{" (optional)"}</span>
              </span>
              <textarea className="input" value={vm.v.desc} onChange={vm.on.desc} rows={3} style={{ height: "auto", padding: "10px 12px", lineHeight: "23px", resize: "vertical" }} />
            </label>
          </div>
        </div>
        <div style={{ padding: "22px 24px 24px", borderTop: "1px solid var(--divider)" }}>
          <h2 style={{ margin: "0 0 14px", font: "600 16px/24px Inter, sans-serif" }}>When, and for how much?</h2>
          <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px" }}>
            <label className="field">
              Start date
              <input className="input" type="date" value={vm.v.a} onChange={vm.on.a} />
            </label>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="field">
                Due date
                <input className="input" type="date" value={vm.v.b} onChange={vm.on.b} style={{ border: vm.dl }} />
              </label>
              {!!vm.bad && <span className="er error-text">The due date is before the start date.</span>}
              {!!vm.nob && <span className="er error-text">Add a due date.</span>}
            </div>
            <label className="field">
              <span>
                {vm.budL}
                <span className="optional">{" (optional)"}</span>
              </span>
              <input className="input" type="number" value={vm.v.bud} onChange={vm.on.bud} />
            </label>
            <label className="field">
              Status
              <select className="input" value={vm.v.st} onChange={vm.on.st}>
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </label>
            <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 6, fontWeight: 500 }}>
              Priority
              <div>
                <div className="toggle" role="group" aria-label="Priority">
                  <button className="b sg" type="button" aria-pressed={vm.sg.Low.sel} onClick={vm.sg.Low.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.Low.bg }}>Low</button>
                  <button className="b sg" type="button" aria-pressed={vm.sg.Medium.sel} onClick={vm.sg.Medium.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.Medium.bg }}>Medium</button>
                  <button className="b sg" type="button" aria-pressed={vm.sg.High.sel} onClick={vm.sg.High.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.High.bg }}>High</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="stack">
        <section className="card-clip">
          <div style={{ padding: "18px 20px 14px" }}>
            <h2 className="card-title">Project card</h2>
            <p className="body-muted">How it will look in your Projects list.</p>
          </div>
          <img src={vm.cov} alt={`Project cover: ${vm.cn}`} style={{ display: "block", width: "100%", height: 194, objectFit: "cover", objectPosition: "50% 38%" }} />
          <div style={{ padding: "14px 20px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <b style={{ minWidth: 0, fontSize: 16, lineHeight: "24px", fontWeight: 600, overflowWrap: "anywhere" }}>{vm.shown}</b>
              <span style={{ flex: "none" }}>
                <span style={{ borderRadius: 99, padding: "1px 10px", fontSize: 13, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", background: vm.bg, color: vm.fg }}>{vm.v.st}</span>
              </span>
            </div>
            <span style={{ display: "block", marginTop: 2, color: "var(--slate)" }}>{vm.cshown}</span>
            <span style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.25fr) 62px", gap: 12, marginTop: 12 }}>
              <span style={{ minWidth: 0 }}>
                <span className="small-muted">Tasks</span>
                <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{vm.fk}</span>
              </span>
              <span style={{ minWidth: 0 }}>
                <span className="small-muted">Budget</span>
                <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{vm.fb}</span>
              </span>
              <span style={{ minWidth: 0 }}>
                <span className="small-muted">{vm.fw}</span>
                <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{vm.fd}</span>
              </span>
            </span>
          </div>
          <div style={{ borderTop: "1px solid var(--divider)", padding: "10px 20px", fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>{vm.days}{" working days, "}{vm.rate}</div>
          <div style={{ borderTop: "1px solid var(--divider)", padding: "16px 20px 20px" }}>
            <h3 style={{ margin: 0, font: "600 14px/22px Inter, sans-serif" }}>Cover image</h3>
            <p role="status" style={{ margin: "0 0 12px", fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>{vm.why}</p>
            <div role="group" aria-label="Choose a cover" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
              {vm.covs.map((c, i) => <button key={i} className="b" type="button" aria-label={c.n} title={c.n} aria-pressed={c.sel} onClick={c.go} style={{ height: 50, padding: 0, border: 0, borderRadius: 8, overflow: "hidden", background: "var(--track)", boxShadow: c.ring }}>
                  <img src={c.s} alt="" style={{ display: "block", width: "100%", height: 50, objectFit: "cover" }} />
                </button>)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 8px", marginTop: 14 }}>
              <label className="b up" style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, height: 44, boxSizing: "border-box", padding: "0 16px", border: "1px solid var(--border-button)", borderRadius: 8, background: "var(--white)", fontWeight: 600 }}>
                <Icon name="upload" size={18} color="var(--ink-navy)" />
                {vm.ul}
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={vm.file} style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer" }} />
              </label>
              {!!vm.mine && <button className="b btn-quiet" type="button" onClick={vm.auto}>Use automatic</button>}
            </div>
            <p role="status" style={{ margin: "8px 0 0", fontSize: 13, lineHeight: "20px", color: vm.fc }}>{vm.fm}</p>
          </div>
        </section>
        {!!vm.isNew && <section className="ai-card">
            <div style={{ flex: "1 1 100%", minWidth: 0, display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <h2 className="ai-title">Have a client brief?</h2>
                <p className="ai-text">
                  <span className="ai-label" />
                  {" Copilot can turn it into stages, tasks and dates. You review everything before it is saved."}
                </p>
              </div>
            </div>
            <div className="row-wrap" style={{ paddingLeft: 32 }}><Go className="b btn-ai-outline" to="/copilot/plan">Plan from a brief</Go></div>
          </section>}
      </div>
    </div>
    </>
  );
}

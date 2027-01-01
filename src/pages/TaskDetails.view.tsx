import { Go, Icon } from '../components/ui';
import type { TaskDetailsVM } from './TaskDetails';

/** Markup for design screen 09-Task-details. Logic lives in TaskDetails.tsx. */
export function TaskDetailsView({ vm }: { vm: TaskDetailsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/tasks">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          My Tasks
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {!!vm.cv && <img src={vm.cv} alt="" style={{ flex: "none", width: 64, height: 64, objectFit: "cover", borderRadius: 10 }} />}
          <div>
            <div className="title-row"><h1 className="page-title">{vm.n}</h1></div>
            <p className="page-sub">{vm.psub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="b btn-quiet" type="button" onClick={vm.ask}>Delete</button>
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <button className="b btn-primary" type="button" onClick={vm.done}>{vm.doneLab}</button>
      </div>
    </header>
      {!!vm.del && <div className="warning" role="alertdialog" aria-label="Delete this task">
        <div style={{ flex: 1, minWidth: 260 }}>{"Delete "}{vm.n}? This cannot be undone.</div>
        <div className="row-wrap">
          <button className="b btn-secondary" type="button" onClick={vm.ask}>Keep task</button>
          <Go className="b btn-danger" to="/tasks" act={vm.kill}>Delete task</Go>
        </div>
      </div>}
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 360px", gap: 20, alignItems: "start" }}>
      <div className="stack">
        <section className="card-clip">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, padding: "18px 24px 4px" }}><h2 className="card-title">Description</h2></div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--ink-navy)", textWrap: "pretty", padding: "0 24px 22px", maxWidth: "70ch" }}>{vm.desc}</p>
          <div style={{ borderTop: "1px solid var(--divider)" }}>
            <div className="panel-head">
              <h2 className="card-title">Steps</h2>
              <span className="muted">{vm.stepT}</span>
            </div>
            {vm.steps.map((x, i) => <label key={i} className="r" style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 50, padding: "0 24px", borderTop: "1px solid var(--divider)", fontSize: 15, cursor: "pointer" }}>
                <input type="checkbox" checked={x.on} onChange={x.go} style={{ width: 20, height: 20, accentColor: "var(--flow-cobalt)", margin: 0 }} />
                <span style={{ flex: 1, textDecoration: x.ln }}>{x.n}</span>
                <span style={{ fontSize: 14, color: "var(--slate)" }}>{x.h}</span>
              </label>)}
            <form onSubmit={vm.addS} style={{ display: "flex", gap: 8, padding: "14px 24px 18px", borderTop: "1px solid var(--divider)" }}>
              <input className="input" type="text" aria-label="New step" placeholder="Add a step" value={vm.v.ns} onChange={vm.on.ns} />
              <button className="b btn-secondary" type="button" onClick={vm.addS}>Add</button>
              <button type="submit" style={{ display: "none" }}>Save</button>
            </form>
          </div>
        </section>
        {!!vm.sug && <section className="ai-card">
            <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <h2 className="ai-title">{vm.sugT}</h2>
                <p className="ai-text">
                  <span className="ai-label">AI suggestion, not saved.</span>
                  {" "}{vm.sugX}
                </p>
              </div>
            </div>
            <div className="row-wrap">
              <button className="b btn-ai-outline" type="button" onClick={vm.yes}>Approve step</button>
              <button className="b btn-ai-quiet" type="button" onClick={vm.no}>Dismiss</button>
            </div>
          </section>}
        {!!vm.nosug && <p data-say="1" style={{ margin: 0, background: "var(--status-done-bg)", color: "var(--status-done-text)", borderRadius: 8, padding: "12px 16px" }}>{vm.msg}</p>}
        {!!vm.hasLog && <section className="card">
            <div className="panel-head"><h2 className="card-title">Activity</h2></div>
            {vm.log.map((x, i) => <div key={i} style={{ display: "flex", gap: 16, padding: "11px 24px", borderTop: "1px solid var(--divider)" }}>
                <span style={{ width: 56, color: "var(--slate)" }}>{x.d}</span>
                <span>{x.t}</span>
              </div>)}
          </section>}
      </div>
      <aside className="card" aria-label="Task fields">
        <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
          <label className="field">
            Task name
            <input className="input" type="text" value={vm.v.n} onChange={vm.on.n} />
          </label>
          <label className="field">
            Status
            <select className="input" value={vm.v.st} onChange={vm.on.st}>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="In Review">In Review</option>
              <option value="Completed">Completed</option>
            </select>
          </label>
          <label className="field">
            Due date
            <input className="input" type="date" value={vm.v.due} onChange={vm.on.due} />
          </label>
          <label className="field">
            Estimated hours
            <input className="input" type="number" value={vm.v.h} onChange={vm.on.h} />
          </label>
          <div className="field">
            Priority
            <div>
              <div className="toggle" role="group" aria-label="Priority">
                <button className="b sg" type="button" aria-pressed={vm.sg.Low.sel} onClick={vm.sg.Low.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.Low.bg }}>Low</button>
                <button className="b sg" type="button" aria-pressed={vm.sg.Medium.sel} onClick={vm.sg.Medium.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.Medium.bg }}>Medium</button>
                <button className="b sg" type="button" aria-pressed={vm.sg.High.sel} onClick={vm.sg.High.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.High.bg }}>High</button>
              </div>
            </div>
          </div>
          <label className="field">
            <span>
              Project
              <span className="optional">{" (optional)"}</span>
            </span>
            <select className="input" value={vm.v.p} onChange={vm.on.p}>{vm.pO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
          </label>
          <label className="field">
            <span>
              Tags
              <span className="optional">{" (optional)"}</span>
            </span>
            <input className="input" type="text" value={vm.v.tags} onChange={vm.on.tags} />
          </label>
          <p style={{ margin: 0, fontSize: 13, lineHeight: "21px", color: "var(--slate)", textWrap: "pretty" }}>Changes save as you make them.</p>
        </div>
      </aside>
    </div>
    </>
  );
}

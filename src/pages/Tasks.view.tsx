import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { TasksVM } from './Tasks';

/** Markup for design screen 08-Board. Logic lives in Tasks.tsx. */
export function TasksView({ vm }: { vm: TasksVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">My Tasks</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        {!!vm.noform && <button className="b btn-primary" type="button" onClick={vm.add}>New task</button>}
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.form && <form className="g" onSubmit={vm.save} style={{ display: "grid", gap: 16, alignItems: "start", padding: "20px 24px", background: "var(--white)", border: "1px solid var(--border-card)", borderRadius: 12, gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.5fr) repeat(3, minmax(0, 1fr))" }}>
        <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label className="field">
            Task name
            <input className="input" type="text" value={vm.v.n} onChange={vm.on.n} />
          </label>
          {!!vm.err && <span className="er error-text">Add a task name.</span>}
        </div>
        <label className="field">
          Project
          <select className="input" value={vm.v.np} onChange={vm.on.np}>{vm.npO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
        </label>
        <label className="field">
          Due date
          <input className="input" type="date" value={vm.v.nd} onChange={vm.on.nd} />
        </label>
        <label className="field">
          <span>
            Hours
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="number" value={vm.v.nh} onChange={vm.on.nh} />
        </label>
        <label className="field">
          Priority
          <select className="input" value={vm.v.npr} onChange={vm.on.npr}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
        <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="b btn-primary" type="button" onClick={vm.save}>Add task</button>
          <button className="b btn-quiet" type="button" onClick={vm.add}>Cancel</button>
        </div>
        <button type="submit" style={{ display: "none" }}>Save</button>
      </form>}
      {!!vm.any && <>
      <div className="fl row-wrap" style={{ alignItems: "center" }}>
        <label style={{ position: "relative", display: "block", width: 260, maxWidth: "100%" }}>
          <span style={{ position: "absolute", left: 12, top: 12, display: "flex" }}><Icon name="search" size={20} color="var(--slate)" weight={1.5} /></span>
          <input className="input" type="search" aria-label="Search tasks" placeholder="Search tasks" value={vm.v.q} onChange={vm.on.q} style={{ paddingLeft: 40 }} />
        </label>
        <select className="input" aria-label="Project" value={vm.v.p} onChange={vm.on.p} style={{ width: "auto", maxWidth: "100%" }}>{vm.pO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
        <select className="input" aria-label="Priority" value={vm.v.pr} onChange={vm.on.pr} style={{ width: "auto" }}>
          <option value="Any priority">Any priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <div style={{ marginLeft: "auto" }}>
          <div className="toggle" role="group" aria-label="View">
            <button className="b sg" type="button" aria-pressed={vm.sg.board.sel} onClick={vm.sg.board.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.board.bg }}>Board</button>
            <button className="b sg" type="button" aria-pressed={vm.sg.list.sel} onClick={vm.sg.list.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.list.bg }}>List</button>
          </div>
        </div>
      </div>
      {!!vm.board && <div className="bd" style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4, minmax(240px, 1fr))", gap: 16, overflowX: "auto" }}>
          {vm.cols.map((c, i) => <section key={i} onDragOver={c.over} onDrop={c.drop} aria-label={c.n} style={{ background: "var(--column)", borderRadius: 16, padding: 8, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px 4px" }}>
                <span style={{ width: 8, height: 8, flex: "none", borderRadius: "50%", background: c.dt }} />
                <h2 style={{ margin: 0, font: "600 15px/24px Inter, sans-serif" }}>{c.n}</h2>
                <span style={{ marginLeft: "auto", color: "var(--slate)", fontVariantNumeric: "tabular-nums" }}>{c.k}</span>
              </div>
              {c.items.map((x, ii) => <article key={ii} className="k" draggable="true" onDragStart={x.drag} style={{ background: "var(--white)", border: "1px solid var(--border-card)", borderRadius: 8, padding: "14px 16px", cursor: "grab" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <Go to="/tasks" act={x.go} draggable="false" style={{ padding: "2px 0", fontSize: 15, lineHeight: "22px", fontWeight: 600, color: "var(--ink-navy)", overflowWrap: "anywhere" }}>{x.n}</Go>
                    <button className="b" type="button" aria-label={`Move ${x.n}`} aria-expanded={x.mo} data-esc={x.me} title="Move task" onClick={x.mt} style={{ flex: "none", width: 44, height: 44, margin: "-10px -12px -10px 0", border: 0, borderRadius: 8, background: x.mb, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="more" size={18} color="var(--slate)" /></button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0 12px", color: "var(--slate)" }}>
                    {!!x.cv && <img src={x.cv} alt="" style={{ flex: "none", width: 20, height: 20, objectFit: "cover", borderRadius: 5 }} />}
                    <span>{x.p}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13, lineHeight: "20px" }}>
                    <span>{x.when}</span>
                    <span style={{ color: x.pc, fontWeight: x.pw }}>{x.pr}</span>
                  </div>
                  {!!x.mo && <div data-pop="1" role="group" aria-label={`Move ${x.n} to`} style={{ margin: "12px -8px -6px", paddingTop: 8, borderTop: "1px solid var(--divider)" }}>
                      <span style={{ display: "block", padding: "2px 8px 4px", fontSize: 13, color: "var(--slate)" }}>Move to</span>
                      {x.to.map((m, iii) => <button key={iii} className="r" type="button" onClick={m.go} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", minHeight: 40, padding: "0 8px", border: 0, borderRadius: 6, background: "transparent", font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", cursor: "pointer", textAlign: "left" }}>
                          <span style={{ width: 8, height: 8, flex: "none", borderRadius: "50%", background: m.dt }} />
                          {m.t}
                        </button>)}
                    </div>}
                </article>)}
              {!!c.none && <p style={{ margin: 0, padding: "20px 8px", textAlign: "center", color: "var(--slate)" }}>Nothing here. Drag a task in.</p>}
            </section>)}
        </div>}
      {!!vm.list && <section className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="t" style={{ width: "100%", minWidth: 820, textAlign: "left", fontSize: 14 }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "30%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Task</th>
                  <th scope="col" style={{ width: "28%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Project</th>
                  <th scope="col" style={{ width: "14%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Due</th>
                  <th scope="col" style={{ width: "13%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Priority</th>
                  <th scope="col" style={{ width: "15%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {vm.all.map((x, i) => <tr key={i}>
                    <th data-l="Task" scope="row" style={{ padding: "13px 8px", fontWeight: 600 }}>
                      <Go to="/tasks" act={x.go} style={{ display: "inline-flex", alignItems: "center", minHeight: 28, color: "var(--ink-navy)" }}>{x.n}</Go>
                    </th>
                    <td data-l="Project" style={{ padding: "13px 8px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {!!x.cv && <img src={x.cv} alt="" style={{ flex: "none", width: 24, height: 24, objectFit: "cover", borderRadius: 5 }} />}
                        {x.p}
                      </span>
                    </td>
                    <td data-l="Due" style={{ padding: "13px 8px" }}>{x.due}</td>
                    <td data-l="Priority" style={{ padding: "13px 8px" }}>{x.pr}</td>
                    <td data-l="Status" style={{ padding: "13px 8px" }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </section>}
      {!!vm.none && <section className="card">
          <div data-say="1" style={{ padding: "52px 24px", textAlign: "center" }}>
            <b style={{ fontSize: 16, fontWeight: 600 }}>No tasks match</b>
            <p className="body-muted" style={{ margin: "2px 0 16px" }}>Try a shorter word, or clear the search and filters.</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button className="b btn-secondary" type="button" onClick={vm.clear}>Clear search and filters</button>
            </div>
          </div>
        </section>}
    </>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('pilot')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">No tasks yet</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>Tasks can belong to a project or stand alone, like renewing a license.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            <button className="b btn-primary" type="button" onClick={vm.open}>Add your first task</button>
          </div>
        </div>
      </section>}
    </>
  );
}

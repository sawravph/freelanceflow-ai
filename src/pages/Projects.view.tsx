import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { ProjectsVM } from './Projects';

/** Markup for design screen 05-Projects. Logic lives in Projects.tsx. */
export function ProjectsView({ vm }: { vm: ProjectsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">Projects</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <Go className="b btn-primary" to="/projects/new" act={vm.newP}>New project</Go>
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.any && <>
      <div className="fl row-wrap" style={{ alignItems: "center" }}>
        <label style={{ position: "relative", display: "block", width: 300, maxWidth: "100%" }}>
          <span style={{ position: "absolute", left: 12, top: 12, display: "flex" }}><Icon name="search" size={20} color="var(--slate)" weight={1.5} /></span>
          <input className="input" type="search" aria-label="Search projects or clients" placeholder="Search projects or clients" value={vm.v.q} onChange={vm.on.q} style={{ paddingLeft: 40 }} />
        </label>
        <select className="input" aria-label="Status" value={vm.v.st} onChange={vm.on.st} style={{ width: "auto" }}>
          <option value="All statuses">All statuses</option>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="On Hold">On Hold</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Archived">Archived</option>
        </select>
        <div style={{ marginLeft: "auto" }}>
          <div className="toggle" role="group" aria-label="View">
            <button className="b sg" type="button" aria-pressed={vm.sg.cards.sel} onClick={vm.sg.cards.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.cards.bg }}>Cards</button>
            <button className="b sg" type="button" aria-pressed={vm.sg.table.sel} onClick={vm.sg.table.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.table.bg }}>Table</button>
          </div>
        </div>
      </div>
      {!!vm.del && <div className="warning" role="alertdialog" aria-label="Delete project">
          <div style={{ flex: 1, minWidth: 260 }}>
            <b style={{ display: "block", fontWeight: 600 }}>{"Delete "}{vm.delN}?</b>
            Its tasks go too. Invoices are kept. This cannot be undone.
          </div>
          <div className="row-wrap">
            <button className="b btn-secondary" type="button" onClick={vm.keep}>Keep project</button>
            <button className="b btn-danger" type="button" onClick={vm.kill}>Delete project</button>
          </div>
        </div>}
      {!!vm.cards && <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 330px), 1fr))", gap: 20 }}>
          {vm.L.map((x, i) => <Go key={i} className="k card-clip" to="/projects" act={x.go} style={{ color: "var(--ink-navy)" }}>
              <img src={x.cv} alt="" style={{ display: "block", width: "100%", height: 184, objectFit: "cover", objectPosition: "50% 38%", opacity: x.op }} />
              <span style={{ display: "block", padding: "16px 18px 18px" }}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <b style={{ minWidth: 0, fontSize: 16, lineHeight: "24px", fontWeight: 600, overflowWrap: "anywhere" }}>{x.n}</b>
                  <span style={{ flex: "none" }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></span>
                </span>
                <span style={{ display: "block", margin: "2px 0 14px", color: "var(--slate)" }}>{x.c}</span>
                <span className="track">
                  <span style={{ display: "block", width: x.w, height: 4, borderRadius: 99, background: x.bc }} />
                </span>
                <span style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.25fr) 62px", gap: 12, marginTop: 12 }}>
                  <span style={{ minWidth: 0 }}>
                    <span className="small-muted">Tasks</span>
                    <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{x.k}</span>
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="small-muted">Budget</span>
                    <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{x.b}</span>
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="small-muted">{x.dw}</span>
                    <span style={{ display: "block", fontSize: 14, lineHeight: "22px", fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{x.dd}</span>
                  </span>
                </span>
              </span>
            </Go>)}
        </div>}
      {!!vm.table && <section className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="t" style={{ width: "100%", minWidth: 900, textAlign: "left", fontSize: 14 }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "32%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Project</th>
                  <th scope="col" style={{ width: "18%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Client</th>
                  <th scope="col" style={{ width: "14%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Status</th>
                  <th scope="col" style={{ width: "11%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Tasks</th>
                  <th scope="col" style={{ width: "14%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Date</th>
                  <th scope="col" style={{ width: "11%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "right" }}>Budget</th>
                </tr>
              </thead>
              <tbody>
                {vm.L.map((x, i) => <tr key={i}>
                    <th data-l="Project" scope="row" style={{ padding: "10px 8px", fontWeight: 600 }}>
                      <Go to="/projects" act={x.go} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 44, color: "var(--ink-navy)" }}>
                        <img src={x.cv} alt="" style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 8 }} />
                        {x.n}
                      </Go>
                    </th>
                    <td data-l="Client" style={{ padding: "13px 8px" }}>{x.c}</td>
                    <td data-l="Status" style={{ padding: "13px 8px" }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></td>
                    <td data-l="Tasks" style={{ padding: "13px 8px" }}>{x.k0}</td>
                    <td data-l="Date" style={{ padding: "13px 8px" }}>{x.due}</td>
                    <td data-l="Budget" style={{ padding: "13px 8px", textAlign: "right" }}>{x.b}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </section>}
      {!!vm.arch && <section className="card-clip">
          <div className="panel-head"><h2 className="card-title">Archived projects</h2></div>
          {vm.L.map((x, i) => <div key={i} className="w" style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 24px", borderTop: "1px solid var(--divider)" }}>
              <img src={x.cv} alt="" style={{ flex: "none", width: 48, height: 48, objectFit: "cover", borderRadius: 8 }} />
              <span style={{ flex: 1, minWidth: 180 }}>
                <b className="item-title">{x.n}</b>
                <span className="muted">{x.c}</span>
              </span>
              <button className="b btn-secondary" type="button" onClick={x.back}>Restore</button>
              <button className="b btn-quiet" type="button" onClick={x.ask} style={{ color: "var(--status-overdue-text)" }}>Delete</button>
            </div>)}
        </section>}
      {!!vm.none && <section className="card">
          <div data-say="1" style={{ padding: "52px 24px", textAlign: "center" }}>
            <b style={{ fontSize: 16, fontWeight: 600 }}>{vm.noneT}</b>
            <p className="body-muted" style={{ margin: "2px 0 16px" }}>Try a shorter word, or clear the search and filters.</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button className="b btn-secondary" type="button" onClick={vm.clear}>Clear search and filters</button>
            </div>
          </div>
        </section>}
    </>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('studio')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">No projects yet</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>A project holds the tasks, dates and budget for one piece of client work.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            <Go className="b btn-primary" to="/projects/new" act={vm.newP}>Create your first project</Go>
            <Go className="b btn-ai-outline" to="/copilot/plan">Plan from a brief</Go>
          </div>
        </div>
      </section>}
    </>
  );
}

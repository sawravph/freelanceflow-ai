import { Go, Icon } from '../components/ui';
import type { ClientDetailsVM } from './ClientDetails';

/** Markup for design screen 11-Client-details. Logic lives in ClientDetails.tsx. */
export function ClientDetailsView({ vm }: { vm: ClientDetailsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <Go className="back-link" to="/clients">
          <Icon name="chevron" size={16} color="var(--slate)" weight={2} style={{ transform: "rotate(90deg)" }} />
          Clients
        </Go>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {!!vm.cv && <img src={vm.cv} alt="" style={{ flex: "none", width: 64, height: 64, objectFit: "cover", borderRadius: 10 }} />}
          <div>
            <div className="title-row"><h1 className="page-title">{vm.n}</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="b btn-quiet" type="button" onClick={vm.ask}>Delete client</button>
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <button className="b btn-secondary" type="button" onClick={vm.edit}>Edit client</button>
        <Go className="b btn-primary" to="/projects/new" act={vm.newP}>New project</Go>
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.archived && <div className="warning">
          <div style={{ flex: "1 1 260px" }}><b style={{ display: "block", fontWeight: 600 }}>This client is archived</b>Projects and invoices are kept.</div>
          <button className="b btn-secondary" type="button" onClick={vm.restore}>Restore client</button>
        </div>}
      {!!vm.delL && <div className="warning" role="alertdialog" aria-label="Client has linked projects">
        <div style={{ flex: 1, minWidth: 260 }}>
          <b style={{ display: "block", fontWeight: 600 }}>{vm.first}{" has "}{vm.nP}</b>
          {"Move them to another client first, or archive "}{vm.first}{" and keep everything."}
        </div>
        <div className="row-wrap">
          <button className="b btn-quiet" type="button" onClick={vm.ask}>Cancel</button>
          <Go className="b btn-secondary" to="/clients" act={vm.arch}>Archive client</Go>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <select className="input" aria-label="Move projects to" value={vm.v.mv} onChange={vm.on.mv} style={{ width: "auto", maxWidth: "100%" }}>{vm.mvO.map((o, i) => <option key={i} value={o.v}>{o.t}</option>)}</select>
            <Go className="b btn-danger" to="/clients" act={vm.moveDel}>Move and delete</Go>
          </span>
        </div>
      </div>}
      {!!vm.delN && <div className="warning" role="alertdialog" aria-label="Delete this client">
        <div style={{ flex: 1, minWidth: 260 }}>{"Delete "}{vm.n}? This cannot be undone.</div>
        <div className="row-wrap">
          <button className="b btn-secondary" type="button" onClick={vm.ask}>Keep client</button>
          <Go className="b btn-danger" to="/clients" act={vm.kill}>Delete client</Go>
        </div>
      </div>}
      {!!vm.form && <form className="g" onSubmit={vm.save} style={{ display: "grid", gap: 16, alignItems: "start", padding: "20px 24px", background: "var(--white)", border: "1px solid var(--border-card)", borderRadius: 12, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label className="field">
            Client name
            <input className="input" type="text" name="n" autoComplete="off" value={vm.v.n} onChange={vm.on.n} />
          </label>
          {!!vm.err && <span className="er error-text">Add the client’s name.</span>}
        </div>
        <label className="field">
          <span>
            Company
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="text" name="c" autoComplete="off" value={vm.v.c} onChange={vm.on.c} />
        </label>
        <label className="field">
          <span>
            Email
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="email" name="e" autoComplete="off" value={vm.v.e} onChange={vm.on.e} />
        </label>
        <label className="field">
          <span>
            Phone
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="tel" name="ph" autoComplete="off" value={vm.v.ph} onChange={vm.on.ph} />
        </label>
        <label className="field">
          <span>
            Website
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="text" name="web" autoComplete="off" value={vm.v.web} onChange={vm.on.web} />
        </label>
        <label className="field">
          <span>
            City
            <span className="optional">{" (optional)"}</span>
          </span>
          <input className="input" type="text" name="city" autoComplete="off" value={vm.v.city} onChange={vm.on.city} />
        </label>
        <label className="field" style={{ gridColumn: "1 / -1" }}>
          <span>
            Notes
            <span className="optional">{" (optional)"}</span>
          </span>
          <textarea className="input" value={vm.v.note} onChange={vm.on.note} rows={3} style={{ height: "auto", padding: "10px 12px", lineHeight: "23px", resize: "vertical" }} />
        </label>
        <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="b btn-primary" type="button" onClick={vm.save}>Save changes</button>
          <button className="b btn-quiet" type="button" onClick={vm.edit}>Cancel</button>
        </div>
        <button type="submit" style={{ display: "none" }}>Save</button>
      </form>}
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 360px", gap: 20, alignItems: "start" }}>
      <div className="stack">
        <section className="card-clip">
          <div className="panel-head">
            <h2 className="card-title">Projects</h2>
            <span className="muted">{vm.act}</span>
          </div>
          {vm.PJ.map((x, i) => <Go key={i} className="r" to="/projects" act={x.go} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <img src={x.cv} alt="" style={{ flex: "none", width: 96, height: 64, objectFit: "cover", borderRadius: 8, opacity: x.op }} />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "2px 12px" }}>
                  <b style={{ fontSize: 15, fontWeight: 600 }}>{x.n}</b>
                  <span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span>
                </span>
                <span style={{ display: "flex", justifyContent: "space-between", gap: 12, margin: "2px 0 8px", color: "var(--slate)" }}>
                  <span>{x.k}</span>
                  <span>{x.d}</span>
                </span>
                <span className="track">
                  <span style={{ display: "block", width: x.w, height: 4, borderRadius: 99, background: x.bc }} />
                </span>
              </span>
            </Go>)}
          {!!vm.noP && <div style={{ padding: 24, borderTop: "1px solid var(--divider)" }}><p className="body-muted">No projects yet. Start one from the button above.</p></div>}
        </section>
        <section className="card-clip">
          <div className="panel-head">
            <h2 className="card-title">Invoices</h2>
            <Go className="b btn-quiet" to="/finance/new" act={vm.newI} style={{ height: 36, margin: "0 -10px 0 0", color: "var(--flow-cobalt)" }}>New invoice</Go>
          </div>
          {!!vm.hasI && <div style={{ borderTop: "1px solid var(--divider)" }}>
              <div style={{ overflowX: "auto" }}>
                <table className="t" style={{ width: "100%", minWidth: 640, textAlign: "left", fontSize: 14 }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "14%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Invoice</th>
                      <th scope="col" style={{ width: "34%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>For</th>
                      <th scope="col" style={{ width: "20%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Date</th>
                      <th scope="col" style={{ width: "17%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Status</th>
                      <th scope="col" style={{ width: "15%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "right" }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vm.IV.map((x, i) => <tr key={i}>
                        <th data-l="Invoice" scope="row" style={{ padding: "13px 8px", fontWeight: 500 }}>
                          <Go to="/finance" act={x.go} style={{ display: "inline-flex", alignItems: "center", minHeight: 28 }}>{x.id}</Go>
                        </th>
                        <td data-l="For" style={{ padding: "13px 8px" }}>{x.f}</td>
                        <td data-l="Date" style={{ padding: "13px 8px" }}>{x.d}</td>
                        <td data-l="Status" style={{ padding: "13px 8px" }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></td>
                        <td data-l="Amount" style={{ padding: "13px 8px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{x.a}</td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
            </div>}
          {!!vm.noI && <div style={{ padding: 24, borderTop: "1px solid var(--divider)" }}><p className="body-muted">No invoices yet.</p></div>}
        </section>
      </div>
      <div className="stack">
        {!!vm.late && <section className="card">
            <div style={{ padding: "18px 24px 20px" }}>
              <h2 className="card-title" style={{ color: "var(--status-overdue-text)" }}>{vm.lateA}{" is overdue"}</h2>
              <p className="body-muted" style={{ margin: "2px 0 14px" }}>{vm.lateI}{" was due on "}{vm.lateD}.</p>
              <Go className="b btn-secondary" to="/finance" act={vm.toI}>Send a reminder</Go>
            </div>
          </section>}
        {!!vm.hasDraft && <section style={{ border: "1.5px dashed var(--ai-border)", borderRadius: 12, background: "var(--ai-surface)", padding: "16px 20px" }}>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <p style={{ margin: 0, color: "var(--status-todo-text)", textWrap: "pretty" }}>
                  <span className="ai-label">AI-generated draft, not sent.</span>
                  {" “"}{vm.draft}”
                </p>
                <p style={{ margin: "10px 0 14px", fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>
                  {vm.sees}{" "}
                  <Go to="/settings" act={vm.toSet} style={{ display: "flex", alignItems: "center", minHeight: 32, fontWeight: 500 }}>Change what Copilot can see</Go>
                </p>
                <div className="row-wrap">
                  <button className="b btn-ai-outline" type="button" onClick={vm.copy}>{vm.cp}</button>
                  <Go className="b btn-ai-quiet" to="/copilot" act={vm.upd}>Edit in Copilot</Go>
                </div>
              </div>
            </div>
          </section>}
        <section className="card">
          <div className="panel-head"><h2 className="card-title">Contact</h2></div>
          <div style={{ padding: "0 24px 20px" }}>
            <div className="dl fact">
              <span className="muted">Email</span>
              {!!vm.e && <a href={`mailto:${vm.e}`} style={{ overflowWrap: "anywhere", textAlign: "right" }}>{vm.e}</a>}
              {!!vm.noe && <span>Not added</span>}
            </div>
            <div className="dl fact">
              <span className="muted">Phone</span>
              <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.ph}</span>
            </div>
            <div className="dl fact">
              <span className="muted">Website</span>
              <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.web}</span>
            </div>
            <div className="dl fact">
              <span className="muted">Based in</span>
              <span style={{ textAlign: "right", overflowWrap: "anywhere" }}>{vm.city}</span>
            </div>
            {!!vm.note && <div style={{ borderTop: "1px solid var(--divider)", paddingTop: 12 }}>
                <p style={{ margin: 0, fontSize: 14, lineHeight: "22px", color: "var(--ink-navy)", textWrap: "pretty" }}>{vm.note}</p>
              </div>}
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

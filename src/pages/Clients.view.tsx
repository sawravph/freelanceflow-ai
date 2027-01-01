import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { ClientsVM } from './Clients';

/** Markup for design screen 10-Clients. Logic lives in Clients.tsx. */
export function ClientsView({ vm }: { vm: ClientsVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">Clients</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        {!!vm.noform && <button className="b btn-primary" type="button" onClick={vm.add}>Add client</button>}
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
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
        <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="b btn-primary" type="button" onClick={vm.save}>Save client</button>
          <button className="b btn-quiet" type="button" onClick={vm.add}>Cancel</button>
        </div>
        <button type="submit" style={{ display: "none" }}>Save</button>
      </form>}
      {!!vm.any && <>
      <div className="fl row-wrap">
        <label style={{ position: "relative", display: "block", width: 260, maxWidth: "100%" }}>
          <span style={{ position: "absolute", left: 12, top: 12, display: "flex" }}><Icon name="search" size={20} color="var(--slate)" weight={1.5} /></span>
          <input className="input" type="search" aria-label="Search clients" placeholder="Search clients" value={vm.v.q} onChange={vm.on.q} style={{ paddingLeft: 40 }} />
        </label>
        <select className="input" aria-label="Payment status" value={vm.v.st} onChange={vm.on.st} style={{ width: "auto" }}>
          <option value="Any payment status">Any payment status</option>
          <option value="Overdue">Overdue</option>
          <option value="Shared">Shared</option>
          <option value="Part paid">Part paid</option>
          <option value="Draft">Draft</option>
          <option value="Paid">Paid</option>
              <option value="Archived">Archived</option>
        </select>
      </div>
      {!!vm.has && <section className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="t" style={{ width: "100%", minWidth: 1000, textAlign: "left", fontSize: 14 }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "21%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Client</th>
                  <th scope="col" style={{ width: "29%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Current project</th>
                  <th scope="col" style={{ width: "23%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Email</th>
                  <th scope="col" style={{ width: "17%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Last invoice</th>
                  <th scope="col" style={{ width: "10%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "right" }}>Total value</th>
                </tr>
              </thead>
              <tbody>
                {vm.L.map((x, i) => <tr key={i}>
                    <th data-l="Client" scope="row" style={{ padding: "16px 8px", fontWeight: 400 }}>
                      <Go to="/clients" act={x.go} style={{ display: "block", color: "var(--ink-navy)" }}>
                        <b className="item-title">{x.n}</b>
                        <span className="muted">{x.c}</span>
                      </Go>
                    </th>
                    <td data-l="Current project" style={{ padding: "16px 8px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        {!!x.cv && <img src={x.cv} alt="" style={{ flex: "none", width: 48, height: 48, objectFit: "cover", borderRadius: 8 }} />}
                        <span>{x.p}</span>
                      </span>
                    </td>
                    <td data-l="Email" style={{ padding: "16px 8px" }}>
                      {!!x.e && <a href={`mailto:${x.e}`} style={{ display: "inline-flex", alignItems: "center", minHeight: 28, overflowWrap: "anywhere" }}>{x.e}</a>}
                      {!!x.noe && <span className="muted">No email yet</span>}
                    </td>
                    <td data-l="Last invoice" style={{ padding: "16px 8px" }}>
                      <span>
                        {!!x.st && <span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span>}
                        <span style={{ display: "block", marginTop: 4, fontSize: 13, lineHeight: "20px", color: "var(--slate)" }}>{x.m}</span>
                      </span>
                    </td>
                    <td data-l="Total value" style={{ padding: "16px 8px", textAlign: "right", fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.t}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </section>}
      {!!vm.none && <section className="card">
          <div data-say="1" style={{ padding: "52px 24px", textAlign: "center" }}>
            <b style={{ fontSize: 16, fontWeight: 600 }}>No clients match</b>
            <p className="body-muted" style={{ margin: "2px 0 16px" }}>Try a shorter word, or clear the search and filters.</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button className="b btn-secondary" type="button" onClick={vm.clear}>Clear search and filters</button>
            </div>
          </div>
        </section>}
    </>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('cafe')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">No clients yet</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>
            Add the people you work for. Their projects, invoices and notes will sit together on one page.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            <button className="b btn-primary" type="button" onClick={vm.open}>Add your first client</button>
          </div>
        </div>
      </section>}
    </>
  );
}

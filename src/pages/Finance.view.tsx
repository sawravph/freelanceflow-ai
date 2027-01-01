import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { FinanceVM } from './Finance';

/** Markup for design screen 16-Finance. Logic lives in Finance.tsx. */
export function FinanceView({ vm }: { vm: FinanceVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">Finance</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <Go className="b btn-secondary" to="/copilot" act={vm.ctx}>
          <Icon name="spark" size={18} color="var(--copilot-orchid)" />
          Ask Copilot
        </Go>
        <Go className="b btn-primary" to="/finance/new" act={vm.newI}>New invoice</Go>
      </div>
    </header>
      {!!vm.msg && <div className="message">
        <span data-say="now">{vm.msg}</span>
        {!!vm.undo && <button className="q btn-undo" type="button" onClick={vm.undoIt}>Undo</button>}
      </div>}
      {!!vm.any && <>
      <section className="card">
        <div style={{ padding: "20px 24px 14px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px" }}>
            <div>
              <h2 className="card-title">{vm.h}</h2>
              <p className="body-muted">{vm.hd}</p>
            </div>
            {!!vm.late && <Go className="b btn-secondary" to="/finance" act={vm.toL}>Send a reminder</Go>}
          </div>
          <div aria-hidden="true" style={{ display: "flex", gap: 2, height: 16, margin: "18px 0 8px", borderRadius: 4, overflow: "hidden" }}>{vm.segs.map((x, i) => <span key={i} style={{ flex: x.v, background: x.c }} />)}</div>
          <div className="g4" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8, margin: "0 -12px" }}>
            {vm.segs.map((x, i) => <button key={i} className="r" type="button" onClick={x.go} title={x.tt} style={{ textAlign: "left", border: 0, borderRadius: 8, background: "transparent", padding: "10px 12px", font: "400 14px/22px Inter, sans-serif", color: "var(--ink-navy)", cursor: "pointer" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: x.c }} />
                  {x.n}
                </span>
                <b style={{ display: "block", fontSize: 18, lineHeight: "28px", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.a}</b>
                <span style={{ fontSize: 13, color: "var(--slate)" }}>{x.d}</span>
              </button>)}
          </div>
        </div>
      </section>
      <section className="card-clip">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 24px" }}>
          <h2 className="card-title">{vm.ttl}</h2>
          <select className="input" aria-label="Status" value={vm.v.st} onChange={vm.on.st} style={{ width: "auto" }}>
            <option value="All invoices">All invoices</option>
            <option value="Draft">Draft</option>
            <option value="Shared">Shared</option>
            <option value="Part paid">Part paid</option>
            <option value="Overdue">Overdue</option>
            <option value="Paid">Paid</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        {!!vm.has && <div style={{ borderTop: "1px solid var(--divider)" }}>
            <div style={{ overflowX: "auto" }}>
              <table className="t" style={{ width: "100%", minWidth: 940, textAlign: "left", fontSize: 14 }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "11%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Invoice</th>
                    <th scope="col" style={{ width: "18%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Client</th>
                    <th scope="col" style={{ width: "27%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>For</th>
                    <th scope="col" style={{ width: "14%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Date</th>
                    <th scope="col" style={{ width: "12%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "left" }}>Status</th>
                    <th scope="col" style={{ width: "11%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "right" }}>Amount</th>
                    <th scope="col" style={{ width: "7%", padding: "10px 8px", fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--slate)", textAlign: "right" }}>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {vm.L.map((x, i) => <tr key={i}>
                      <th data-l="Invoice" scope="row" style={{ padding: "5px 8px", fontWeight: 500 }}>
                        <Go to="/finance" act={x.go} style={{ display: "inline-flex", alignItems: "center", minHeight: 36 }}>{x.id}</Go>
                      </th>
                      <td data-l="Client" style={{ padding: "5px 8px" }}>{x.co}</td>
                      <td data-l="For" style={{ padding: "5px 8px" }}>{x.f}</td>
                      <td data-l="Date" style={{ padding: "5px 8px" }}>{x.d}</td>
                      <td data-l="Status" style={{ padding: "5px 8px" }}><span className="pill" style={{ background: x.bg, color: x.fg }}>{x.st}</span></td>
                      <td data-l="Amount" style={{ padding: "5px 8px", textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.a}</td>
                      <td data-l="Share" style={{ padding: "5px 8px", textAlign: "right" }}>
                        {!!x.sh && <Go to="/finance" act={x.share} aria-label={`Share ${x.id}`} style={{ display: "inline-flex", alignItems: "center", minHeight: 36, fontWeight: 500 }}>Share</Go>}
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>}
        {!!vm.none && <div style={{ padding: "40px 24px", textAlign: "center", borderTop: "1px solid var(--divider)" }}><p className="body-muted">No invoices with this status.</p></div>}
      </section>
    </>}
      {!!vm.zero && <section className="card">
        <div className="empty">
          <img src={cover('cafe')} alt="" style={{ display: "block", flex: "none", width: 280, height: 168, objectFit: "cover", borderRadius: 12 }} />
          <h2 className="empty-title">No invoices yet</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 18 }}>Create an invoice, share it with your client and record payments as they arrive.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            <Go className="b btn-primary" to="/finance/new" act={vm.newI}>Create your first invoice</Go>
          </div>
        </div>
      </section>}
    </>
  );
}

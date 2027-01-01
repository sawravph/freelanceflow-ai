import { Go, Icon } from '../components/ui';
import type { SettingsVM } from './Settings';

/** Markup for design screen 19-Settings. Logic lives in Settings.tsx. */
export function SettingsView({ vm }: { vm: SettingsVM }) {
  return (
    <>
      <header style={{ maxWidth: 1108, display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><div><div className="title-row"><h1 className="page-title">Settings</h1></div></div></div>
      </div>
      <div className="actions">
        <span role="status" style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--slate)" }}>
          <Icon name="check" size={18} color="var(--status-done-text)" weight={2.25} />
          {vm.sv}
        </span>
      </div>
    </header>
      <div className="g" style={{ display: "grid", gridTemplateColumns: "220px minmax(0, 860px)", gap: 28, alignItems: "start" }}>
      <div role="group" aria-label="Settings sections" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {vm.tabs.map((x, i) => <button key={i} className="b" type="button" aria-pressed={x.sel} onClick={x.go} style={{ textAlign: "left", height: 44, border: 0, borderRadius: 8, padding: "0 14px", background: x.bg, font: `${x.w} 14px Inter, sans-serif`, color: "var(--ink-navy)" }}>{x.t}</button>)}
      </div>
      <div>
        {!!vm.is.prof && <section className="card">
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "22px 24px 20px" }}>
              <span aria-hidden="true" style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--cobalt-mist)", color: "var(--flow-cobalt)", display: "flex", alignItems: "center", justifyContent: "center", font: "700 22px Manrope, sans-serif" }}>{vm.ini}</span>
              <div>
                <h2 className="card-title">{vm.v.name}</h2>
                <span className="muted">{vm.jobT}</span>
              </div>
            </div>
            <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px", padding: "4px 24px 26px" }}>
              <label className="field">
                Full name
                <input className="input" type="text" name="name" autoComplete="name" value={vm.v.name} onChange={vm.on.name} />
              </label>
              <label className="field">
                Email
                <input className="input" type="email" name="email" autoComplete="email" value={vm.v.email} onChange={vm.on.email} />
              </label>
              <label className="field">
                Kind of work
                <select className="input" value={vm.v.job} onChange={vm.on.job}>
                  <option value="Creative">Creative</option>
                  <option value="Technical">Technical</option>
                  <option value="Content">Content</option>
                  <option value="Business and marketing">Business and marketing</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="field">
                Based in
                <input className="input" type="text" name="city" autoComplete="address-level2" value={vm.v.city} onChange={vm.on.city} />
              </label>
              {!!vm.other && <label className="field" style={{ gridColumn: "1 / -1" }}>
                  <span>
                    Your work, in your own words
                    <span className="optional">{" (optional)"}</span>
                  </span>
                  <input className="input" type="text" value={vm.v.mine} onChange={vm.on.mine} />
                </label>}
            </div>
            <div style={{ borderTop: "1px solid var(--divider)" }}>
              <div className="panel-head"><h2 className="card-title">Workspace</h2></div>
              <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px", padding: "4px 24px 26px" }}>
                <label className="field">
                  Workspace name
                  <input className="input" type="text" name="ws" autoComplete="organization" value={vm.v.ws} onChange={vm.on.ws} />
                </label>
                <label className="field">
                  Currency
                  <select className="input" value={vm.v.cur} onChange={vm.on.cur}>
                    <option value="Indian rupee (₹)">Indian rupee (₹)</option>
                    <option value="US dollar ($)">US dollar ($)</option>
                    <option value="Euro (€)">Euro (€)</option>
                    <option value="British pound (£)">British pound (£)</option>
                  </select>
                </label>
                <label className="field">
                  Time zone
                  <select className="input" value={vm.v.tz} onChange={vm.on.tz}>
                    <option value="Kolkata (GMT+5:30)">Kolkata (GMT+5:30)</option>
                    <option value="London (GMT)">London (GMT)</option>
                    <option value="New York (GMT-5)">New York (GMT-5)</option>
                    <option value="Singapore (GMT+8)">Singapore (GMT+8)</option>
                  </select>
                </label>
                <label className="field">
                  Week starts on
                  <select className="input" value={vm.v.wk} onChange={vm.on.wk}>
                    <option value="Monday">Monday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </label>
                <label className="field">
                  Working day starts
                  <input className="input" type="time" value={vm.v.ds} onChange={vm.on.ds} />
                </label>
                <label className="field">
                  Working day ends
                  <input className="input" type="time" value={vm.v.de} onChange={vm.on.de} />
                </label>
              </div>
            </div>
          </section>}
        {!!vm.is.inv && <section className="card">
            <div className="panel-head"><h2 className="card-title">Business details</h2></div>
            <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px", padding: "4px 24px 26px" }}>
              <label className="field" style={{ gridColumn: "1 / -1" }}>
                Address on invoices
                <input className="input" type="text" value={vm.v.addr} onChange={vm.on.addr} />
              </label>
              <label className="field">
                <span>
                  GSTIN
                  <span className="optional">{" (optional)"}</span>
                </span>
                <input className="input" type="text" value={vm.v.gstin} onChange={vm.on.gstin} />
              </label>
              <label className="field">
                Payment due after
                <select className="input" value={vm.v.terms} onChange={vm.on.terms}>
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                </select>
              </label>
            </div>
            <div style={{ borderTop: "1px solid var(--divider)" }}>
              <div className="panel-head"><h2 className="card-title">How clients pay you</h2></div>
              <div style={{ padding: "0 24px 14px" }}><p className="body-muted">Clients see these details on every invoice you share.</p></div>
              <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px", padding: "4px 24px 26px" }}>
                <label className="field">
                  Account name
                  <input className="input" type="text" value={vm.v.bn} onChange={vm.on.bn} />
                </label>
                <label className="field">
                  Bank
                  <input className="input" type="text" value={vm.v.bk} onChange={vm.on.bk} />
                </label>
                <label className="field">
                  Account number
                  <input className="input" type="text" value={vm.v.ac} onChange={vm.on.ac} />
                </label>
                <label className="field">
                  IFSC
                  <input className="input" type="text" value={vm.v.ifsc} onChange={vm.on.ifsc} />
                </label>
                <label className="field">
                  <span>
                    UPI ID
                    <span className="optional">{" (optional)"}</span>
                  </span>
                  <input className="input" type="text" value={vm.v.upi} onChange={vm.on.upi} />
                </label>
              </div>
            </div>
          </section>}
        {!!vm.is.cop && <section className="card">
            <div className="panel-head"><h2 className="card-title">What Copilot can see</h2></div>
            <label className="switch-row">
              <span>
                <b className="item-title">Projects and tasks</b>
                <span className="muted">Names, dates, status and your hour estimates</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.c1} onChange={vm.on.c1} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Calendar</b>
                <span className="muted">Used to spot busy days and deadline risks</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.c2} onChange={vm.on.c2} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Clients</b>
                <span className="muted">Names and notes, used when drafting messages</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.c3} onChange={vm.on.c3} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Invoices and payments</b>
                <span className="muted">Amounts and due dates, used in reminders</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.c4} onChange={vm.on.c4} />
            </label>
            <div style={{ borderTop: "1px solid var(--divider)", padding: "16px 24px" }}>
              <p className="body-muted">
                Copilot never uses anything that is switched off, and it always asks before it changes your work.
              </p>
            </div>
          </section>}
        {!!vm.is.note && <section className="card">
            <div className="panel-head"><h2 className="card-title">Notifications</h2></div>
            <div style={{ padding: "0 24px 14px" }}><p className="body-muted">This prototype saves your choices but does not send anything yet.</p></div>
            <label className="switch-row">
              <span>
                <b className="item-title">Deadlines</b>
                <span className="muted">The day before a task or milestone is due</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.n1} onChange={vm.on.n1} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Overdue invoices</b>
                <span className="muted">On the first day an invoice is overdue</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.n2} onChange={vm.on.n2} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Deadline risks from Copilot</b>
                <span className="muted">When the week looks too full</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.n3} onChange={vm.on.n3} />
            </label>
            <label className="switch-row">
              <span>
                <b className="item-title">Weekly summary</b>
                <span className="muted">By email every Monday at 9:00</span>
              </span>
              <input className="sw" type="checkbox" role="switch" checked={vm.v.n4} onChange={vm.on.n4} />
            </label>
          </section>}
        {!!vm.is.safe && <section className="card">
            <div className="panel-head"><h2 className="card-title">Password</h2></div>
            <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px", padding: "4px 24px 26px" }}>
              <label className="field">
                Current password
                <input className="input" type="password" name="p1" autoComplete="current-password" value={vm.v.p1} onChange={vm.on.p1} />
              </label>
              <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label className="field">
                  New password
                  <input className="input" type="password" name="p2" autoComplete="new-password" value={vm.v.p2} onChange={vm.on.p2} />
                </label>
                <span className={vm.pk} style={{ fontWeight: 400, color: vm.pc }}>{vm.pm}</span>
              </div>
              <div><button className="b btn-secondary" type="button" onClick={vm.pw}>{vm.pb}</button></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px", padding: "18px 24px", borderTop: "1px solid var(--divider)" }}>
              <div>
                <h2 className="card-title">Export</h2>
                <p className="body-muted">Download projects, clients and invoices as spreadsheets.</p>
              </div>
              <button className="b btn-secondary" type="button" onClick={vm.export}>{vm.exp}</button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px", padding: "18px 24px", borderTop: "1px solid var(--divider)" }}>
              <div>
                <h2 className="card-title">Sample data</h2>
                <p className="body-muted">{vm.smT}</p>
              </div>
              <div className="row-wrap">{vm.sure && <button className="b btn-quiet" type="button" onClick={vm.unsure}>Keep it</button>}<button className="b btn-secondary" type="button" onClick={vm.sample}>{vm.smB}</button></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 24px", padding: "18px 24px", borderTop: "1px solid var(--divider)" }}>
              <div>
                <h2 className="card-title">This device</h2>
                <p className="body-muted">{"Logged in as "}{vm.v.email}.</p>
              </div>
              <Go className="b btn-secondary" to="/login" act={vm.out}>Log out</Go>
            </div>
          </section>}
      </div>
    </div>
    </>
  );
}

import { Go, Icon } from '../components/ui';
import { cover } from '../components/covers';
import type { HomeVM } from './Home';

/** Markup for design screen Main. Logic lives in Home.tsx. */
export function HomeView({ vm }: { vm: HomeVM }) {
  return (
    <>
      {!!vm.nf && <>
      <header className="page-header">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div>
              <div className="title-row"><h1 className="page-title">{vm.hi}</h1></div>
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
      <section className="card-clip">
        <div className="panel-head">
          <h2 className="card-title">This week</h2>
          <Go to="/calendar" style={{ display: "inline-block", padding: "4px 0", margin: "-4px 0", fontWeight: 500 }}>Calendar</Go>
        </div>
        <div style={{ borderTop: "1px solid var(--divider)" }}>
          <div data-sx="This week" style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 980, display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr)) 1.3fr" }}>
              {vm.days.map((d, i) => <div key={i} style={{ padding: "14px 16px 18px", minHeight: 92, boxSizing: "border-box", borderLeft: d.bl, background: d.bg }}>
                  <div style={{ fontWeight: 600, marginBottom: 8, color: d.fg }}>{d.n}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {d.L.map((e, ii) => <span key={ii} style={{ display: "flex", gap: 6, alignItems: "flex-start", fontSize: 13, lineHeight: "19px", fontWeight: e.w, color: e.c }}>
                        {!!e.fl && <Icon name="flag" size={15} color="var(--ink-navy)" style={{ marginTop: 2 }} />}
                        {e.t}
                      </span>)}
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </section>
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.55fr) minmax(0, 1fr)", gap: 20, alignItems: "start" }}>
        <div className="stack">
          <section className="card-clip">
            <div className="panel-head">
              <h2 className="card-title">Today</h2>
              <span className="muted" role="status">{vm.left}</span>
            </div>
            {!!vm.noTasks && <div style={{ borderTop: "1px solid var(--divider)", padding: "14px 24px" }}><p className="body-muted">Nothing is due soon. Tasks with a due date in the next two weeks show up here.</p></div>}
            {vm.tasks.map((t, i) => <div key={i} className="r w" style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 24px 9px 14px", borderTop: "1px solid var(--divider)" }}>
                <label style={{ width: 44, height: 44, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <input type="checkbox" aria-label={t.label} checked={t.done} onChange={t.toggle} style={{ width: 20, height: 20, accentColor: "var(--flow-cobalt)", margin: 0 }} />
                </label>
                <Go to="/tasks" act={t.go} style={{ flex: 1, minWidth: 180, color: "var(--ink-navy)" }}>
                  <span style={{ display: "block", fontSize: 15, lineHeight: "22px", fontWeight: 600, textDecoration: t.strike }}>{t.name}</span>
                  <span className="muted">{t.meta}</span>
                </Go>
                <span className="muted" style={{ whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{t.hours}</span>
                <span className="ps"><span className="pill" style={{ background: t.bg, color: t.fg }}>{t.status}</span></span>
              </div>)}
            <div style={{ borderTop: "1px solid var(--divider)", padding: "0 24px" }}>
              <Go to="/tasks" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 500 }}>All tasks</Go>
            </div>
          </section>
          {!!vm.ai && <section className="ai-card">
            <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <h2 className="ai-title">{vm.aiTitle}</h2>
                <p className="ai-text">
                  <span className="ai-label">{vm.aiLabel}.</span>
                  {" "}{vm.aiText}
                </p>
              </div>
            </div>
            <div className="row-wrap">
              {!!vm.open && <div className="row-wrap">
                  <button className="b btn-ai-outline" type="button" onClick={vm.approve}>Approve move</button>
                  <button className="b btn-ai-quiet" type="button" onClick={vm.dismiss}>Dismiss</button>
                </div>}
              {!!vm.shut && <button className="b btn-ai-outline" type="button" onClick={vm.reopen}>Undo</button>}
            </div>
          </section>}
        </div>
        <div className="stack">
          <section className="card-clip">
            <div className="panel-head">
              <h2 className="card-title">Active projects</h2>
              <Go to="/projects" style={{ display: "inline-block", padding: "4px 0", margin: "-4px 0", fontWeight: 500 }}>All projects</Go>
            </div>
            {!!vm.noProjs && <div style={{ borderTop: "1px solid var(--divider)", padding: "14px 24px" }}><p className="body-muted">No active projects. Projects with the status In Progress show up here.</p></div>}
            {vm.projs.map((x, i) => <Go key={i} className="r" to="/projects" act={x.go} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
                <img src={x.cv} alt="" style={{ flex: "none", width: 48, height: 48, objectFit: "cover", borderRadius: 8 }} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <b style={{ fontSize: 15, fontWeight: 600 }}>{x.n}</b>
                    <span style={{ whiteSpace: "nowrap", color: "var(--slate)" }}>{x.k}</span>
                  </span>
                  <span className="muted">{x.due}</span>
                  <span className="track" style={{ marginTop: 6 }}>
                    <span style={{ display: "block", width: x.w, height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
                  </span>
                </span>
              </Go>)}
          </section>
          {!!vm.owed && <section className="card-clip">
              <div className="panel-head">
                <h2 className="card-title">Waiting to be paid</h2>
                <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{vm.owe}</span>
              </div>
              {vm.bills.map((x, i) => <Go key={i} className="r" to="/finance" act={x.go} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
                  <span>
                    <b className="item-title">{x.co}</b>
                    <span style={{ color: x.c }}>{x.d}</span>
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.a}</span>
                </Go>)}
            </section>}
        </div>
      </div>
    </>}
      {!!vm.fr && <>
      <header className="page-header">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div>
              <div className="title-row"><h1 className="page-title">{vm.welcome}</h1></div>
              <p className="page-sub">Your workspace is ready. Start with any of these.</p>
            </div>
          </div>
        </div>
        <div className="actions" />
      </header>
      <div className="g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 420px", gap: 20, alignItems: "start" }}>
        <div className="stack" style={{ minWidth: 0 }}>
          <section className="card-clip">
            <div className="panel-head">
              <h2 className="card-title">Set up your work</h2>
              <span className="muted">{vm.stepN}{" of 3 done"}</span>
            </div>
            <Go className="r" to="/clients" act={vm.toC} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <span style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${vm.s1.bd}`, background: vm.s1.bg, fontWeight: 600 }}>
                {!!vm.s1.y && <Icon name="check" size={16} color="var(--white)" weight={2.5} />}
                {!!vm.s1.n && <>1</>}
              </span>
              <span style={{ flex: 1 }}>
                <b style={{ display: "block", fontSize: 16, lineHeight: "24px", fontWeight: 600 }}>Add your first client</b>
                <span className="muted">A name is enough. You can add the rest later.</span>
              </span>
              <Icon name="chevron" size={18} color="var(--slate)" weight={2} style={{ transform: "rotate(-90deg)" }} />
            </Go>
            <Go className="r" to="/projects/new" act={vm.toP} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <span style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${vm.s2.bd}`, background: vm.s2.bg, fontWeight: 600 }}>
                {!!vm.s2.y && <Icon name="check" size={16} color="var(--white)" weight={2.5} />}
                {!!vm.s2.n && <>2</>}
              </span>
              <span style={{ flex: 1 }}>
                <b style={{ display: "block", fontSize: 16, lineHeight: "24px", fontWeight: 600 }}>Create a project</b>
                <span className="muted">Set a due date and a budget, then add tasks.</span>
              </span>
              <Icon name="chevron" size={18} color="var(--slate)" weight={2} style={{ transform: "rotate(-90deg)" }} />
            </Go>
            <Go className="r" to="/finance/new" act={vm.toI} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", borderTop: "1px solid var(--divider)", color: "var(--ink-navy)" }}>
              <span style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${vm.s3.bd}`, background: vm.s3.bg, fontWeight: 600 }}>
                {!!vm.s3.y && <Icon name="check" size={16} color="var(--white)" weight={2.5} />}
                {!!vm.s3.n && <>3</>}
              </span>
              <span style={{ flex: 1 }}>
                <b style={{ display: "block", fontSize: 16, lineHeight: "24px", fontWeight: 600 }}>Create an invoice</b>
                <span className="muted">Choose the project and the work you want to bill.</span>
              </span>
              <Icon name="chevron" size={18} color="var(--slate)" weight={2} style={{ transform: "rotate(-90deg)" }} />
            </Go>
          </section>
          <section className="ai-card">
            <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", gap: 12 }}>
              <span style={{ paddingTop: 2 }}><Icon name="spark" size={20} color="var(--copilot-orchid)" /></span>
              <div>
                <h2 className="ai-title">Already have a client brief?</h2>
                <p className="ai-text">
                  <span className="ai-label" />
                  {" Copilot can turn it into stages, tasks and dates. You approve everything before it is saved."}
                </p>
              </div>
            </div>
            <div className="row-wrap"><Go className="b btn-ai-outline" to="/copilot/plan">Plan from a brief</Go></div>
          </section>
        </div>
        <section className="card-clip">
          <img src={cover('studio')} alt="" style={{ display: "block", flex: "none", width: "100%", height: 230, objectFit: "cover", borderRadius: 0 }} />
          <div style={{ padding: "18px 24px 24px" }}>
            <h2 style={{ margin: "0 0 4px", font: "600 16px/24px Inter, sans-serif" }}>Want to look around first?</h2>
            <p className="body-muted" style={{ marginBottom: 16 }}>
              Fill the workspace with sample clients, projects and invoices. You can clear them at any time.
            </p>
            <button className="b btn-secondary" type="button" onClick={vm.sample}>Use sample data</button>
          </div>
        </section>
      </div>
    </>}
    </>
  );
}

import { Go, Icon } from '../components/ui';
import type { CopilotVM } from './Copilot';

/** Markup for design screen 13-Copilot. Logic lives in Copilot.tsx. */
export function CopilotView({ vm }: { vm: CopilotVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">AI Copilot</h1></div>
            <p className="page-sub">Copilot suggests. Nothing is saved until you approve it.</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="b btn-secondary" type="button" onClick={vm.clear}>New chat</button>
        <Go className="b btn-ai-outline" to="/copilot/plan">Plan a project</Go>
      </div>
    </header>
      <div className="g" style={{ flex: 1, display: "grid", gridTemplateColumns: "264px minmax(0, 1fr)", gap: 20 }}>
      <div className="po" style={{ display: "none" }}>
        <div style={{ display: "grid", gap: 8 }}>
          <details className="hd">
            <summary>
              History
              <Icon name="chevron" size={18} color="var(--slate)" weight={2} />
            </summary>
            <div style={{ padding: "0 8px 8px" }}>
              <nav aria-label="Conversation history" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <h2 className="vh" style={{ margin: 0, padding: "4px 12px 8px", font: "600 16px/24px Inter, sans-serif" }}>History</h2>
                {vm.hist.map((x, i) => <button key={i} className="b" type="button" onClick={x.go} aria-pressed={x.sel} style={{ textAlign: "left", border: 0, borderRadius: 8, minHeight: 52, padding: "6px 12px", background: x.bg, font: `${x.w} 14px/20px Inter, sans-serif`, color: "var(--ink-navy)" }}>
                    {x.t}
                    <span style={{ display: "block", fontSize: 13, fontWeight: 400, color: "var(--slate)" }}>{x.d}</span>
                  </button>)}
              </nav>
            </div>
          </details>
          <details className="hd">
            <summary>
              What Copilot can see
              <Icon name="chevron" size={18} color="var(--slate)" weight={2} />
            </summary>
            <div style={{ padding: "0 4px 10px" }}>
              <div style={{ padding: "0 12px 4px" }}>
                <h2 className="vh" style={{ margin: "0 0 6px", font: "600 14px/22px Inter, sans-serif" }}>What Copilot can see</h2>
                {vm.sees.map((x, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
                    {!!x.y && <Icon name="check" size={16} color="var(--copilot-orchid)" weight={2.25} />}
                    {!!x.n && <Icon name="close" size={16} color="var(--slate)" weight={2} />}
                    {x.t}
                  </div>)}
                <p style={{ fontSize: 13, lineHeight: "21px", color: "var(--slate)", textWrap: "pretty", margin: "8px 0" }}>It never mixes details from one client into another client&rsquo;s message.</p>
                <Go to="/settings" act={vm.toSet} style={{ display: "inline-flex", alignItems: "center", minHeight: 32, fontWeight: 500 }}>Change what it can see</Go>
              </div>
            </div>
          </details>
        </div>
      </div>
      <div className="hp" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 28 }}>
        <nav aria-label="Conversation history" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <h2 style={{ margin: 0, padding: "4px 12px 8px", font: "600 16px/24px Inter, sans-serif" }}>History</h2>
          {vm.hist.map((x, i) => <button key={i} className="b" type="button" onClick={x.go} aria-pressed={x.sel} style={{ textAlign: "left", border: 0, borderRadius: 8, minHeight: 52, padding: "6px 12px", background: x.bg, font: `${x.w} 14px/20px Inter, sans-serif`, color: "var(--ink-navy)" }}>
              {x.t}
              <span style={{ display: "block", fontSize: 13, fontWeight: 400, color: "var(--slate)" }}>{x.d}</span>
            </button>)}
        </nav>
        <aside style={{ padding: "0 12px 4px" }}>
          <h2 style={{ margin: "0 0 6px", font: "600 14px/22px Inter, sans-serif" }}>What Copilot can see</h2>
          {vm.sees.map((x, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
              {!!x.y && <Icon name="check" size={16} color="var(--copilot-orchid)" weight={2.25} />}
              {!!x.n && <Icon name="close" size={16} color="var(--slate)" weight={2} />}
              {x.t}
            </div>)}
          <p style={{ fontSize: 13, lineHeight: "21px", color: "var(--slate)", textWrap: "pretty", margin: "8px 0" }}>It never mixes details from one client into another client&rsquo;s message.</p>
          <Go to="/settings" act={vm.toSet} style={{ display: "inline-flex", alignItems: "center", minHeight: 32, fontWeight: 500 }}>Change what it can see</Go>
        </aside>
      </div>
      <section className="card" style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ flex: 1, width: "100%", maxWidth: 760, margin: "0 auto", boxSizing: "border-box", padding: "28px 28px", display: "flex", flexDirection: "column", gap: 24 }}>
          {!!vm.ctx && <div style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--border-card)", borderRadius: 8, padding: "4px 4px 4px 6px" }}>
              <img src={vm.ctxC} alt="" style={{ width: 32, height: 32, objectFit: "cover", borderRadius: 6 }} />
              <span>
                {"About "}
                <b style={{ fontWeight: 600 }}>{vm.ctxN}</b>
              </span>
              <button className="b" type="button" aria-label="Ask about all projects instead" onClick={vm.noCtx} style={{ width: 36, height: 36, border: 0, borderRadius: 6, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="close" size={16} color="var(--slate)" weight={2} /></button>
            </div>}
          {!!vm.empty && <div style={{ margin: "auto 0" }}>
              <Icon name="spark" size={32} color="var(--copilot-orchid)" />
              <h2 style={{ margin: "12px 0 4px", font: "700 26px/34px Manrope, sans-serif", letterSpacing: "-0.02em" }}>What do you need?</h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty" }}>Pick a prompt below, or describe it in your own words.</p>
            </div>}
          {!!vm.ask && <div style={{ alignSelf: "flex-end", maxWidth: "80%", background: "var(--cobalt-mist)", borderRadius: "14px 14px 4px 14px", padding: "11px 16px", fontSize: 15, lineHeight: "23px" }}>{vm.q}</div>}
          {!!vm.busy && <div style={{ display: "flex", gap: 14 }}>
              <span style={{ paddingTop: 1 }}><Icon name="spark" size={22} color="var(--copilot-orchid)" /></span>
              <div style={{ flex: 1 }}>
                <span data-say="1" style={{ fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--orchid-dark)" }}>Reading your projects and tasks</span>
                <div className="sk" style={{ marginTop: 10, display: "grid", gap: 10 }}>
                  <span style={{ height: 18, width: "62%", borderRadius: 6, background: "#EFE3F3" }} />
                  <span style={{ height: 14, width: "88%", borderRadius: 6, background: "#F4ECF7" }} />
                  <span style={{ height: 14, width: "74%", borderRadius: 6, background: "#F4ECF7" }} />
                </div>
              </div>
            </div>}
          {!!vm.err && <div role="alert" style={{ border: "1px solid var(--error-border)", background: "var(--error-bg)", borderRadius: 12, padding: "16px 20px" }}>
              <h2 style={{ margin: "0 0 2px", font: "600 16px/24px Inter, sans-serif" }}>Copilot could not answer</h2>
              <p style={{ margin: "0 0 14px", maxWidth: "60ch" }}>{vm.errT}</p>
              <div className="row-wrap">
                <button className="b btn-primary" type="button" onClick={vm.again}>Try again</button>
                <Go className="b btn-secondary" to="/tasks">Open my tasks</Go>
              </div>
            </div>}
          {!!vm.ans && <div style={{ display: "flex", gap: 14 }}>
              <span style={{ paddingTop: 1 }}><Icon name="spark" size={22} color="var(--copilot-orchid)" /></span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <span style={{ fontSize: 13, lineHeight: "20px", fontWeight: 500, color: "var(--orchid-dark)" }}>AI-generated</span>
                <span className="vh" data-say="1">{"Copilot answered: "}{vm.a}</span>
                <h2 style={{ margin: "6px 0 12px", font: "700 20px/28px Manrope, sans-serif", letterSpacing: "-0.01em", textWrap: "balance" }}>{vm.a}</h2>
                {!!vm.list && <ol style={{ margin: 0, padding: "0 0 0 20px", fontSize: 15, lineHeight: "24px" }}>{vm.pts.map((x, i) => <li key={i} style={{ padding: "0 0 10px 6px" }}>{x.t}</li>)}</ol>}
                {!!vm.mail && <textarea className="input" aria-label="Draft message" rows={8} value={vm.v.mail} onChange={vm.on.mail} style={{ height: "auto", padding: "12px 14px", lineHeight: "23px", resize: "vertical" }} />}
                <p className="body-muted" style={{ margin: "6px 0 18px" }}>{vm.why}</p>
                <div className="row-wrap">
                  <Go className="b btn-ai" to={vm.href}>{vm.act}</Go>
                  <button className="b btn-secondary" type="button" onClick={vm.copy}>{vm.cp}</button>
                  <button className="b btn-quiet" type="button" onClick={vm.again}>Regenerate</button>
                </div>
              </div>
            </div>}
        </div>
        <div style={{ width: "100%", maxWidth: 760, margin: "0 auto", boxSizing: "border-box", padding: "0 28px 24px" }}>
          <div className="row-wrap" style={{ marginBottom: 12 }}>
            {vm.pr.map((x, i) => <button key={i} className="b" type="button" onClick={x.go} style={{ height: 44, padding: "0 14px", border: "1px solid #D3DAE6", borderRadius: 8, background: "var(--white)", font: "500 14px Inter, sans-serif", color: "var(--ink-navy)" }}>{x.t}</button>)}
          </div>
          <form onSubmit={vm.send} style={{ position: "relative" }}>
            <input className="input" type="text" aria-label="Message Copilot" placeholder={vm.ph} value={vm.v.m} onChange={vm.on.m} style={{ height: 56, padding: "0 64px 0 18px", borderRadius: 12 }} />
            <button className="b" type="submit" aria-label="Send" style={{ position: "absolute", right: 6, top: 6, width: 44, height: 44, border: 0, borderRadius: 8, background: "var(--flow-cobalt)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="send" size={20} color="var(--white)" weight={2} /></button>
          </form>
        </div>
      </section>
    </div>
    </>
  );
}

import { Go, Logo } from '../components/ui';
import type { OnboardingVM } from './Onboarding';

/** Markup for design screen 03-Onboarding. Logic lives in Onboarding.tsx. */
export function OnboardingView({ vm }: { vm: OnboardingVM }) {
  return (
    <>
      <div className="sh" style={{ minHeight: "100vh", boxSizing: "border-box", background: "var(--white)", color: "var(--ink-navy)", fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: "22px", display: "flex" }}>
      <main id="main" tabIndex={-1} className="pd" style={{ flex: "0 1 720px", minWidth: 0, boxSizing: "border-box", padding: "36px 96px 32px", display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink-navy)", whiteSpace: "nowrap" }}>
          <Logo size={32} />
          <span style={{ font: "800 18px/1 Manrope, sans-serif", letterSpacing: "-0.02em" }}>
            {"FreelanceFlow "}
            <span style={{ fontWeight: 500 }}>AI</span>
          </span>
        </div>
        <div style={{ marginTop: 16 }}>
          <h1 className="hero-title">Set up your workspace</h1>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>You can change all of this later in Settings.</p>
        </div>
        <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
          <legend style={{ padding: 0, fontWeight: 500, marginBottom: 6 }}>What kind of work do you do?</legend>
          <div style={{ border: "1px solid var(--border-button)", borderRadius: 12, overflow: "hidden" }}>
            {vm.jobs.map((j, i) => <button key={i} className="r" type="button" aria-pressed={j.sel} onClick={j.go} style={{ width: "100%", minHeight: 56, display: "flex", alignItems: "center", gap: 14, padding: "6px 18px", border: 0, boxShadow: "0 1px 0 var(--divider)", background: j.bg, textAlign: "left", font: "400 14px/20px Inter, sans-serif", color: "var(--ink-navy)", cursor: "pointer" }}>
                <span style={{ width: 18, height: 18, flex: "none", boxSizing: "border-box", borderRadius: "50%", border: j.ring, background: "var(--white)" }} />
                <b className="hw" style={{ width: 184, fontSize: 15, fontWeight: 600 }}>{j.n}</b>
                <span className="hp muted">{j.d}</span>
              </button>)}
          </div>
          {!!vm.other && <div style={{ marginTop: 14 }}>
              <label className="field">
                <span>
                  Tell us in your own words
                  <span className="optional">{" (optional)"}</span>
                </span>
                <input className="input" type="text" value={vm.v.mine} onChange={vm.on.mine} />
              </label>
            </div>}
        </fieldset>
        <div className="g" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 16px" }}>
          <label className="field" style={{ gridColumn: "1 / -1" }}>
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
        </div>
        <div className="row-wrap">
          <Go className="b btn-primary" to="/" act={vm.start} style={{ height: 48, fontSize: 15, padding: "0 22px" }}>Open my workspace</Go>
          <Go className="b btn-quiet" to="/" act={vm.skip} style={{ height: 48 }}>Skip for now</Go>
        </div>
      </main>
      <aside className="pd hp" aria-label="Preview" style={{ flex: 1, minWidth: 320, boxSizing: "border-box", background: "var(--cobalt-mist)", padding: 64, display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Logo size={36} />
          <b style={{ font: "700 22px/30px Manrope, sans-serif", letterSpacing: "-0.015em", overflowWrap: "anywhere" }}>{vm.wsShown}</b>
        </div>
        <div style={{ background: "var(--white)", border: "1px solid #CFDAF3", borderRadius: 12, overflow: "hidden" }}>
          <img src={vm.cov} alt="" style={{ display: "block", width: "100%", height: 250, objectFit: "cover" }} />
          <div style={{ padding: "18px 22px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 18, lineHeight: "26px" }}>
              <b style={{ fontWeight: 600 }}>{vm.first}</b>
              <span>{vm.sym}60,000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", margin: "4px 0 16px" }}>
              <span className="muted">0 of 6 tasks</span>
              <span className="pill" style={{ background: "var(--status-todo-bg)", color: "var(--status-todo-text)" }}>Not Started</span>
            </div>
            <span className="track">
              <span style={{ display: "block", width: "0%", height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
            </span>
          </div>
        </div>
        <p className="body-muted">A sample first project. It follows the choices you make.</p>
      </aside>
    </div>
    </>
  );
}

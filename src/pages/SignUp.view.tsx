import { Go, Logo } from '../components/ui';
import { cover } from '../components/covers';
import type { SignUpVM } from './SignUp';

/** Markup for design screen 01-Sign-up. Logic lives in SignUp.tsx. */
export function SignUpView({ vm }: { vm: SignUpVM }) {
  return (
    <>
      <div className="sh" style={{ minHeight: "100vh", boxSizing: "border-box", background: "var(--white)", color: "var(--ink-navy)", fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: "22px", display: "flex", padding: 0 }}>
      <main id="main" tabIndex={-1} className="pd" style={{ flex: "0 1 600px", minWidth: 0, boxSizing: "border-box", padding: "40px 96px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink-navy)", whiteSpace: "nowrap" }}>
          <Logo size={32} />
          <span style={{ font: "800 18px/1 Manrope, sans-serif", letterSpacing: "-0.02em" }}>
            {"FreelanceFlow "}
            <span style={{ fontWeight: 500 }}>AI</span>
          </span>
        </div>
        <form onSubmit={vm.enter} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ marginBottom: 6 }}>
            <h1 className="hero-title">Create your workspace</h1>
            <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>Projects, clients, tasks and invoices in one place.</p>
          </div>
          <Go className="b" to="/" act={vm.google} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, height: 48, boxSizing: "border-box", border: "1px solid var(--border-control)", borderRadius: 8, background: "var(--white)", color: "var(--ink-navy)", font: "600 15px Inter, sans-serif" }}>
            <img src={cover('google')} alt="" style={{ width: 20, height: 20 }} />
            Continue with Google
          </Go>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "var(--slate)", fontSize: 14 }}>
            <span style={{ flex: 1, height: 1, background: "#D3DAE6" }} />
            or use your email
            <span style={{ flex: 1, height: 1, background: "#D3DAE6" }} />
          </div>
          <label className="field">
            Full name
            <input className="input" type="text" name="name" autoComplete="name" value={vm.v.name} onChange={vm.on.name} />
          </label>
          {!!vm.noName && <span className="er error-text">Add your name.</span>}
          <label className="field">
            Email
            <input className="input" type="email" name="email" autoComplete="email" value={vm.v.email} onChange={vm.on.email} />
          </label>
          {!!vm.badEmail && <span className="er error-text">{vm.badEmail}</span>}
          <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ position: "relative" }}>
              <label className="field">
                Password
                <input className="input" type={vm.pt} name="pw" autoComplete="new-password" value={vm.v.pw} onChange={vm.on.pw} style={{ paddingRight: 70 }} />
              </label>
              <button className="q" type="button" onClick={vm.flipP} style={{ position: "absolute", right: 4, bottom: 0, height: 44, border: 0, background: "none", padding: "0 10px", font: "500 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>{vm.pl}</button>
            </div>
            <span className={vm.pk} style={{ color: vm.pc }}>{vm.pm}</span>
          </div>
          <button className="b btn-primary" type="submit" disabled={vm.busy} style={{ width: "100%", height: 48, fontSize: 15 }}>Create account</button>
          <p style={{ margin: 0, fontSize: 13, lineHeight: "21px", color: "var(--slate)", textWrap: "pretty" }}>This is a prototype. Your account and work stay in this browser, so please use sample details, not a password you use elsewhere.</p>
        </form>
        <p style={{ margin: 0, color: "var(--slate)" }}>
          {"Already have an account? "}
          <Go to="/login" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 500 }}>Log in</Go>
        </p>
      </main>
      <aside className="hp" style={{ flex: 1, minWidth: 320, minHeight: 460, position: "relative", overflow: "hidden", background: "var(--cobalt-mist)" }}>
        <p style={{ position: "absolute", left: 64, top: 64, margin: 0, maxWidth: 420, font: "700 28px/36px Manrope, sans-serif", letterSpacing: "-0.02em", textWrap: "balance" }}>Spend more time doing the work that matters.</p>
        <div aria-hidden="true" style={{ position: "absolute", left: 64, top: 188, width: 860, display: "grid", gridTemplateColumns: "repeat(2, 418px)", gap: 24 }}>
          <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <div style={{ background: "var(--white)", border: "1px solid #CFDAF3", borderRadius: 12, overflow: "hidden" }}>
              <img src={cover('iyer')} alt="" style={{ display: "block", flex: "none", width: "100%", height: 186, objectFit: "cover", borderRadius: 0, objectPosition: "50% 38%" }} />
              <div style={{ padding: "14px 18px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, lineHeight: "24px" }}>
                  <b style={{ fontWeight: 600 }}>Portfolio website redesign</b>
                  <span>₹1,20,000</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "2px 0 14px" }}>
                  <span className="muted">Iyer Architects</span>
                  <span className="pill" style={{ background: "var(--status-progress-bg)", color: "var(--status-progress-text)" }}>In Progress</span>
                </div>
                <span className="track">
                  <span style={{ display: "block", width: "60%", height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
                </span>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
                  <span>6 of 10 tasks</span>
                  <span className="muted">Due 12 Jan</span>
                </div>
              </div>
            </div>
            <div style={{ background: "var(--white)", border: "1px solid #CFDAF3", borderRadius: 12, overflow: "hidden" }}>
              <img src={cover('fieldnote')} alt="" style={{ display: "block", flex: "none", width: "100%", height: 186, objectFit: "cover", borderRadius: 0, objectPosition: "50% 38%" }} />
              <div style={{ padding: "14px 18px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, lineHeight: "24px" }}>
                  <b style={{ fontWeight: 600 }}>Blog illustrations</b>
                  <span>₹36,000</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "2px 0 14px" }}>
                  <span className="muted">Fieldnote Press</span>
                  <span className="pill" style={{ background: "var(--status-todo-bg)", color: "var(--status-todo-text)" }}>Not Started</span>
                </div>
                <span className="track">
                  <span style={{ display: "block", width: "0%", height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
                </span>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
                  <span>0 of 6 tasks</span>
                  <span className="muted">Due 30 Jan</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <div style={{ background: "var(--white)", border: "1px solid #CFDAF3", borderRadius: 12, overflow: "hidden" }}>
              <img src={cover('crumb')} alt="" style={{ display: "block", flex: "none", width: "100%", height: 186, objectFit: "cover", borderRadius: 0, objectPosition: "50% 38%" }} />
              <div style={{ padding: "14px 18px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, lineHeight: "24px" }}>
                  <b style={{ fontWeight: 600 }}>Bakery website build</b>
                  <span>₹85,000</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "2px 0 14px" }}>
                  <span className="muted">Crumb & Co</span>
                  <span className="pill" style={{ background: "var(--status-progress-bg)", color: "var(--status-progress-text)" }}>In Progress</span>
                </div>
                <span className="track">
                  <span style={{ display: "block", width: "85%", height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
                </span>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
                  <span>17 of 20 tasks</span>
                  <span className="muted">Due 9 Jan</span>
                </div>
              </div>
            </div>
            <div style={{ background: "var(--white)", border: "1px solid #CFDAF3", borderRadius: 12, overflow: "hidden" }}>
              <img src={cover('jazz')} alt="" style={{ display: "block", flex: "none", width: "100%", height: 186, objectFit: "cover", borderRadius: 0, objectPosition: "50% 38%" }} />
              <div style={{ padding: "14px 18px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 16, lineHeight: "24px" }}>
                  <b style={{ fontWeight: 600 }}>Event poster series</b>
                  <span>₹24,000</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "2px 0 14px" }}>
                  <span className="muted">Kochi Jazz Weekend</span>
                  <span className="pill" style={{ background: "var(--status-review-bg)", color: "var(--status-review-text)" }}>On Hold</span>
                </div>
                <span className="track">
                  <span style={{ display: "block", width: "38%", height: 4, borderRadius: 99, background: "var(--flow-cobalt)" }} />
                </span>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
                  <span>3 of 8 tasks</span>
                  <span className="muted">Due 20 Feb</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
    </>
  );
}

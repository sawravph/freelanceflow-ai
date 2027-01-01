import { Go, Logo } from '../components/ui';
import { cover } from '../components/covers';
import type { LoginVM } from './Login';

/** Markup for design screen 02-Login. Logic lives in Login.tsx. */
export function LoginView({ vm }: { vm: LoginVM }) {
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
            <h1 className="hero-title">Welcome back</h1>
            <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>Log in to pick up where you stopped.</p>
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
          {!!vm.wrong && <div style={{ background: "var(--error-bg)", border: "1px solid var(--error-border)", borderRadius: 8, padding: "12px 14px" }}>
              <b style={{ display: "block", fontWeight: 600 }}>{vm.wt}</b>
              {vm.wd}
            </div>}
          <label className="field">
            Email
            <input className="input" type="email" name="email" autoComplete="username" value={vm.v.email} onChange={vm.on.email} />
          </label>
          <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ position: "relative" }}>
              <label className="field">
                Password
                <input className="input" type={vm.pt} name="pw" autoComplete="current-password" value={vm.v.pw} onChange={vm.on.pw} style={{ paddingRight: 70 }} />
              </label>
              <button className="q" type="button" onClick={vm.flipP} style={{ position: "absolute", right: 4, bottom: 0, height: 44, border: 0, background: "none", padding: "0 10px", font: "500 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>{vm.pl}</button>
            </div>
            {!!vm.wrong && <span className="er vh">{vm.wt}{". "}{vm.wd}</span>}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0 12px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44 }}>
              <input type="checkbox" checked={vm.v.keep} onChange={vm.on.keep} style={{ width: 18, height: 18, accentColor: "var(--flow-cobalt)", margin: 0 }} />
              Keep me logged in
            </label>
            <Go to="/reset-password" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 500 }}>Forgot password?</Go>
          </div>
          <button className="b btn-primary" type="submit" disabled={vm.busy} style={{ width: "100%", height: 48, fontSize: 15 }}>Log in</button>
        </form>
        <p style={{ margin: 0, color: "var(--slate)" }}>
          {"New here? "}
          <Go to="/signup" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 500 }}>Create an account</Go>
        </p>
      </main>
      <aside className="hp" aria-hidden="true" style={{ flex: 1, minWidth: 320, position: "relative", overflow: "hidden", background: "#F67DB2" }}>
        <img src={cover('studioL')} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "44% 50%" }} />
      </aside>
    </div>
    </>
  );
}

import { Go, Icon, Logo } from '../components/ui';
import { cover } from '../components/covers';
import type { ResetPasswordVM } from './ResetPassword';

/** Markup for design screen 21-Reset-password. Logic lives in ResetPassword.tsx. */
export function ResetPasswordView({ vm }: { vm: ResetPasswordVM }) {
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
        {!!vm.s1 && <form onSubmit={vm.n1} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ marginBottom: 6 }}>
              <h1 className="hero-title">Reset your password</h1>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>Enter your email and we will send you a 6-digit code.</p>
            </div>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="field">
                Email
                <input className="input" type="email" name="email" autoComplete="email" value={vm.v.email} onChange={vm.on.email} />
              </label>
              {!!vm.e1 && <span className="er error-text">Enter a full email address.</span>}
            </div>
            <button className="b btn-primary" type="button" onClick={vm.n1} style={{ width: "100%", height: 48, fontSize: 15 }}>Send code</button>
            <button type="submit" style={{ display: "none" }}>Save</button>
          </form>}
        {!!vm.s2 && <form onSubmit={vm.n2} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ marginBottom: 6 }}>
              <h1 className="hero-title">Check your email</h1>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>{"If "}{vm.v.email}{" has an account, a code is on its way. It works for 15 minutes."}</p>
            </div>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="field">
                6-digit code
                <input className="input" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={vm.v.code} onChange={vm.on.code} style={{ height: 56, fontSize: 24, letterSpacing: ".3em", fontVariantNumeric: "tabular-nums" }} />
              </label>
              {!!vm.e2 && <span className="er error-text">{vm.e2T}</span>}
            </div>
            <p className="note-box" data-say="1" style={{ margin: 0 }}>{vm.codeNote}</p>
            <button className="b btn-primary" type="button" onClick={vm.n2} style={{ width: "100%", height: 48, fontSize: 15 }}>Continue</button>
            <button className="b btn-quiet" type="button" onClick={vm.resend}>{vm.rs}</button>
            <button type="submit" style={{ display: "none" }}>Save</button>
          </form>}
        {!!vm.s3 && <form onSubmit={vm.n3} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ marginBottom: 6 }}>
              <h1 className="hero-title">Choose a new password</h1>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>You will use it the next time you log in.</p>
            </div>
            <div className="fd" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ position: "relative" }}>
                <label className="field">
                  New password
                  <input className="input" type={vm.pt} name="pw" autoComplete="new-password" value={vm.v.pw} onChange={vm.on.pw} style={{ paddingRight: 70 }} />
                </label>
                <button className="q" type="button" onClick={vm.flipP} style={{ position: "absolute", right: 4, bottom: 0, height: 44, border: 0, background: "none", padding: "0 10px", font: "500 14px Inter, sans-serif", color: "var(--flow-cobalt)", cursor: "pointer" }}>{vm.pl}</button>
              </div>
              <span className={vm.pk} style={{ color: vm.pc }}>{vm.pm}</span>
            </div>
            <button className="b btn-primary" type="button" onClick={vm.n3} style={{ width: "100%", height: 48, fontSize: 15 }}>Save password</button>
            <button type="submit" style={{ display: "none" }}>Save</button>
          </form>}
        {!!vm.s4 && <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--status-done-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="check" size={24} color="var(--status-done-text)" weight={2.5} /></span>
            <div>
              <h1 className="hero-title">Password changed</h1>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", marginTop: 6 }}>Use the new password the next time you log in.</p>
            </div>
            <Go className="b btn-primary" to="/" style={{ width: "100%", height: 48, fontSize: 15 }}>Open my workspace</Go>
          </div>}
        <p style={{ margin: 0, color: "var(--slate)" }}>
          {"Remembered it? "}
          <Go to="/login" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 500 }}>Back to log in</Go>
        </p>
      </main>
      <aside className="hp" aria-hidden="true" style={{ flex: 1, minWidth: 320, position: "relative", overflow: "hidden", background: "#F67DB2" }}>
        <img src={cover('fieldnoteL')} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "52% 50%" }} />
      </aside>
    </div>
    </>
  );
}

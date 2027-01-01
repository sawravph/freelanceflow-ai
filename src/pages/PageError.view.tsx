import { Go } from '../components/ui';
import { cover } from '../components/covers';
import type { PageErrorVM } from './PageError';

/** Markup for design screen 28-Page-error. Logic lives in PageError.tsx. */
export function PageErrorView({ vm }: { vm: PageErrorVM }) {
  return (
    <>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px 24px" }}>
      <img src={cover('pilot')} alt="" style={{ display: "block", flex: "none", width: 360, height: 212, objectFit: "cover", borderRadius: 12, maxWidth: "100%" }} />
      <h1 style={{ margin: "26px 0 6px", font: "700 28px/36px Manrope, sans-serif", letterSpacing: "-0.02em" }}>This page did not load</h1>
      <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--slate)", textWrap: "pretty", maxWidth: "46ch", marginBottom: 20 }}>Your work is saved on this device. Try again, or go back to Home.</p>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        <Go className="b btn-primary" to="/" act={vm.retry}>Try again</Go>
        <Go className="b btn-secondary" to="/" act={vm.home}>Go to Home</Go>
      </div>
    </div>
    </>
  );
}

import type { LoadingVM } from './Loading';

/** Markup for design screen 25-Loading. Logic lives in Loading.tsx. */
export function LoadingView({ vm }: { vm: LoadingVM }) {
  return (
    <>
      <div className="sk stack" role="status" aria-label="Loading your workspace">
      <h1 className="vh">Loading your workspace</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "space-between", alignItems: "flex-end", padding: "6px 0 4px" }}>
        <span style={{ flex: "0 1 400px", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 10, minWidth: 0 }}>
          <span style={{ display: "block", width: 280, maxWidth: "100%", height: 28, borderRadius: 6, background: "var(--track)" }} />
          <span style={{ display: "block", width: 400, height: 16, borderRadius: 6, background: "#EAEEF5", maxWidth: "100%" }} />
        </span>
        <span style={{ display: "flex", gap: 8 }}>
          <span style={{ display: "block", width: 130, maxWidth: "100%", height: 44, background: "var(--track)", borderRadius: 8 }} />
          <span style={{ display: "block", width: 120, maxWidth: "100%", height: 44, borderRadius: 8, background: "var(--ice)" }} />
        </span>
      </div>
      <section className="card-clip">
        <div style={{ padding: "20px 24px 16px" }}>
          <span style={{ display: "block", width: 90, maxWidth: "100%", height: 16, borderRadius: 6, background: "var(--track)" }} />
        </div>
        <div className="hp" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", borderTop: "1px solid var(--divider)" }}>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
          <div style={{ padding: 16, minHeight: 92, boxSizing: "border-box", display: "grid", gap: 10, alignContent: "start", borderLeft: "1px solid var(--divider)" }}>
            <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
            <span style={{ display: "block", width: "80%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            <span style={{ display: "block", width: "66%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
          </div>
        </div>
      </section>
      <div className="g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.55fr) minmax(0, 1fr)", gap: 20, alignItems: "start" }}>
        <section className="card-clip">
          <div style={{ padding: "20px 24px 16px" }}>
            <span style={{ display: "block", width: 60, maxWidth: "100%", height: 16, borderRadius: 6, background: "var(--track)" }} />
          </div>
          <div className="item">
            <span style={{ display: "block", width: 20, maxWidth: "100%", height: 20, borderRadius: 6, background: "var(--track)", flex: "none" }} />
            <span style={{ flex: 1, display: "grid", gap: 8 }}>
              <span style={{ display: "block", width: "58%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
              <span style={{ display: "block", width: "38%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            </span>
            <span style={{ display: "block", width: 56, maxWidth: "100%", height: 20, background: "var(--track)", borderRadius: 99 }} />
          </div>
          <div className="item">
            <span style={{ display: "block", width: 20, maxWidth: "100%", height: 20, borderRadius: 6, background: "var(--track)", flex: "none" }} />
            <span style={{ flex: 1, display: "grid", gap: 8 }}>
              <span style={{ display: "block", width: "51%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
              <span style={{ display: "block", width: "34%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            </span>
            <span style={{ display: "block", width: 56, maxWidth: "100%", height: 20, background: "var(--track)", borderRadius: 99 }} />
          </div>
          <div className="item">
            <span style={{ display: "block", width: 20, maxWidth: "100%", height: 20, borderRadius: 6, background: "var(--track)", flex: "none" }} />
            <span style={{ flex: 1, display: "grid", gap: 8 }}>
              <span style={{ display: "block", width: "44%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
              <span style={{ display: "block", width: "30%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            </span>
            <span style={{ display: "block", width: 56, maxWidth: "100%", height: 20, background: "var(--track)", borderRadius: 99 }} />
          </div>
        </section>
        <section className="card-clip">
          <div style={{ padding: "20px 24px 16px" }}>
            <span style={{ display: "block", width: 120, maxWidth: "100%", height: 16, borderRadius: 6, background: "var(--track)" }} />
          </div>
          <div className="item">
            <span style={{ display: "block", width: 48, maxWidth: "100%", height: 48, background: "var(--track)", borderRadius: 8, flex: "none" }} />
            <span style={{ flex: 1, display: "grid", gap: 8 }}>
              <span style={{ display: "block", width: "58%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
              <span style={{ display: "block", width: "38%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            </span>
            <span style={{ display: "block", width: 56, maxWidth: "100%", height: 20, background: "var(--track)", borderRadius: 99 }} />
          </div>
          <div className="item">
            <span style={{ display: "block", width: 48, maxWidth: "100%", height: 48, background: "var(--track)", borderRadius: 8, flex: "none" }} />
            <span style={{ flex: 1, display: "grid", gap: 8 }}>
              <span style={{ display: "block", width: "51%", maxWidth: "100%", height: 14, borderRadius: 6, background: "var(--track)" }} />
              <span style={{ display: "block", width: "34%", maxWidth: "100%", height: 12, borderRadius: 6, background: "#EDF0F6" }} />
            </span>
            <span style={{ display: "block", width: 56, maxWidth: "100%", height: 20, background: "var(--track)", borderRadius: 99 }} />
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

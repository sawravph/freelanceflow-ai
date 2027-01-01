import { Fragment } from 'react';
import { Go, Icon } from '../components/ui';
import type { CalendarVM } from './Calendar';

/** Markup for design screen 12-Calendar. Logic lives in Calendar.tsx. */
export function CalendarView({ vm }: { vm: CalendarVM }) {
  return (
    <>
      <header className="page-header">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div>
            <div className="title-row"><h1 className="page-title">{vm.ttl}</h1></div>
            <p className="page-sub">{vm.sub}</p>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="b" type="button" aria-label={vm.pl} onClick={vm.prev} style={{ width: 44, height: 44, border: "1px solid var(--border-button)", borderRadius: 8, background: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="chevron" size={18} color="var(--ink-navy)" weight={2} style={{ transform: "rotate(90deg)" }} />
        </button>
        <button className="b btn-secondary" type="button" onClick={vm.now}>Today</button>
        <button className="b" type="button" aria-label={vm.nl} onClick={vm.next} style={{ width: 44, height: 44, border: "1px solid var(--border-button)", borderRadius: 8, background: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="chevron" size={18} color="var(--ink-navy)" weight={2} style={{ transform: "rotate(-90deg)" }} />
        </button>
        <Go className="b btn-primary" to="/tasks" act={vm.newT} style={{ marginLeft: 8 }}>New task</Go>
      </div>
    </header>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, color: "var(--slate)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 4, background: "#E4EAF4", boxShadow: "inset 0 0 0 1px rgb(23 35 63 / .12)" }} />
          Task
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 4, background: "var(--ink-navy)", boxShadow: "inset 0 0 0 1px rgb(23 35 63 / .12)" }} />
          Milestone
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 4, background: "#D6E2FF", boxShadow: "inset 0 0 0 1px rgb(23 35 63 / .12)" }} />
          Event
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 4, background: "#FFE9BD", boxShadow: "inset 0 0 0 1px rgb(23 35 63 / .12)" }} />
          Payment
        </span>
      </div>
      <div className="toggle" role="group" aria-label="View">
        <button className="b sg" type="button" aria-pressed={vm.sg.month.sel} onClick={vm.sg.month.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.month.bg }}>Month</button>
        <button className="b sg" type="button" aria-pressed={vm.sg.week.sel} onClick={vm.sg.week.go} style={{ height: 38, padding: "0 14px", border: 0, borderRadius: 6, font: "500 14px Inter, sans-serif", color: "var(--ink-navy)", background: vm.sg.week.bg }}>Week</button>
      </div>
    </div>
      <div className="cg">
      {!!vm.month && <section className="card-clip">
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 940 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}>
                {vm.heads.map(h => <div key={h} style={{ padding: 10, fontSize: 13, color: "var(--slate)", fontWeight: 500 }}>{h}</div>)}
              </div>
              {vm.weeks.map((w, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gridTemplateRows: w.gr, rowGap: 5, minHeight: w.mh, boxSizing: "border-box", borderTop: "1px solid var(--divider)" }}>
                  {w.D.map((d, ii) => <Fragment key={ii}>
                    <div aria-hidden="true" style={{ gridColumn: d.i, gridRow: d.sp, borderLeft: d.bl, background: d.bg }} />
                    <div style={{ gridColumn: d.i, gridRow: 1, padding: "8px 10px 0", fontSize: 14, fontVariantNumeric: "tabular-nums", color: d.fg }}>
                      {!!d.now && <b style={{ display: "inline-block", minWidth: 26, height: 26, lineHeight: "26px", boxSizing: "border-box", padding: "0 4px", textAlign: "center", margin: "-2px 0 0 -5px", borderRadius: 99, background: "var(--flow-cobalt)", color: "var(--white)", fontWeight: 600 }}>{d.n}</b>}
                      {!!d.nor && <>{d.n}</>}
                    </div>
                  </Fragment>)}
                  {w.E.map((e, ii) => <Go key={ii} className="b" to={e.h} title={e.t} style={{ gridColumn: e.c, gridRow: e.r, margin: "0 6px", height: 30, display: "flex", alignItems: "center", gap: 6, padding: "0 9px", borderRadius: 6, background: e.bg, color: e.fg, fontSize: 13, fontWeight: e.w, minWidth: 0 }}>
                      {!!e.fl && <Icon name="flag" size={14} color="var(--white)" weight={2} />}
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.t}</span>
                    </Go>)}
                </div>)}
            </div>
          </div>
        </section>}
      {!!vm.week && <section className="card-clip">
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 980 }}>
              <div style={{ display: "grid", gridTemplateColumns: "64px repeat(7, minmax(0, 1fr))" }}>
                <div />
                {vm.wdays.map((d, i) => <div key={i} style={{ padding: "12px 10px", fontWeight: 600, color: d.fg }}>{d.n}</div>)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "64px repeat(7, minmax(0, 1fr))", borderTop: "1px solid var(--divider)", minHeight: 48 }}>
                <div style={{ padding: "12px 10px 0 0", textAlign: "right", fontSize: 13, color: "var(--slate)" }}>Due</div>
                {vm.wdays.map((d, i) => <div key={i} style={{ borderLeft: "1px solid var(--divider)", padding: "8px 0", display: "flex", flexDirection: "column", gap: 5, minWidth: 0 }}>
                    {d.due.map((e, ii) => <Go key={ii} className="b" to={e.h} title={e.t} style={{ margin: "0 6px", height: 30, display: "flex", alignItems: "center", gap: 6, padding: "0 9px", borderRadius: 6, background: e.bg, color: e.fg, fontSize: 13, fontWeight: e.w, minWidth: 0 }}>
                        {!!e.fl && <Icon name="flag" size={14} color="var(--white)" weight={2} />}
                        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.t}</span>
                      </Go>)}
                  </div>)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "64px repeat(7, minmax(0, 1fr))", height: vm.hrs.length * 62, borderTop: "1px solid var(--divider)", background: "repeating-linear-gradient(to bottom, transparent 0 61px, #EDF0F5 61px 62px)" }}>
                <div style={{ position: "relative", fontSize: 13, color: "var(--slate)" }}>
                  {vm.hrs.map((h, i) => <span key={h} style={{ position: "absolute", right: 10, top: 6 + i * 62, fontVariantNumeric: "tabular-nums" }}>{h}</span>)}
                </div>
                {vm.wdays.map((d, i) => <div key={i} style={{ position: "relative", borderLeft: "1px solid var(--divider)" }}>
                    {d.b.map((b, ii) => <Go key={ii} className="b" to={b.h} style={{ position: "absolute", left: 5, right: 5, top: b.y, height: b.z, boxSizing: "border-box", padding: "7px 10px", borderRadius: 8, background: b.bg, color: b.fg, fontSize: 14, lineHeight: "19px", fontWeight: 600, overflow: "hidden" }}>
                        {b.t}
                        <span style={{ display: "block", fontSize: 13, fontWeight: 400 }}>{b.tm}</span>
                      </Go>)}
                  </div>)}
              </div>
            </div>
          </div>
        </section>}
    </div>
      <div className="ag">
      <section className="card-clip">
        {vm.agenda.map((a, i) => <div key={i} style={{ display: "flex", gap: 14, padding: "14px 16px", borderBottom: "1px solid var(--divider)" }}>
            <div style={{ width: 62, flex: "none", paddingTop: 4, fontWeight: 600, color: a.fg }}>{a.n}</div>
            <div style={{ flex: 1, minWidth: 0, display: "grid", gap: 6 }}>
              {a.E.map((e, ii) => <Go key={ii} className="b" to={e.h} title={e.t} style={{ height: 40, display: "flex", alignItems: "center", gap: 6, padding: "0 9px", borderRadius: 6, background: e.bg, color: e.fg, fontSize: 13, fontWeight: e.w, minWidth: 0 }}>
                  {!!e.fl && <Icon name="flag" size={14} color="var(--white)" weight={2} />}
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.t}</span>
                </Go>)}
            </div>
          </div>)}
        {!!vm.noA && <div style={{ padding: "32px 20px", textAlign: "center", color: "var(--slate)" }}>Nothing due</div>}
      </section>
    </div>
    </>
  );
}

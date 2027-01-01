/**
 * Keyboard and screen reader behaviour, carried over from the designed screens:
 * errors are tied to their fields, changes are announced, and focus never gets lost
 * when a button or panel disappears.
 */
const $$ = (q: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(q)];
const visible = (e: Element | null): e is HTMLElement => !!e && e.isConnected && e.getClientRects().length > 0;
const nameOf = (e: HTMLElement) => (e.getAttribute('aria-label') || e.innerText || e.textContent || '').trim();
const CONTROL = 'a[href],button:not([disabled]),input:not([disabled]):not([type=file]),select,textarea,summary';

let wanted: string | null = null;
/** After the next click is handled, focus the button with this label. */
export const focusNext = (label: string) => { wanted = label; };

export function announce(text: string) {
  const box = document.querySelector('.lv'); if (!box) return;
  box.textContent = ''; setTimeout(() => { box.textContent = text; }, 80);
}
export function startAssist(root: HTMLElement): () => void {
  let said: string[] | null = null, opener: { label: string | null; text: string } | null = null, timer = 0;
  const sync = () => {
    $$('.fd', root).forEach((f, i) => {
      const c = f.querySelector('input,select,textarea'); if (!c) return;
      const help = $$('.er,.hn', f); help.forEach((x, k) => { x.id = `help-${i}-${k}`; });
      if (help.length) c.setAttribute('aria-describedby', help.map(x => x.id).join(' ')); else c.removeAttribute('aria-describedby');
      if (f.querySelector('.er')) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
    });
    $$('[data-sx]', root).forEach(e => {
      if (visible(e) && e.scrollWidth > e.clientWidth + 1) { e.tabIndex = 0; e.setAttribute('role', 'region'); e.setAttribute('aria-label', `${e.dataset.sx}, scroll sideways for more`); }
      else ['tabindex', 'role', 'aria-label'].forEach(a => e.removeAttribute(a));
    });
    const now = $$('[data-say]', root).filter(visible).map(e => [e.textContent!.trim(), e.dataset.say] as const);
    const fresh = now.filter(x => x[0] && (said ? !said.includes(x[0]) : x[1] === 'now')).map(x => x[0]);
    said = now.map(x => x[0]); if (fresh.length) announce(fresh.join('. '));
  };
  const nearest = (r: DOMRect, inside: Element) => $$(CONTROL, inside).filter(visible).map(e => { const q = e.getBoundingClientRect(); return [Math.abs(q.top - r.top) + Math.abs(q.left - r.left) / 9, e] as const; }).sort((a, b) => a[0] - b[0])[0]?.[1];
  const settle = (t: HTMLElement, was: { label: string | null; text: string; forms: HTMLElement[]; pops: HTMLElement[]; rect: DOMRect; up: Element[] }) => {
    sync(); const active = document.activeElement, lost = !active || active === document.body || !visible(active);
    const opened = (q: string, old: HTMLElement[]) => $$(q).find(e => visible(e) && !old.includes(e));
    if (wanted) { const e = $$('button').find(b => visible(b) && b.getAttribute('aria-label') === wanted); wanted = null; if (e) return e.focus(); }
    const pop = opened('[role=alertdialog],[data-pop]', was.pops), form = opened('main form', was.forms);
    if (pop) { opener = was; return pop.querySelector<HTMLElement>(CONTROL)?.focus(); }
    if (form) { opener = was; return form.querySelector<HTMLElement>('input,select,textarea')?.focus(); }
    if (/^(Save|Add|Create|Open in|Send|Continue|Change password|Log in)/.test(was.text) && document.querySelector('.er')) { const bad = $$('[aria-invalid=true]').find(visible); if (bad) return bad.focus(); }
    if (was.label && (!visible(t) || nameOf(t) !== was.label || (t as HTMLButtonElement).disabled)) {
      const stem = (s: string) => s.replace(/ \S+$/, ''), all = $$('button[aria-label]').filter(visible) as HTMLButtonElement[];
      const same = all.find(x => x.ariaLabel === was.label && !x.disabled) ?? all.find(x => !x.disabled && stem(x.ariaLabel ?? '') === stem(was.label!)); if (same) return same.focus();
    }
    if (lost) {
      const back = opener && $$('main button,main a').find(e => visible(e) && nameOf(e) === (opener!.label || opener!.text)); opener = null; if (back) return back.focus();
      const up = was.up.find(e => visible(e) && nearest(was.rect, e)); if (up) return nearest(was.rect, up)?.focus();
      const h = document.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus(); } return;
    }
    if (visible(t) && t.tagName === 'BUTTON' && !was.label && !t.hasAttribute('aria-pressed') && !t.hasAttribute('aria-expanded') && was.text && nameOf(t) !== was.text) announce(nameOf(t));
  };
  const click = (e: MouseEvent) => {
    const target = e.target as HTMLElement, menu = document.querySelector<HTMLDetailsElement>('details.mo[open]'); if (menu && !menu.contains(target)) menu.open = false;
    const t = target.closest<HTMLElement>('button,a,summary'); if (!t || target.closest('.skip') || t.tagName === 'A') return;
    const up: Element[] = []; for (let p = t.parentElement; p && p !== document.body; p = p.parentElement) up.push(p);
    const help = t.closest<HTMLDetailsElement>('details.hd'); if (help && t.tagName === 'BUTTON') setTimeout(() => { help.open = false; help.querySelector('summary')?.focus(); }, 60);
    const was = { label: t.getAttribute('aria-label'), text: (t.innerText || t.textContent || '').trim(), forms: $$('main form').filter(visible), pops: $$('[role=alertdialog],[data-pop]').filter(visible), rect: t.getBoundingClientRect(), up };
    setTimeout(() => settle(t, was), 110);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    const o = document.querySelector<HTMLDetailsElement>('details.mo[open],details.hd[open]'), m = document.querySelector<HTMLElement>('[data-esc="1"]'), d = $$('[role=alertdialog]').find(visible); if (!o && !m && !d) return;
    e.preventDefault(); if (o) { o.open = false; o.querySelector('summary')?.focus(); } else if (m) { m.click(); setTimeout(() => m.focus(), 20); } else d?.querySelector('button')?.click();
  };
  const later = () => { clearTimeout(timer); timer = window.setTimeout(sync, 60); };
  const seen = new MutationObserver(later), sized = new ResizeObserver(later);
  seen.observe(root, { childList: true, subtree: true, characterData: true }); sized.observe(root);
  root.addEventListener('click', click, true); root.addEventListener('keydown', key); later();
  return () => { clearTimeout(timer); seen.disconnect(); sized.disconnect(); root.removeEventListener('click', click, true); root.removeEventListener('keydown', key); };
}

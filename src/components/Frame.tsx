import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Navigate, Outlet, ScrollRestoration, useLocation, useSearchParams } from 'react-router-dom';
import { useApp } from '../store/app';
import { bill } from '../domain/rules';
import { dayPlan } from '../domain/planning';
import { firstName } from '../domain/format';
import { startAssist } from './assist';
import { DemoPanel } from './DemoPanel';
import { LoadingView } from '../pages/Loading.view';
import { Go, Icon, Logo } from './ui';
import type { IconName } from './icons';

const TITLES: [RegExp, string][] = [[/^\/$/, 'Home'], [/^\/signup/, 'Sign up'], [/^\/login/, 'Log in'], [/^\/onboarding/, 'Set up your workspace'], [/^\/reset/, 'Reset your password'], [/^\/projects\/new/, 'New project'], [/^\/projects\/.+\/edit/, 'Edit project'], [/^\/projects\/./, 'Project'], [/^\/projects/, 'Projects'], [/^\/tasks\/./, 'Task'], [/^\/tasks/, 'My Tasks'], [/^\/clients\/./, 'Client'], [/^\/clients/, 'Clients'], [/^\/calendar/, 'Calendar'], [/^\/copilot\/plan/, 'Plan from a brief'], [/^\/copilot\/today/, 'Plan for today'], [/^\/copilot/, 'AI Copilot'], [/^\/finance\/new/, 'New invoice'], [/^\/finance\/.+\/edit/, 'Edit invoice'], [/^\/finance\/.+\/share/, 'Share invoice'], [/^\/finance\/./, 'Invoice'], [/^\/finance/, 'Finance'], [/^\/analytics/, 'Analytics'], [/^\/settings/, 'Settings'], [/^\/i\//, 'Invoice']];

const watchLine = (f: () => void) => { addEventListener('online', f); addEventListener('offline', f); return () => { removeEventListener('online', f); removeEventListener('offline', f); }; };
export function useOffline() { const real = useSyncExternalStore(watchLine, () => !navigator.onLine), demo = useApp(s => s.demo.offline); return real || demo; }

/** Wraps every page: titles, focus after moving between pages, announcements and the demo panel. */
export function Frame() {
  const { pathname } = useLocation(), [params] = useSearchParams(), root = useRef<HTMLDivElement>(null), first = useRef(true);
  useEffect(() => startAssist(root.current!), []);
  useEffect(() => {
    document.title = `${TITLES.find(t => t[0].test(pathname))?.[1] ?? 'Page'} · FreelanceFlow AI`;
    if (first.current) { first.current = false; return; }
    useApp.getState().pageChanged();
    const main = document.querySelector('main'); if (main && !main.contains(document.activeElement)) { main.tabIndex = -1; main.focus({ preventScroll: true }); }
  }, [pathname]);
  const showDemo = params.has('demo') || sessionStorage.getItem('freelanceflow.demo') === '1';
  return (
    <div className="rt frame" ref={root}>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.querySelector<HTMLElement>('main')?.focus(); }}>Skip to content</a>
      <Outlet />
      <div className="vh lv" role="status" />
      {showDemo && <DemoPanel />}
      <ScrollRestoration />
    </div>
  );
}

interface Item { to: string; label: string; icon: IconName; phone?: boolean; ai?: boolean }
const NAV: Item[] = [
  { to: '/', label: 'Home', icon: 'home', phone: true }, { to: '/projects', label: 'Projects', icon: 'projects' }, { to: '/tasks', label: 'My Tasks', icon: 'tasks', phone: true },
  { to: '/clients', label: 'Clients', icon: 'clients' }, { to: '/calendar', label: 'Calendar', icon: 'calendar', phone: true }, { to: '/finance', label: 'Finance', icon: 'finance', phone: true },
  { to: '/analytics', label: 'Analytics', icon: 'analytics' }, { to: '/copilot', label: 'Copilot', icon: 'spark', ai: true }, { to: '/settings', label: 'Settings', icon: 'settings' },
];
/** Pages that need an account: side menu, phone bar, offline notice. */
export function Workspace() {
  const ws = useApp(s => s.ws), { pathname, search } = useLocation(), offline = useOffline(), loading = useApp(s => s.demo.loading), failed = useApp(s => s.saveFailed);
  if (!ws) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  const todo = dayPlan(ws).filter(p => p.task.status !== 'Completed').length, late = ws.invoices.filter(i => bill(i).status === 'Overdue').length;
  const here = (to: string) => to === '/' ? pathname === '/' : pathname.startsWith(to), name = firstName(ws.settings.name);
  const extra = (to: string): { n: number; color: string; say: string } | null => to === '/tasks' && todo ? { n: todo, color: 'var(--flow-cobalt)', say: `, ${todo} for today` } : to === '/finance' && late ? { n: late, color: 'var(--alert)', say: `, ${late} overdue` } : null;
  return (
    <div className="sh sheet">
      <nav className="rl side" aria-label="Main">
        <div className="ri">
          <Go className="lg side-logo" to="/" aria-label="FreelanceFlow AI, home"><Logo size={40} /></Go>
          {NAV.map(x => { const b = extra(x.to); return (
            <Go key={x.to} to={x.to} className={`nav-link${x.phone ? '' : ' hm'}${x.ai ? ' ai' : ''}`} aria-current={here(x.to) ? 'page' : undefined} style={x.to === '/settings' ? { marginTop: 'auto' } : undefined}>
              <span className="nav-icon"><Icon name={x.icon} size={21} weight={1.5} />{b && <span className="badge" aria-hidden="true" style={{ background: b.color }}>{b.n}</span>}</span>
              {x.label}{b && <span className="vh">{b.say}</span>}
            </Go>); })}
          <Go className="av nav-link me" to="/settings"><span className="avatar" aria-hidden="true">{name[0].toUpperCase()}</span><span className="name">{name}<span className="vh">, your profile</span></span></Go>
          <details className={`mo${NAV.some(x => !x.phone && here(x.to)) ? ' here' : ''}`} key={pathname} style={{ position: 'relative' }}>
            <summary className="nav-link"><span className="nav-icon"><Icon name="more" size={21} /></span>More</summary>
            <div className="more-menu">{NAV.filter(x => !x.phone).map(x => <Go key={x.to} className={`r${x.ai ? ' ai' : ''}`} to={x.to} aria-current={here(x.to) ? 'page' : undefined}><Icon name={x.icon} size={21} weight={1.5} />{x.label}</Go>)}</div>
          </details>
        </div>
      </nav>
      <main className="mn page" id="main" tabIndex={-1}>
        {offline && <div className="offline" data-say="now"><b style={{ fontWeight: 600 }}>You are offline.</b><span>Keep working. Everything is saved on this device.</span></div>}
        {failed && <div className="warning" role="alert"><div><b style={{ display: 'block', fontWeight: 600 }}>Your last change was not saved</b>This browser’s storage is full. Remove an uploaded cover or export your data, then try again.</div></div>}
        {loading ? <LoadingView vm={{}} /> : <Outlet />}
      </main>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/app';

const KEY = 'freelanceflow.demo';
/** Shows the problem screens on demand. Open any page with ?demo in the address. */
export function DemoPanel() {
  const demo = useApp(s => s.demo), go = useNavigate(); sessionStorage.setItem(KEY, '1');
  const flip = (k: keyof typeof demo) => useApp.setState({ demo: { ...demo, [k]: !demo[k] } });
  const row = (k: keyof typeof demo, t: string) => <label>{t}<input className="sw" type="checkbox" role="switch" checked={demo[k]} onChange={() => flip(k)} /></label>;
  return (
    <aside className="demo-panel" aria-label="Demo panel">
      <b>Demo panel</b>
      {row('loading', 'Loading')}{row('offline', 'Offline')}{row('copilotError', 'Copilot error')}
      <button type="button" onClick={() => go('/broken')}>Show page error</button>
      <button type="button" onClick={() => { sessionStorage.removeItem(KEY); useApp.setState({ demo: { offline: false, copilotError: false, loading: false } }); go(location.pathname, { replace: true }); }}>Close panel</button>
    </aside>
  );
}

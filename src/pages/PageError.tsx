import { useRouteError } from 'react-router-dom';
import { PageErrorView } from './PageError.view';

export interface PageErrorVM { retry: string; home: string }
/** Shown when a page crashes or the address is wrong. Nothing saved is lost. */
export function PageError({ last = '/' }: { last?: string }) { return <PageErrorView vm={{ retry: last, home: '/' }} />; }
export function CrashedPage() {
  const error = useRouteError(); console.error(error);
  return <main id="main" tabIndex={-1} className="sheet" style={{ flexDirection: 'column' }}><PageErrorView vm={{ retry: location.pathname, home: '/' }} /></main>;
}

import type { Workspace } from '../domain/types';
/** The part of the workspace Copilot may use. Everything Copilot does starts from this, never from the full workspace. */
export type Visible = Pick<Workspace, 'clients' | 'projects' | 'tasks' | 'invoices' | 'events' | 'settings' | 'closedIdeas'>;
export function visible(w: Workspace): Visible {
  const s = w.settings;
  return {
    clients: s.seeClients ? w.clients.filter(c => !c.archived) : [], projects: s.seeWork ? w.projects.filter(p => !p.archived) : [], tasks: s.seeWork ? w.tasks : [],
    invoices: s.seeInvoices ? w.invoices : [], events: s.seeCalendar ? w.events : [], settings: s, closedIdeas: w.closedIdeas,
  };
}

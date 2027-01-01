export type ProjectStatus = 'Not Started' | 'In Progress' | 'On Hold' | 'Completed' | 'Cancelled';
export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Completed';
export type Priority = 'Low' | 'Medium' | 'High';
/** What is stored. Overdue, Part paid and Paid are worked out from dates and payments. */
export type InvoiceStage = 'Draft' | 'Shared' | 'Cancelled';
export type InvoiceStatus = InvoiceStage | 'Overdue' | 'Part paid' | 'Paid';

/** Dates are ISO days, such as 2027-01-04. */
export type Day = string;

interface Entity { id: string; sample?: boolean }

export interface Client extends Entity {
  name: string; company: string; email: string; phone: string; website: string; city: string;
  since: string; note: string; archived?: boolean;
}
export interface Milestone { name: string; date: Day; done: boolean }
export interface Project extends Entity {
  name: string; clientId: string; status: ProjectStatus; start: Day; due: Day; budget: number;
  priority: Priority; category: string; cover: string; description: string; milestones: Milestone[];
  archived?: boolean;
  /** Finished or unplanned work from before the task list, counted in progress. Sample data only. */
  earlierDone: number; notPlanned: number; earlierNames?: string[];
}
export interface Step { name: string; hours: number; done: boolean }
export interface LogEntry { date: Day; text: string }
export interface Task extends Entity {
  name: string; projectId: string; due: Day; priority: Priority; hours: number; status: TaskStatus;
  description: string; steps: Step[]; tags: string; log: LogEntry[]; completedOn?: Day; /** The status before it was completed, so unticking puts it back. */ doneFrom?: TaskStatus; stepIdeaClosed?: boolean;
}
export interface InvoiceRow { title: string; detail: string; qty: number; rate: number }
export interface Payment { amount: number; date: Day }
export interface Invoice extends Entity {
  clientId: string; projectId: string; title: string; stage: InvoiceStage; issued: Day; due: Day;
  rows: InvoiceRow[]; gst: number; note: string; payments: Payment[]; log: LogEntry[];
  /** Kept when the client is deleted, so the invoice still says who it was for. */
  billTo?: Pick<Client, 'name' | 'company' | 'email'>;
}
export interface CalendarEvent extends Entity { title: string; from: Day; to: Day; projectId: string }

export interface Settings {
  name: string; email: string; job: string; jobOther: string; city: string;
  workspace: string; currency: string; timeZone: string; weekStart: string; dayStart: string; dayEnd: string;
  seeWork: boolean; seeCalendar: boolean; seeClients: boolean; seeInvoices: boolean;
  notifyDeadlines: boolean; notifyOverdue: boolean; notifyRisks: boolean; notifyWeekly: boolean;
  address: string; gstin: string; accountName: string; bank: string; accountNumber: string; ifsc: string; upi: string; terms: string;
}

export interface DayPlan { date: Day; approved: boolean; items: { taskId: string; hours: number }[] }
/** An answer from Copilot. The action is a path, so it still works after a reload. */
export interface Answer { heading: string; points: string[]; basis: string; draft?: string; action: { label: string; to: string } }
export interface Chat { id: string; question: string; title: string; date: Day; projectId?: string; intent?: string; answer?: Answer; sample?: boolean }

export interface Workspace {
  clients: Client[]; projects: Project[]; tasks: Task[]; invoices: Invoice[]; events: CalendarEvent[];
  settings: Settings;
  /** True while the example data is loaded. The clock then stays on 4 January 2027. */
  sample: boolean;
  dayPlan: DayPlan | null;
  closedIdeas: string[];
  chats: Chat[];
  unfinished: Record<string, unknown>;
  /** Used in invoice links, so a link finds the right workspace. */
  code: string;
}
export type Collection = 'clients' | 'projects' | 'tasks' | 'invoices' | 'events';

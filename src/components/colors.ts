/** Status colours: [background, text]. */
const todo = ['var(--status-todo-bg)', 'var(--status-todo-text)'], progress = ['var(--status-progress-bg)', 'var(--status-progress-text)'], review = ['var(--status-review-bg)', 'var(--status-review-text)'], done = ['var(--status-done-bg)', 'var(--status-done-text)'], late = ['var(--status-overdue-bg)', 'var(--status-overdue-text)'];
const MAP: Record<string, string[]> = { 'To Do': todo, 'Not Started': todo, 'In Progress': progress, 'In Review': review, 'On Hold': review, Completed: done, Paid: done, Overdue: late, Cancelled: todo, Draft: todo, Shared: progress, 'Part paid': review, Archived: todo };
export const statusColors = (s: string): { bg: string; fg: string } => { const [bg, fg] = MAP[s] ?? todo; return { bg, fg }; };
export const INK = 'var(--ink-navy)', SLATE = 'var(--slate)', RED = 'var(--status-overdue-text)', GREEN = 'var(--status-done-text)';

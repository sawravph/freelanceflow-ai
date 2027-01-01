import type { Collection, Workspace } from '../domain/types';
const LISTS: Collection[] = ['clients', 'projects', 'tasks', 'invoices', 'events'];
type Row = { id: string };
/**
 * Builds the reverse of one change. It touches only the records that change touched,
 * so undoing it later does not lose anything done in between.
 */
export function reverse(before: Workspace, after: Workspace): (now: Workspace) => Workspace {
  const steps = LISTS.filter(k => before[k] !== after[k]).map(k => {
    const a = before[k] as Row[], b = after[k] as Row[], had = new Map(a.map(x => [x.id, x])), has = new Map(b.map(x => [x.id, x]));
    return { k, added: new Set(b.filter(x => !had.has(x.id)).map(x => x.id)), changed: new Map(a.filter(x => has.has(x.id) && has.get(x.id) !== x).map(x => [x.id, x])), removed: a.map((x, at) => ({ x, at })).filter(r => !has.has(r.x.id)) };
  });
  const plain = (['dayPlan', 'closedIdeas', 'sample'] as const).filter(k => before[k] !== after[k]);
  return now => {
    const next = { ...now } as Workspace & Record<string, unknown>;
    for (const s of steps) {
      const list = (now[s.k] as Row[]).filter(x => !s.added.has(x.id)).map(x => s.changed.get(x.id) ?? x);
      for (const r of s.removed) if (!list.some(x => x.id === r.x.id)) list.splice(Math.min(r.at, list.length), 0, r.x);
      next[s.k] = list as never;
    }
    for (const k of plain) next[k] = before[k] as never;
    return next;
  };
}

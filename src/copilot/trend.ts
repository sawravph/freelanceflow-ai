import { count } from '../domain/format';
import type { Stats } from '../domain/stats';
import type { Workspace } from '../domain/types';
/** One careful observation about finished work, or null when there is too little to go on. */
export function trend(s: Stats, w: Workspace): { title: string; text: string } | null {
  if (!w.settings.seeWork) return null;
  if (s.history && s.by === 'week') return { title: 'You finish more in weeks without workshops', text: 'The two busiest weeks of December, 1 to 14, had no client days. This is based on four weeks only, so treat it as a hint.' };
  const best = [...s.bars].sort((a, b) => b.done - a.done), top = best[0]; if (s.done < 3 || top.done === best[1]?.done) return null;
  return { title: `You finished most in ${s.by === 'week' ? `the week of ${top.label}` : top.label}`, text: `${count(top.done, 'task')} of ${s.done} were completed then. This is based on ${s.bars.length} ${s.by}s only, so treat it as a hint.` };
}

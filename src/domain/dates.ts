import type { Day } from './types';

const UTC = { timeZone: 'UTC' } as const;
const DAY_MS = 864e5;
export const SAMPLE_DAY: Day = '2027-01-04';

const ZONES: Record<string, string> = {
  'Kolkata (GMT+5:30)': 'Asia/Kolkata', 'London (GMT)': 'Europe/London',
  'New York (GMT-5)': 'America/New_York', 'Singapore (GMT+8)': 'Asia/Singapore',
};

let fixed: Day | null = null;
let zone = 'Kolkata (GMT+5:30)';
/** The sample workspace is pinned to its own day, because its content is written around it. */
export function setClock(o: { sample: boolean; timeZone: string }) { fixed = o.sample ? SAMPLE_DAY : null; zone = o.timeZone; }
export function today(): Day {
  if (fixed) return fixed;
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONES[zone], year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
export function hourNow(): number {
  if (fixed) return 9;
  return +new Intl.DateTimeFormat('en-GB', { timeZone: ZONES[zone], hour: '2-digit', hourCycle: 'h23' }).format(new Date());
}

const f = (d: Day, o: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString('en-GB', { ...o, ...UTC });
/** 4 Jan */
export const shortDate = (d: Day) => d ? f(d, { day: 'numeric', month: 'short' }) : 'no date';
/** 4 January */
export const longDate = (d: Day) => d ? f(d, { day: 'numeric', month: 'long' }) : 'no date';
/** 4 Jan 2027 */
export const fullDate = (d: Day) => d ? f(d, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
/** 4 January 2027 */
export const longFullDate = (d: Day) => d ? `${longDate(d)} ${d.slice(0, 4)}` : 'no date';
export const weekday = (d: Day, style: 'short' | 'long' = 'long') => f(d, { weekday: style });
export const monthName = (d: Day) => f(d, { month: 'long', year: 'numeric' });
export const shortMonth = (d: Day) => f(d, { month: 'short' });

export const iso = (d: Date): Day => d.toISOString().slice(0, 10);
export function addDays(d: Day, n: number): Day { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return iso(x); }
export function addMonths(d: Day, n: number): Day { const x = new Date(d.slice(0, 7) + '-01'); x.setUTCMonth(x.getUTCMonth() + n); return iso(x); }
export const daysBetween = (a: Day, b: Day) => Math.round((+new Date(b) - +new Date(a)) / DAY_MS);
export const isWeekend = (d: Day) => new Date(d).getUTCDay() % 6 === 0;
/** n working days after d, skipping weekends. */
export function addWorkdays(d: Day, n: number): Day { let x = d; for (let k = n; k > 0;) { x = addDays(x, 1); if (!isWeekend(x)) k--; } return x; }
/** Working days from a to b, counting both ends. */
export function workdays(a: Day, b: Day): number {
  if (!a || !b || b < a || daysBetween(a, b) > 3660) return 0;
  let n = 0; for (let x = a; x <= b; x = addDays(x, 1)) if (!isWeekend(x)) n++; return n;
}
export const startOfWeek = (d: Day, start = 'Monday') => addDays(d, -((new Date(d).getUTCDay() + (start === 'Sunday' ? 0 : 6)) % 7));
/** today, tomorrow, a weekday this week, or a date. */
export function relative(d: Day): string {
  if (!d) return 'no date';
  const n = daysBetween(today(), d);
  return n === 0 ? 'today' : n === 1 ? 'tomorrow' : n === -1 ? 'yesterday' : n > 1 && n < 7 ? weekday(d) : longDate(d);
}

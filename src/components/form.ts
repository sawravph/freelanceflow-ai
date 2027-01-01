import { useState, type ChangeEvent } from 'react';
type Field = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
type Value = string | boolean;
/** Form fields: values in `v`, change handlers in `on`, and a setter for several at once. */
export function useFields<T extends Record<string, Value>>(start: T | (() => T), changed?: (next: T) => void) {
  const [v, setV] = useState(start);
  const set = (p: Partial<T>) => { const next = { ...v, ...p }; setV(next); changed?.(next); };
  return { v, on: handlers(v, (k, x) => set({ [k]: x } as Partial<T>)), set };
}
export function handlers<T extends Record<string, Value>>(v: T, write: (key: keyof T, value: Value) => void) {
  const on = {} as Record<keyof T, (e: Field) => void>;
  for (const k of Object.keys(v) as (keyof T)[]) on[k] = e => write(k, e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value);
  return on;
}
/** Buttons where one of a few is chosen. */
export function segment<K extends string>(names: readonly K[], current: string, pick: (k: K) => void) {
  return Object.fromEntries(names.map(n => [n, { sel: n === current, bg: n === current ? 'var(--white)' : 'transparent', go: () => pick(n) }])) as Record<K, { sel: boolean; bg: string; go: () => void }>;
}
export async function copyText(t: string): Promise<boolean> { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }

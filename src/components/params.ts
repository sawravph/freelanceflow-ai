import { useSearchParams } from 'react-router-dom';
/** A choice kept in the address, so Back and reload bring it back. */
export function useParam<T extends string>(name: string, start: T): [T, (v: T) => void] {
  const [p, set] = useSearchParams();
  return [(p.get(name) as T) ?? start, v => set(q => { const n = new URLSearchParams(q); if (v === start) n.delete(name); else n.set(name, v); return n; }, { replace: true })];
}

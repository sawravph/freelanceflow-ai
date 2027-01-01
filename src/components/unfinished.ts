import { useRef, useState } from 'react';
import { keepUnfinished, useApp } from '../store/app';
/**
 * A form that survives leaving the page. The first change is kept in the workspace and
 * offered again next time, until the form is saved, discarded or back to how it started.
 */
export function useUnfinished<T extends object>(key: string, start: () => T, useKept = true) {
  const first = useRef<T>(undefined); first.current ??= start();
  const saved = useRef(useKept ? useApp.getState().ws?.unfinished[key] as T | undefined : undefined);
  const [value, setValue] = useState<T>(() => saved.current ? { ...first.current!, ...saved.current } : first.current!), [kept, setKept] = useState(!!saved.current);
  const same = (a: T) => JSON.stringify(a) === JSON.stringify(first.current);
  return {
    value, kept, dirty: !same(value), set: (p: Partial<T>) => setValue(now => { const next = { ...now, ...p }; queueMicrotask(() => keepUnfinished(key, same(next) ? null : next)); return next; }),
    forget: () => keepUnfinished(key, null), fresh: () => { keepUnfinished(key, null); setValue(first.current!); setKept(false); },
  };
}

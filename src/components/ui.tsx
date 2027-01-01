import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { useHref, useNavigate } from 'react-router-dom';
import { ICONS, type IconName } from './icons';

export function Icon({ name, size = 20, color = 'currentColor', weight = 1.75, style }: { name: IconName; size?: number | string; color?: string; weight?: number; style?: CSSProperties }) {
  const solid = name === 'more';
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flex: 'none', ...style }}
      fill={solid ? color : 'none'} {...(solid ? {} : { stroke: color, strokeWidth: weight, strokeLinecap: 'round', strokeLinejoin: 'round' })}>
      {ICONS[name]}
    </svg>
  );
}

export function Logo({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <rect width="48" height="48" rx="13" fill="var(--flow-cobalt)" />
      <g fill="none" stroke="var(--white)" strokeWidth="5.5" strokeLinecap="round"><path d="M15 37V21C15 15 18.5 12 24 12H34" /><path d="M15 35C15 28 18 25 24 25H25.5" /></g>
      <circle cx="33.5" cy="25" r="3.3" fill="var(--white)" />
    </svg>
  );
}

/**
 * A link inside the app. `act` is either the address to open, or work to do first,
 * which may return the address to open. It is a real link, so open-in-new-tab works.
 */
export type Act = string | (() => string | void);
interface GoProps { to: string; act?: Act; className?: string; style?: CSSProperties; children?: ReactNode; draggable?: 'false'; title?: string; 'aria-label'?: string; 'aria-current'?: 'page' | undefined }
export function Go({ to, act, children, ...rest }: GoProps) {
  const navigate = useNavigate(), path = typeof act === 'string' ? act : to, href = useHref(path);
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0;
    if (newTab && typeof act !== 'function') return;
    e.preventDefault();
    navigate(typeof act === 'function' ? act() || to : path);
  };
  return <a {...rest} href={href} onClick={click}>{children}</a>;
}

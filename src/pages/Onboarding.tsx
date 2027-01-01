import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { cover } from '../components/covers';
import { useFields } from '../components/form';
import { currencySymbol } from '../domain/format';
import type { Settings } from '../domain/types';
import { saveSettings, useApp } from '../store/app';
import { OnboardingView } from './Onboarding.view';

const JOBS = [
  ['Creative', 'Design, illustration, video, photography', 'Brand identity', 'jazz'], ['Technical', 'Web, software, engineering', 'Website build', 'pilot'],
  ['Content', 'Writing, copy, publishing', 'Article series', 'fieldnote'], ['Business and marketing', 'Consulting, SEO, social media', 'Launch campaign', 'cafe'], ['Other', 'Anything that does not fit above', 'First project', 'studio'],
];
function useOnboarding(s: Settings) {
  const [job, setJob] = useState(() => Math.max(0, JOBS.findIndex(j => j[0] === s.job))), fallback = s.name ? `${s.name}’s studio` : 'My workspace';
  const { v, on } = useFields({ mine: s.jobOther, ws: s.workspace || fallback, cur: s.currency, tz: s.timeZone });
  return {
    v, on, other: job === 4, cov: cover(JOBS[job][3]), sym: currencySymbol(v.cur), first: JOBS[job][2], wsShown: v.ws || fallback,
    jobs: JOBS.map((j, i) => ({ n: j[0], d: j[1], sel: job === i, ring: job === i ? '6px solid var(--flow-cobalt)' : '1.5px solid var(--border-control)', bg: job === i ? '#F1F5FF' : 'var(--white)', go: () => setJob(i) })),
    start: () => saveSettings({ job: JOBS[job][0], jobOther: v.mine, workspace: v.ws.trim() || fallback, currency: v.cur, timeZone: v.tz }),
    skip: () => saveSettings({ workspace: fallback }),
  };
}
export type OnboardingVM = ReturnType<typeof useOnboarding>;
function Ready({ s }: { s: Settings }) { return <OnboardingView vm={useOnboarding(s)} />; }
export function Onboarding() { const s = useApp(a => a.ws?.settings); return s ? <Ready s={s} /> : <Navigate to="/signup" replace />; }

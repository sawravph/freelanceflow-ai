import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { cover } from '../components/covers';
import { copyText } from '../components/form';
import { useOffline } from '../components/Frame';
import { dayLabel, intentOf, PROMPTS } from '../copilot/answers';
import { copilot, type Intent, type Question } from '../copilot/provider';
import { today } from '../domain/dates';
import { count, firstName, newId } from '../domain/format';
import type { Answer, Chat, Workspace } from '../domain/types';
import { useApp, useWorkspace } from '../store/app';
import { CopilotView } from './Copilot.view';

const KEEP = 30;
type Ask = Question & { /** The chat this answer replaces, when asking again. */ chat?: string };

/** A short name for the history list. */
function titleOf(q: Question, w: Workspace): string {
  const p = w.projects.find(x => x.id === q.projectId), c = w.clients.find(x => x.id === p?.clientId);
  if (q.text !== PROMPTS[q.intent as keyof typeof PROMPTS]) return q.text.length > 42 ? `${q.text.slice(0, 40).trim()}…` : q.text;
  return q.intent === 'focus' ? (p ? `Next steps for ${p.name}` : 'Priorities for today') : q.intent === 'risk' ? 'Upcoming deadlines' : q.intent === 'sum' ? `${p?.name ?? 'Project'} progress` : c ? `Update for ${firstName(c.name)}` : 'Client update';
}

function useCopilot() {
  const w = useWorkspace(), { update } = useApp.getState(), [params, setParams] = useSearchParams(), offline = useOffline(), broken = useApp(s => s.demo.copilotError);
  const project = w.projects.find(p => p.id === params.get('project')), wanted = params.get('chat'), starting = params.get('ask') as Intent | null;
  const chat = starting || wanted === 'new' ? undefined : wanted ? w.chats.find(c => c.id === wanted) : project ? undefined : w.chats.find(c => c.date === today());
  const [pending, setPending] = useState<Ask | null>(null), [failed, setFailed] = useState<'' | 'offline' | 'error'>(''), [fresh, setFresh] = useState<Record<string, Answer>>({}), [m, setM] = useState(''), [copied, setCopied] = useState(false), turn = useRef(0);
  const goTo = (p: Record<string, string>) => { const n = new URLSearchParams(); if (project && p.project === undefined) n.set('project', project.id); for (const k in p) if (p[k]) n.set(k, p[k]); if (useApp.getState().demo && params.has('demo')) n.set('demo', ''); setParams(n, { replace: true }); };

  const run = async (q: Ask) => {
    const mine = ++turn.current; setPending(q); setFailed(''); setCopied(false);
    try {
      if (offline) throw new Error('offline');
      const now = useApp.getState().ws!, [reply] = await Promise.all([copilot.ask(q, now), broken ? new Promise((_, no) => setTimeout(() => no(new Error('demo')), 900)) : null]);
      if (mine !== turn.current) return;
      const { intent, projectId, ...answer } = reply, old = now.chats.find(c => c.id === q.chat);
      if (old?.sample) setFresh(f => ({ ...f, [old.id]: answer }));
      else { const made: Chat = { id: old?.id ?? newId('chat'), question: q.text, title: old?.title ?? titleOf({ ...q, intent, projectId }, now), date: today(), projectId, intent, answer }; update(x => ({ ...x, chats: old ? x.chats.map(c => c.id === old.id ? made : c) : [made, ...x.chats].slice(0, KEEP) })); goTo({ chat: made.id }); }
      setPending(null);
    } catch { if (mine === turn.current) setFailed(offline ? 'offline' : 'error'); }
  };
  const stop = () => { turn.current++; setPending(null); setFailed(''); setCopied(false); };
  // A link such as "Draft an update" opens this page with a question already chosen.
  const asked = useRef(''); useEffect(() => { const key = `${starting}:${project?.id}`; if (starting && starting in PROMPTS && asked.current !== key) { asked.current = key; void run({ text: PROMPTS[starting as keyof typeof PROMPTS], intent: starting, projectId: project?.id }); } });
  // The example history has questions only, so its answers are always worked out from the work as it is now.
  const unanswered = chat && !chat.answer && !fresh[chat.id] && !pending ? chat : undefined;
  useEffect(() => { if (unanswered) void run({ text: unanswered.question, intent: unanswered.intent as Intent, projectId: unanswered.projectId, chat: unanswered.id }); }, [unanswered?.id]);

  const shown = pending ? null : chat?.answer ?? (chat && fresh[chat.id]) ?? null, question = pending?.text ?? chat?.question ?? '', intent = pending?.intent ?? (pending ? intentOf(pending.text) : chat?.intent), S = w.settings;
  const ask = (text: string, i?: Intent) => { setM(''); void run({ text, intent: i, projectId: project?.id }); };
  const setDraft = (draft: string) => { if (!chat || !shown) return; if (chat.answer) update(x => ({ ...x, chats: x.chats.map(c => c.id === chat.id ? { ...c, answer: { ...c.answer!, draft } } : c) })); else setFresh(f => ({ ...f, [chat.id]: { ...shown, draft } })); };
  const active = w.projects.filter(p => p.status === 'In Progress' && !p.archived).length, sees: [boolean, string, string][] = [[S.seeWork, `${count(active, 'active project')}, ${count(w.tasks.filter(t => t.status !== 'Completed').length, 'open task')}`, 'Projects and tasks'], [S.seeCalendar, 'Calendar and working hours', 'Calendar'], [S.seeClients, 'Client names and notes', 'Clients'], [S.seeInvoices, 'Invoices and payments', 'Invoices and payments']];
  return {
    v: { m, mail: shown?.draft ?? '' }, on: { m: (e: { target: { value: string } }) => setM(e.target.value), mail: (e: { target: { value: string } }) => setDraft(e.target.value) },
    ask: !!question, q: question, empty: !question && !starting, busy: !!pending && !failed, err: !!failed, errT: failed === 'offline' ? 'You are offline. Your question is kept, so you can try again when you reconnect.' : 'The connection timed out. Your question is kept and nothing in your workspace changed.',
    ans: !!shown, a: shown?.heading ?? '', list: !!shown && !shown.draft && shown.points.length > 0, mail: !!shown && shown.draft !== undefined, pts: (shown?.points ?? []).map(t => ({ t })), why: shown?.basis ?? '', act: shown?.action.label ?? '', href: shown?.action.to ?? '/copilot',
    cp: copied ? 'Copied' : 'Copy', copy: async () => { if (shown) setCopied(await copyText(shown.draft ?? [shown.heading, ...shown.points].join('\n'))); },
    again: () => { if (pending) void run(pending); else if (chat) void run({ text: chat.question, intent: chat.intent as Intent, projectId: chat.projectId, chat: chat.id }); }, clear: () => { stop(); goTo({ project: '', chat: 'new' }); },
    pr: (Object.keys(PROMPTS) as (keyof typeof PROMPTS)[]).filter(k => !question || k !== intent).map(k => ({ t: PROMPTS[k], go: () => ask(PROMPTS[k], k) })),
    hist: w.chats.map(c => { const sel = pending ? pending.chat === c.id : chat?.id === c.id; return { t: c.title, d: dayLabel(c.date), sel, bg: sel ? 'var(--white)' : 'transparent', w: sel ? 600 : 500, go: () => { stop(); goTo({ project: '', chat: c.id }); } }; }), noHist: !w.chats.length,
    ctx: !!project, ctxN: project?.name ?? '', ctxC: cover(project?.cover ?? 'studio'), noCtx: () => { stop(); goTo({ project: '', chat: 'new' }); }, ph: project ? `Ask about ${project.name}` : 'Ask about a project, task or deadline',
    sees: sees.map(x => ({ t: x[0] ? x[1] : `${x[2]} are off`.replace('Calendar are', 'Calendar is'), y: x[0], n: !x[0] })), toSet: '/settings?tab=cop', send: (e: SyntheticEvent) => { e.preventDefault(); if (m.trim()) ask(m.trim()); },
  };
}
export type CopilotVM = ReturnType<typeof useCopilot>;
export function Copilot() { return <CopilotView vm={useCopilot()} />; }

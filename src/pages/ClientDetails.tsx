import { useState, type SyntheticEvent } from 'react';
import { useParams } from 'react-router-dom';
import { statusColors } from '../components/colors';
import { cover } from '../components/covers';
import { useFlash } from '../components/flash';
import { copyText, useFields } from '../components/form';
import { NotFound } from '../components/NotFound';
import { copilot } from '../copilot/provider';
import { longDate } from '../domain/dates';
import { count, firstName, money } from '../domain/format';
import { bill, clientDeleteBlock, progress } from '../domain/rules';
import type { Client } from '../domain/types';
import { patch, pipe, remove, useApp, useWorkspace } from '../store/app';
import { ClientDetailsView } from './ClientDetails.view';
import { barColor, dueWord } from './Projects';

function useClientDetails(c: Client) {
  const w = useWorkspace(), { update } = useApp.getState(), [panel, setPanel] = useState<'' | 'delete' | 'edit'>(''), [tried, setTried] = useState(false), [copied, setCopied] = useState(false), start = { n: c.name, c: c.company, e: c.email, ph: c.phone, web: c.website, city: c.city, note: c.note }, { v, on, set } = useFields({ mv: '', ...start });
  const PJ = w.projects.filter(p => p.clientId === c.id), IV = w.invoices.filter(i => i.clientId === c.id).sort((a, b) => a.issued < b.issued ? 1 : -1), first = firstName(c.name), late = IV.find(i => bill(i).status === 'Overdue'), others = w.clients.filter(x => x.id !== c.id && !x.archived), target = others.find(x => x.id === v.mv) ?? others[0];
  const live = PJ.filter(p => !p.archived), cur = live.find(p => p.status === 'In Progress') ?? live.find(p => p.status === 'Not Started'), draft = copilot.clientDraft(c.id, w), active = live.filter(p => p.status === 'In Progress').reduce((a, p) => a + p.budget, 0), block = clientDeleteBlock(c.id, w.projects);
  const drop = pipe(x => ({ ...x, invoices: x.invoices.map(i => i.clientId === c.id ? { ...i, billTo: { name: c.name, company: c.company, email: c.email } } : i) }), remove('clients', c.id));
  return {
    v, on, n: c.name, first, sub: `${c.company && c.company !== c.name ? `${c.company}, client` : 'Client'} since ${c.since}`, cv: cover((cur ?? PJ[0])?.cover ?? ''), act: active ? `${money(active)} active value` : '', noP: !PJ.length,
    PJ: PJ.map(p => { const g = progress(p, w.tasks), k = statusColors(p.status); return { n: p.name, cv: cover(p.cover), st: p.status, bg: k.bg, fg: k.fg, k: g.total ? `${g.done} of ${g.total} tasks` : 'No tasks yet', d: `${dueWord(p)} ${longDate(p.due)}`, w: `${g.percent}%`, op: p.status === 'Cancelled' ? 0.6 : 1, bc: barColor(p), go: `/projects/${p.id}` }; }),
    IV: IV.map(i => { const b = bill(i), k = statusColors(b.status); return { id: i.id, f: i.title, d: b.when, st: b.status, bg: k.bg, fg: k.fg, a: money(b.total), go: `/finance/${i.id}` }; }), hasI: IV.length > 0, noI: !IV.length, late: !!late, lateA: late ? money(bill(late).left) : '', lateI: late?.id ?? '', lateD: late ? longDate(late.due) : '', toI: late ? `/finance/${late.id}/share` : '/finance',
    hasDraft: !!draft, draft: draft?.text ?? '', sees: draft?.sees ?? '', toSet: '/settings?tab=cop', cp: copied ? 'Copied' : 'Copy message', copy: async () => { if (draft) setCopied(await copyText(draft.text)); }, upd: `/copilot?project=${draft?.projectId ?? ''}&ask=update`, ctx: cur ? `/copilot?project=${cur.id}` : '/copilot', newP: `/projects/new?client=${c.id}`, newI: cur ?? PJ[0] ? `/finance/new?project=${(cur ?? PJ[0]).id}` : '/finance/new',
    e: c.email, noe: !c.email, ph: c.phone || 'Not added', web: c.website || 'Not added', city: c.city || 'Not added', note: c.note,
    delL: panel === 'delete' && !!block, delN: panel === 'delete' && !block, nP: block ?? '', canMove: others.length > 0, ask: () => setPanel(panel === 'delete' ? '' : 'delete'), mvO: others.map(o => ({ v: o.id, t: `Move projects to ${o.name}` })),
    moveDel: () => { if (target) update(pipe(x => ({ ...x, projects: x.projects.map(p => p.clientId === c.id ? { ...p, clientId: target.id } : p) }), drop), { say: `${c.name} was deleted. ${count(PJ.length, 'project')} moved to ${target.name}.`, canUndo: false, carry: true }); }, kill: () => { update(drop, { say: `${c.name} was deleted.`, canUndo: false, carry: true }); },
    arch: () => { update(patch('clients', c.id, { archived: true }), { say: `${c.name} was archived. Projects and invoices are kept.`, carry: true }); }, archived: !!c.archived, restore: () => { update(patch('clients', c.id, { archived: false }), { say: `${c.name} is back in your clients.` }); },
    form: panel === 'edit', edit: () => { set(start); setPanel(panel === 'edit' ? '' : 'edit'); setTried(false); }, err: tried && !v.n.trim(),
    save: (e: SyntheticEvent) => { e.preventDefault(); if (!v.n.trim()) return setTried(true); update(patch('clients', c.id, { name: v.n.trim(), company: v.c.trim(), email: v.e.trim(), phone: v.ph.trim(), website: v.web.trim(), city: v.city.trim(), note: v.note.trim() }), { say: 'Changes saved.' }); setPanel(''); setTried(false); }, ...useFlash(),
  };
}
export type ClientDetailsVM = ReturnType<typeof useClientDetails>;
function Page({ c }: { c: Client }) { return <ClientDetailsView vm={useClientDetails(c)} />; }
export function ClientDetails() { const { id } = useParams(), c = useWorkspace().clients.find(x => x.id === id); return c ? <Page key={c.id} c={c} /> : <NotFound what="client" back="All clients" to="/clients" />; }

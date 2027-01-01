import { suggestMove, type Move } from '../domain/planning';
import type { Task, Workspace } from '../domain/types';
import { visible } from './visible';

/** One task worth moving to next week, or null. Needs to see both work and calendar. */
export function suggestWeekMove(w: Workspace): Move | null { const s = visible(w); return s.settings.seeWork && s.settings.seeCalendar ? suggestMove(s, s.settings, s.closedIdeas) : null; }

export interface StepIdea { title: string; why: string; name: string; hours: number }
const IDEAS: [when: RegExp, covered: RegExp, idea: StepIdea][] = [
  [/plans[^.]*phone/i, /phone|mobile/i, { title: 'Add a step to test plans on a phone?', why: 'Your description says the plans must stay readable on a phone, but no step covers it. Estimated 45 minutes.', name: 'Test plans on a phone', hours: 0.75 }],
  [/phone|mobile/i, /phone|mobile/i, { title: 'Add a step to test on a phone?', why: 'Your description mentions phones, but no step covers it. Estimated 45 minutes.', name: 'Test on a phone', hours: 0.75 }],
  [/feedback|approv/i, /feedback|approv|review/i, { title: 'Add a step for client feedback?', why: 'Your description mentions feedback, but no step covers it. Estimated 30 minutes.', name: 'Send for feedback', hours: 0.5 }],
  [/photo|image/i, /photo|image|gallery/i, { title: 'Add a step to check the images?', why: 'Your description mentions images, but no step covers them. Estimated 30 minutes.', name: 'Check image sizes', hours: 0.5 }],
];
/** A missing step, found by comparing the description with the steps already there. */
export function suggestStep(t: Task, w: Workspace): StepIdea | null {
  if (!w.settings.seeWork || t.stepIdeaClosed || t.status === 'Completed' || !t.steps.length) return null;
  return IDEAS.find(([when, covered]) => when.test(t.description) && !t.steps.some(s => covered.test(s.name)))?.[2] ?? null;
}

import type { Answer, Day, Project, Task, Workspace } from '../domain/types';
import type { Move } from '../domain/planning';
import type { Stats } from '../domain/stats';
import type { StepIdea } from './suggestions';
import { simulated } from './simulated';

export type Intent = 'focus' | 'risk' | 'sum' | 'update' | 'money' | 'unsure';
export interface Question { text: string; intent?: Intent; projectId?: string }
export interface Reply extends Answer { intent: Intent; projectId?: string }
export interface Brief { text: string; start: Day }
export interface PlanTask { name: string; hours: number }
export interface PlanStage { name: string; days: number; tasks: PlanTask[] }
export interface BriefPlan { category: string; stages: PlanStage[]; unsure: string[]; /** A finish date named in the brief. */ deadline?: Day }
export interface DaySlot { task: Task; hours: number; why: string }
export interface Draft { text: string; sees: string; projectId: string }

/**
 * Everything the app asks of Copilot. To use a real AI service, write another object with
 * these functions and set it below. Two rules hold for any provider:
 * it reads the workspace only through `visible()`, which applies the privacy switches,
 * and it returns suggestions. It never saves anything itself.
 */
export interface CopilotProvider {
  ask(q: Question, w: Workspace): Promise<Reply>;
  planBrief(b: Brief, w: Workspace): Promise<BriefPlan>;
  /** Short notes shown beside the work. Kept instant so pages do not wait for them. */
  orderDay(w: Workspace): DaySlot[];
  weekMove(w: Workspace): Move | null;
  missingStep(t: Task, w: Workspace): StepIdea | null;
  projectSummary(p: Project, w: Workspace): { title: string; text: string };
  clientDraft(clientId: string, w: Workspace): Draft | null;
  trend(s: Stats, w: Workspace): { title: string; text: string } | null;
}
export const copilot: CopilotProvider = simulated;

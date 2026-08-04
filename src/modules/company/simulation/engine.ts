import { classifyRequest, classificationForCategory } from './classifier';
import { mockFilesFor, planFor } from './templates';
import { responseFor } from './responses';
import type {
  EngineMessage,
  EngineState,
  EngineStatus,
  RequestCategory,
} from './types';
export const initialEngineState: EngineState = {
  request: '',
  classification: null,
  manualCategory: null,
  plan: null,
  status: 'idle',
  stageIndex: -1,
  progress: 0,
  clarificationAnswers: [],
  messages: [],
  repairAttempts: 0,
  testState: 'not_run',
  revision: 0,
  elapsedSeconds: 0,
  viewChange: null,
};
export type EngineAction =
  | { type: 'submit'; request: string }
  | { type: 'override'; category: RequestCategory }
  | { type: 'clarify'; answers: readonly string[]; category: RequestCategory }
  | { type: 'approve_plan' }
  | { type: 'advance' }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'cancel' }
  | { type: 'fail_test' }
  | { type: 'approve_changes' }
  | { type: 'request_changes'; instruction?: string }
  | { type: 'reject' }
  | { type: 'reset' };
const message = (
  state: EngineState,
  employeeId: string,
  type: EngineMessage['type'],
  text: string,
): EngineMessage => ({
  id: `message-${state.messages.length}-${state.revision}`,
  employeeId,
  type,
  text,
  stage: state.plan?.stages[state.stageIndex] ?? 'Planning',
});
function configured(
  state: EngineState,
  category: RequestCategory,
): EngineState {
  const classification = classificationForCategory(category);
  return {
    ...state,
    classification,
    manualCategory: category,
    plan: planFor(category, state.request, classification.risks),
    status: (classification.needsClarification
      ? 'awaiting_clarification'
      : 'awaiting_plan_approval') as EngineStatus,
    stageIndex: -1,
    progress: 0,
  };
}
export function engineReducer(
  state: EngineState,
  action: EngineAction,
): EngineState {
  switch (action.type) {
    case 'reset':
      return initialEngineState;
    case 'submit': {
      if (!['idle', 'cancelled', 'approved', 'rejected'].includes(state.status))
        return state;
      const request = action.request.trim();
      if (!request) return state;
      const classification = classifyRequest(request);
      const base: EngineState = {
        ...initialEngineState,
        request,
        classification,
        plan: planFor(classification.category, request, classification.risks),
        status: classification.needsClarification
          ? 'awaiting_clarification'
          : 'awaiting_plan_approval',
        messages: [
          message(
            initialEngineState,
            'employee-ceo',
            'decision',
            `Detected ${classification.category.replaceAll('_', ' ')} with ${classification.confidence} confidence.`,
          ),
        ],
      };
      return base;
    }
    case 'override':
      return configured(state, action.category);
    case 'clarify':
      return {
        ...configured(state, action.category),
        clarificationAnswers: action.answers,
        messages: [
          ...state.messages,
          message(
            state,
            'employee-product-analyst',
            'question',
            'Owner clarification recorded locally; request reclassified.',
          ),
        ],
      };
    case 'approve_plan':
      return state.status === 'awaiting_plan_approval'
        ? {
            ...state,
            status: 'running',
            stageIndex: 0,
            progress: Math.round(100 / (state.plan?.stages.length ?? 1)),
            messages: [
              ...state.messages,
              message(
                state,
                'employee-delivery-director',
                'approval',
                'Simulated plan approved. Processing simulated workflow step.',
              ),
            ],
          }
        : state;
    case 'pause':
      return state.status === 'running'
        ? { ...state, status: 'paused' }
        : state;
    case 'resume':
      return state.status === 'paused'
        ? { ...state, status: 'running' }
        : state;
    case 'cancel':
      return [
        'running',
        'paused',
        'repairing',
        'awaiting_plan_approval',
        'awaiting_clarification',
      ].includes(state.status)
        ? { ...state, status: 'cancelled' }
        : state;
    case 'fail_test': {
      if (!['running', 'repairing'].includes(state.status)) return state;
      const attempts = state.repairAttempts + 1;
      if (attempts >= 3)
        return {
          ...state,
          status: 'blocked',
          repairAttempts: 3,
          testState: 'blocked',
          messages: [
            ...state.messages,
            message(
              state,
              'employee-unit-test-engineer',
              'warning',
              'Third simulated repair attempt failed. Workflow blocked for Owner direction.',
            ),
          ],
        };
      return {
        ...state,
        status: 'repairing',
        repairAttempts: attempts,
        testState: 'failed',
        messages: [
          ...state.messages,
          message(
            state,
            'employee-unit-test-engineer',
            'diagnosis',
            `Simulated test failure diagnosed. Repair attempt ${attempts} assigned without weakening tests or safeguards.`,
          ),
        ],
      };
    }
    case 'advance': {
      if (
        !['running', 'repairing'].includes(state.status) ||
        !state.plan ||
        !state.classification
      )
        return state;
      if (state.status === 'repairing')
        return {
          ...state,
          status: 'running',
          testState: 'passed',
          messages: [
            ...state.messages,
            message(
              state,
              'employee-unit-test-engineer',
              'review',
              `Repair attempt ${state.repairAttempts} passed the affected simulated test.`,
            ),
          ],
        };
      const next = state.stageIndex + 1;
      const sensitiveBlocked =
        state.classification.sensitive && next >= state.plan.stages.length - 2;
      if (sensitiveBlocked) {
        return {
          ...state,
          status: 'blocked',
          stageIndex: next,
          progress: 100,
          messages: [
            ...state.messages,
            message(
              state,
              'employee-ceo',
              'warning',
              'Planning complete — real execution blocked pending verified Authentication, Docker and Supabase access.',
            ),
          ],
        };
      }
      if (next >= state.plan.stages.length - 1) {
        const viewChange = {
          id: `simulation-change-${state.revision + 1}`,
          title: state.request,
          summary: `Simulated ${state.classification.category.replaceAll('_', ' ')} delivery prepared for review.`,
          employeeIds: state.plan.assignedEmployeeIds,
          files: mockFilesFor(state.classification.category),
          tests: [
            'Simulated unit checks passed',
            'Simulated accessibility review recorded',
          ],
          risks: state.plan.risks,
          revision: state.revision + 1,
          approvalState: 'pending' as const,
        };
        return {
          ...state,
          status: 'ready',
          stageIndex: state.plan.stages.length - 1,
          progress: 100,
          testState: 'passed',
          revision: state.revision + 1,
          viewChange,
          messages: [
            ...state.messages,
            message(
              state,
              'employee-ceo',
              'handoff',
              'Final simulated report prepared for Owner Review.',
            ),
          ],
          elapsedSeconds: state.elapsedSeconds + 2,
        };
      }
      const employeeId =
        state.plan.assignedEmployeeIds[
          next % state.plan.assignedEmployeeIds.length
        ]!;
      return {
        ...state,
        stageIndex: next,
        progress: Math.round(((next + 1) / state.plan.stages.length) * 100),
        testState: state.plan.stages[next]?.toLowerCase().includes('test')
          ? 'passed'
          : state.testState,
        messages: [
          ...state.messages,
          message(
            state,
            employeeId,
            'review',
            responseFor(
              employeeId,
              state.classification.category,
              state.plan.stages[next]!,
              state.plan.risks[0],
            ),
          ),
        ],
        elapsedSeconds: state.elapsedSeconds + 2,
      };
    }
    case 'approve_changes':
      return state.status === 'ready'
        ? {
            ...state,
            status: 'approved',
            viewChange: state.viewChange
              ? { ...state.viewChange, approvalState: 'approved' }
              : null,
          }
        : state;
    case 'request_changes': {
      if (state.status !== 'ready') return state;
      const affected =
        state.plan?.assignedEmployeeIds.filter(
          (id) =>
            id.includes('engineer') ||
            id.includes('accessibility') ||
            id.includes('test'),
        ) ?? [];
      return {
        ...state,
        status: 'running',
        stageIndex: Math.max(0, (state.plan?.stages.length ?? 2) - 3),
        revision: state.revision + 1,
        viewChange: state.viewChange
          ? {
              ...state.viewChange,
              revision: state.revision + 1,
              approvalState: 'changes_requested',
            }
          : null,
        messages: [
          ...state.messages,
          message(
            state,
            affected[0] ?? 'employee-delivery-director',
            'suggestion',
            `Revision requested: ${action.instruction ?? 'Owner requested changes'}. Only affected specialists were reactivated.`,
          ),
        ],
      };
    }
    case 'reject':
      return state.status === 'ready'
        ? {
            ...state,
            status: 'rejected',
            viewChange: state.viewChange
              ? { ...state.viewChange, approvalState: 'rejected' }
              : null,
          }
        : state;
  }
}

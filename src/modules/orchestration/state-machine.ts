import type {
  ApprovalGate,
  LifecycleState,
  RequestClassification,
} from './contracts';
export type TransitionContext = Readonly<{
  explicitApproval?: ApprovalGate;
  classification?: RequestClassification;
  cancelRequested?: boolean;
  repairAttempts?: number;
}>;
const transitions: Readonly<Record<LifecycleState, readonly LifecycleState[]>> =
  {
    submitted: [
      'classified',
      'awaiting_clarification',
      'cancelled',
      'rejected',
    ],
    classified: ['awaiting_clarification', 'planning', 'cancelled', 'rejected'],
    awaiting_clarification: ['classified', 'planning', 'cancelled', 'rejected'],
    planning: ['awaiting_plan_approval', 'blocked', 'failed', 'cancelled'],
    awaiting_plan_approval: [
      'approved_for_execution',
      'changes_requested',
      'rejected',
      'cancelled',
    ],
    approved_for_execution: ['in_progress', 'cancelled'],
    in_progress: ['blocked', 'under_review', 'testing', 'failed', 'cancelled'],
    blocked: ['in_progress', 'cancelled', 'rejected', 'failed'],
    under_review: [
      'testing',
      'ready_for_owner_review',
      'changes_requested',
      'blocked',
      'cancelled',
    ],
    testing: [
      'repairing',
      'ready_for_owner_review',
      'blocked',
      'failed',
      'cancelled',
    ],
    repairing: ['testing', 'blocked', 'failed', 'cancelled'],
    ready_for_owner_review: [
      'changes_requested',
      'changes_approved',
      'rejected',
      'cancelled',
    ],
    changes_requested: ['in_progress', 'planning', 'cancelled', 'rejected'],
    changes_approved: ['ready_to_merge', 'cancelled'],
    ready_to_merge: ['merged', 'cancelled'],
    merged: ['ready_to_publish'],
    ready_to_publish: ['published', 'cancelled'],
    published: [],
    rejected: [],
    cancelled: [],
    failed: [],
  };
const terminal = new Set<LifecycleState>([
  'published',
  'rejected',
  'cancelled',
  'failed',
]);
export class InvalidTransitionError extends Error {}
export function transition(
  from: LifecycleState,
  to: LifecycleState,
  context: TransitionContext = {},
): LifecycleState {
  if (terminal.has(from))
    throw new InvalidTransitionError(
      `Terminal state ${from} cannot transition`,
    );
  if (context.cancelRequested && to !== 'cancelled')
    throw new InvalidTransitionError('Cancellation prevents new work');
  if (!transitions[from].includes(to))
    throw new InvalidTransitionError(`Invalid transition: ${from} -> ${to}`);
  if (from === 'awaiting_plan_approval' && to === 'approved_for_execution') {
    const required = context.classification?.sensitive
      ? 'gate_2_sensitive_change'
      : 'gate_1_plan';
    if (context.explicitApproval !== required)
      throw new InvalidTransitionError(
        `Explicit ${required === 'gate_2_sensitive_change' ? 'Gate 2 sensitive-change' : 'Gate 1 plan'} approval required`,
      );
  }
  if (
    from === 'changes_approved' &&
    to === 'ready_to_merge' &&
    context.explicitApproval !== 'gate_3_merge'
  )
    throw new InvalidTransitionError('Explicit Gate 3 merge approval required');
  if (
    from === 'ready_to_publish' &&
    to === 'published' &&
    context.explicitApproval !== 'gate_4_production_release'
  )
    throw new InvalidTransitionError(
      'Explicit Gate 4 production approval required',
    );
  if (
    from === 'repairing' &&
    to === 'testing' &&
    (context.repairAttempts ?? 0) > 3
  )
    throw new InvalidTransitionError('Maximum repair attempts exceeded');
  return to;
}
export function validTargets(from: LifecycleState): readonly LifecycleState[] {
  return transitions[from];
}

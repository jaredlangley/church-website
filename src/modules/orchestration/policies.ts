import {
  asId,
  type ApprovalDecision,
  type ApprovalGate,
  type ApprovalRequest,
  type EmployeeId,
  type RepairAttempt,
  type RequestCategory,
  type RequestClassification,
  type TaskId,
} from './contracts';
const core = ['employee-ceo', 'employee-delivery-director'];
const map: Record<RequestCategory, readonly string[]> = {
  public_redesign: [
    ...core,
    'employee-chief-creative-director',
    'employee-product-analyst',
    'employee-ux-engineer',
    'employee-accessibility-specialist',
    'employee-public-website-engineer',
    'employee-playwright-engineer',
  ],
  content_update: [
    ...core,
    'employee-product-analyst',
    'employee-public-website-engineer',
    'employee-accessibility-specialist',
    'employee-unit-test-engineer',
  ],
  new_public_feature: [
    ...core,
    'employee-chief-architect',
    'employee-product-analyst',
    'employee-ux-engineer',
    'employee-public-website-engineer',
    'employee-accessibility-specialist',
    'employee-unit-test-engineer',
    'employee-playwright-engineer',
  ],
  bug_fix: [
    ...core,
    'employee-chief-architect',
    'employee-nextjs-platform-engineer',
    'employee-unit-test-engineer',
    'employee-playwright-engineer',
  ],
  accessibility: [
    ...core,
    'employee-ux-engineer',
    'employee-accessibility-specialist',
    'employee-playwright-engineer',
  ],
  performance: [
    ...core,
    'employee-chief-architect',
    'employee-nextjs-platform-engineer',
    'employee-unit-test-engineer',
  ],
  security: [
    ...core,
    'employee-chief-architect',
    'employee-security-engineer',
    'employee-privacy-engineer',
    'employee-unit-test-engineer',
  ],
  authentication: [
    ...core,
    'employee-chief-architect',
    'employee-identity-engineer',
    'employee-database-engineer',
    'employee-supabase-engineer',
    'employee-security-engineer',
    'employee-privacy-engineer',
    'employee-unit-test-engineer',
    'employee-playwright-engineer',
  ],
  database_rls: [
    ...core,
    'employee-chief-architect',
    'employee-database-engineer',
    'employee-supabase-engineer',
    'employee-security-engineer',
    'employee-unit-test-engineer',
    'employee-release-engineer',
  ],
  administration: [
    ...core,
    'employee-chief-architect',
    'employee-product-analyst',
    'employee-administration-engineer',
    'employee-security-engineer',
    'employee-unit-test-engineer',
  ],
  course_learning: [
    ...core,
    'employee-chief-architect',
    'employee-product-analyst',
    'employee-member-learning-engineer',
    'employee-accessibility-specialist',
    'employee-security-engineer',
    'employee-unit-test-engineer',
  ],
  infrastructure_deployment: [
    ...core,
    'employee-chief-architect',
    'employee-integration-engineer',
    'employee-observability-engineer',
    'employee-release-engineer',
    'employee-security-engineer',
  ],
  documentation: [...core, 'employee-product-analyst'],
  unknown_mixed: [
    ...core,
    'employee-product-analyst',
    'employee-chief-architect',
  ],
};
export const protectedAuthenticationPaths = [
  'supabase/migrations',
  'src/modules/identity',
  'src/app/(auth)',
  'src/lib/supabase',
] as const;
export function routeEmployees(
  category: RequestCategory,
): readonly EmployeeId[] {
  return map[category].map((value) => asId<'Employee'>(value));
}
export function requiredGates(
  classification: RequestClassification,
): readonly ApprovalGate[] {
  return [
    classification.sensitive ? 'gate_2_sensitive_change' : 'gate_1_plan',
    'gate_3_merge',
    'gate_4_production_release',
  ];
}
export function executionPrerequisites(
  category: RequestCategory,
): Readonly<{ allowed: boolean; blocker?: string }> {
  if (category === 'authentication' || category === 'database_rls')
    return {
      allowed: false,
      blocker:
        'Verified Docker, local Supabase, Authentication authorization and RLS are unavailable.',
    };
  return { allowed: true };
}
export function validateDecision(
  request: ApprovalRequest,
  decision: ApprovalDecision,
): void {
  if (request.status !== 'pending')
    throw new Error('Approval request is not pending');
  if (
    request.taskId !== decision.taskId ||
    request.revisionId !== decision.revisionId ||
    request.planId !== decision.planId ||
    request.planVersion !== decision.planVersion ||
    request.gate !== decision.gate
  )
    throw new Error(
      'Approval decision does not match exact task, revision and plan version',
    );
  if (
    decision.decision === 'approve_with_conditions' &&
    !decision.conditions.length
  )
    throw new Error('Conditional approval requires conditions');
}
export class RepairPolicy {
  private readonly attempts: RepairAttempt[] = [];
  record(attempt: RepairAttempt) {
    const count = this.attempts.filter(
      (item) =>
        item.taskId === attempt.taskId &&
        item.failureSignature === attempt.failureSignature,
    ).length;
    if (count >= 3 || attempt.attempt !== count + 1)
      throw new Error(
        'Maximum three ordered repair attempts per failure signature',
      );
    if (
      !attempt.diagnosis ||
      !attempt.assignedEmployeeId ||
      !attempt.evidence.length
    )
      throw new Error(
        'Repair attempt requires diagnosis, assignment and evidence',
      );
    this.attempts.push(attempt);
  }
  canRetry(taskId: TaskId, signature: string) {
    return (
      this.attempts.filter(
        (item) => item.taskId === taskId && item.failureSignature === signature,
      ).length < 3
    );
  }
  list() {
    return [...this.attempts];
  }
}
export function assertProtectedPath(path: string) {
  const normalized = path.replaceAll('\\', '/');
  if (
    protectedAuthenticationPaths.some((prefix) => normalized.startsWith(prefix))
  )
    throw new Error('Paused Authentication and Supabase paths are protected');
}

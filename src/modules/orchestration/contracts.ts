export type Id<T extends string> = string & { readonly __kind: T };
export type RequestId = Id<'Request'>;
export type PlanId = Id<'Plan'>;
export type TaskId = Id<'Task'>;
export type EmployeeId = Id<'Employee'>;
export type RunId = Id<'Run'>;
export type RevisionId = Id<'Revision'>;
export type ChangeSetId = Id<'ChangeSet'>;
export type IsoDateTime = string;
export type RequestCategory =
  | 'public_redesign'
  | 'content_update'
  | 'new_public_feature'
  | 'bug_fix'
  | 'accessibility'
  | 'performance'
  | 'security'
  | 'authentication'
  | 'database_rls'
  | 'administration'
  | 'course_learning'
  | 'infrastructure_deployment'
  | 'documentation'
  | 'unknown_mixed';
export type LifecycleState =
  | 'submitted'
  | 'classified'
  | 'awaiting_clarification'
  | 'planning'
  | 'awaiting_plan_approval'
  | 'approved_for_execution'
  | 'in_progress'
  | 'blocked'
  | 'under_review'
  | 'testing'
  | 'repairing'
  | 'ready_for_owner_review'
  | 'changes_requested'
  | 'changes_approved'
  | 'ready_to_merge'
  | 'merged'
  | 'ready_to_publish'
  | 'published'
  | 'rejected'
  | 'cancelled'
  | 'failed';
export type ApprovalGate =
  | 'gate_1_plan'
  | 'gate_2_sensitive_change'
  | 'gate_3_merge'
  | 'gate_4_production_release';
export type ApprovalDecisionType =
  | 'approve'
  | 'approve_with_conditions'
  | 'request_changes'
  | 'reject'
  | 'cancel';
export type DevelopmentRequest = Readonly<{
  id: RequestId;
  title: string;
  description: string;
  submittedAt: IsoDateTime;
  submittedBy: string;
  state: LifecycleState;
  sensitive: boolean;
}>;
export type RequestClassification = Readonly<{
  requestId: RequestId;
  category: RequestCategory;
  confidence: 'high' | 'medium' | 'low';
  reason: string;
  risks: readonly string[];
  requiresClarification: boolean;
  sensitive: boolean;
}>;
export type OrchestrationPlan = Readonly<{
  id: PlanId;
  requestId: RequestId;
  version: number;
  objective: string;
  scope: readonly string[];
  outOfScope: readonly string[];
  taskIds: readonly TaskId[];
  employeeIds: readonly EmployeeId[];
  dependencies: readonly string[];
  risks: readonly string[];
  approvalGates: readonly ApprovalGate[];
  plannedTests: readonly string[];
  deliverables: readonly string[];
}>;
export type TaskDependency = Readonly<{
  taskId: TaskId;
  dependsOnTaskId: TaskId;
  kind: 'finish_to_start' | 'approval' | 'evidence';
}>;
export type OrchestrationTask = Readonly<{
  id: TaskId;
  requestId: RequestId;
  planId: PlanId;
  title: string;
  state: LifecycleState;
  revisionId: RevisionId;
  dependencies: readonly TaskDependency[];
  sensitive: boolean;
}>;
export type EmployeeAssignment = Readonly<{
  taskId: TaskId;
  employeeId: EmployeeId;
  role: string;
  status: 'assigned' | 'active' | 'idle' | 'blocked' | 'reviewing';
  assignedAt: IsoDateTime;
}>;
export type EmployeeRun = Readonly<{
  id: RunId;
  taskId: TaskId;
  employeeId: EmployeeId;
  providerRunId?: string;
  status:
    'queued' | 'running' | 'completed' | 'failed' | 'cancelled' | 'timed_out';
  startedAt?: IsoDateTime;
  endedAt?: IsoDateTime;
  outputLabel: 'FAKE' | 'REAL';
}>;
export type Message = Readonly<{
  id: string;
  taskId: TaskId;
  employeeId: EmployeeId;
  type:
    'question' | 'decision' | 'review' | 'warning' | 'suggestion' | 'diagnosis';
  body: string;
  createdAt: IsoDateTime;
}>;
export type Handoff = Readonly<{
  id: string;
  taskId: TaskId;
  from: EmployeeId;
  to: EmployeeId;
  summary: string;
  evidenceIds: readonly string[];
  createdAt: IsoDateTime;
}>;
export type ApprovalRequest = Readonly<{
  id: string;
  taskId: TaskId;
  revisionId: RevisionId;
  planId: PlanId;
  planVersion: number;
  gate: ApprovalGate;
  requestedAt: IsoDateTime;
  status: 'pending' | 'decided' | 'cancelled';
}>;
export type ApprovalDecision = Readonly<{
  id: string;
  approvalRequestId: string;
  taskId: TaskId;
  revisionId: RevisionId;
  planId: PlanId;
  planVersion: number;
  gate: ApprovalGate;
  decision: ApprovalDecisionType;
  conditions: readonly string[];
  decidedBy: string;
  decidedAt: IsoDateTime;
}>;
export type ReviewFinding = Readonly<{
  id: string;
  taskId: TaskId;
  discipline:
    'architecture' | 'security' | 'privacy' | 'accessibility' | 'quality';
  severity: 'critical' | 'high' | 'medium' | 'low' | 'informational';
  summary: string;
  status: 'open' | 'resolved' | 'risk_accepted';
}>;
export type TestRun = Readonly<{
  id: string;
  taskId: TaskId;
  revisionId: RevisionId;
  suite: string;
  status: 'queued' | 'running' | 'passed' | 'failed' | 'blocked' | 'cancelled';
  failureSignature?: string;
  evidence: readonly string[];
}>;
export type RepairAttempt = Readonly<{
  id: string;
  taskId: TaskId;
  revisionId: RevisionId;
  failureSignature: string;
  attempt: number;
  diagnosis: string;
  assignedEmployeeId: EmployeeId;
  result: 'passed' | 'failed' | 'cancelled';
  evidence: readonly string[];
}>;
export type Risk = Readonly<{
  id: string;
  taskId: TaskId;
  severity: 'critical' | 'high' | 'medium' | 'low';
  summary: string;
  mitigation: string;
  status: 'open' | 'mitigating' | 'resolved' | 'accepted';
}>;
export type ActivityEvent = Readonly<{
  id: string;
  taskId: TaskId;
  kind:
    | 'state'
    | 'message'
    | 'handoff'
    | 'approval'
    | 'test'
    | 'repair'
    | 'usage'
    | 'audit';
  summary: string;
  createdAt: IsoDateTime;
  simulated: boolean;
}>;
export type UsageRecord = Readonly<{
  id: string;
  taskId: TaskId;
  runId: RunId;
  unit: 'input_token' | 'output_token' | 'second' | 'tool_call';
  quantity: number;
  estimatedCostMinor: number;
  currency: 'ZAR' | 'USD';
  recordedAt: IsoDateTime;
}>;
export type CostBudget = Readonly<{
  taskId: TaskId;
  currency: 'ZAR' | 'USD';
  limitMinor: number;
  warningMinor: number;
  usedMinor: number;
  hardStop: boolean;
}>;
export type ChangeSet = Readonly<{
  id: ChangeSetId;
  taskId: TaskId;
  revisionId: RevisionId;
  summary: string;
  files: readonly {
    path: string;
    action: 'created' | 'modified' | 'deleted';
  }[];
  status: 'draft' | 'reviewing' | 'approved' | 'merged';
}>;
export type Revision = Readonly<{
  id: RevisionId;
  taskId: TaskId;
  number: number;
  instruction: string;
  createdAt: IsoDateTime;
}>;
export type PreviewDeployment = Readonly<{
  id: string;
  changeSetId: ChangeSetId;
  status: 'not_requested' | 'building' | 'ready' | 'failed' | 'expired';
  url?: string;
  providerReference?: string;
}>;
export type GitBranch = Readonly<{
  name: string;
  taskId: TaskId;
  headSha?: string;
  protected: boolean;
}>;
export type PullRequest = Readonly<{
  number: number;
  taskId: TaskId;
  branch: string;
  baseBranch: string;
  status: 'draft' | 'open' | 'merged' | 'closed';
  url?: string;
}>;
export type ExecutionLease = Readonly<{
  id: string;
  taskId: TaskId;
  holder: string;
  acquiredAt: IsoDateTime;
  expiresAt: IsoDateTime;
  status: 'active' | 'released' | 'expired' | 'cancelled';
}>;
export type CancellationState = Readonly<{
  taskId: TaskId;
  requested: boolean;
  requestedAt?: IsoDateTime;
  reason?: string;
  acknowledged: boolean;
}>;
export type TimeoutState = Readonly<{
  taskId: TaskId;
  deadline: IsoDateTime;
  timedOut: boolean;
  timedOutAt?: IsoDateTime;
}>;
export function asId<T extends string>(value: string): Id<T> {
  if (!/^[a-z0-9][a-z0-9-_]{2,127}$/i.test(value))
    throw new Error('Invalid domain identifier');
  return value as Id<T>;
}
export function parseDevelopmentRequest(value: unknown): DevelopmentRequest {
  if (!value || typeof value !== 'object')
    throw new Error('Development request must be an object');
  const item = value as Record<string, unknown>;
  if (
    typeof item.title !== 'string' ||
    item.title.trim().length < 3 ||
    typeof item.description !== 'string' ||
    typeof item.submittedAt !== 'string' ||
    typeof item.submittedBy !== 'string' ||
    typeof item.sensitive !== 'boolean'
  )
    throw new Error('Invalid development request');
  return {
    id: asId<'Request'>(String(item.id)),
    title: item.title.trim(),
    description: item.description.trim(),
    submittedAt: item.submittedAt,
    submittedBy: item.submittedBy,
    state: 'submitted',
    sensitive: item.sensitive,
  };
}

import type * as C from './contracts';
export interface AgentProvider {
  readonly kind: string;
  start(
    run: C.EmployeeRun,
    input: Readonly<{ role: string; task: string }>,
  ): Promise<Readonly<{ runId: string; output: string; simulated: boolean }>>;
  cancel(runId: string): Promise<void>;
}
export interface RoleCatalogue {
  list(): readonly Readonly<{
    id: C.EmployeeId;
    role: string;
    department: string;
    capabilities: readonly string[];
  }>[];
  get(id: C.EmployeeId):
    | Readonly<{
        id: C.EmployeeId;
        role: string;
        department: string;
        capabilities: readonly string[];
      }>
    | undefined;
}
export interface RequestClassifier {
  classify(request: C.DevelopmentRequest): Promise<C.RequestClassification>;
}
export interface EmployeeRouter {
  route(classification: C.RequestClassification): readonly C.EmployeeId[];
}
export interface DeliveryPlanner {
  create(
    request: C.DevelopmentRequest,
    classification: C.RequestClassification,
    employees: readonly C.EmployeeId[],
  ): Promise<C.OrchestrationPlan>;
}
export interface ApprovalGateService {
  required(classification: C.RequestClassification): readonly C.ApprovalGate[];
  decide(request: C.ApprovalRequest, decision: C.ApprovalDecision): void;
}
export interface OrchestrationScheduler {
  enqueue(task: C.OrchestrationTask): Promise<void>;
  cancel(taskId: C.TaskId): Promise<void>;
}
export interface ExecutionLeaseManager {
  acquire(taskId: C.TaskId, holder: string): Promise<C.ExecutionLease>;
  release(leaseId: string): Promise<void>;
}
export interface WorkspaceProvider {
  prepare(
    taskId: C.TaskId,
  ): Promise<Readonly<{ workspaceId: string; simulated: boolean }>>;
  dispose(workspaceId: string): Promise<void>;
}
export interface GitProvider {
  createBranch(branch: C.GitBranch): Promise<C.GitBranch>;
  openPullRequest(taskId: C.TaskId, branch: string): Promise<C.PullRequest>;
  getChangeSet(taskId: C.TaskId): Promise<C.ChangeSet>;
}
export interface TestRunner {
  run(
    task: C.OrchestrationTask,
    revision: C.Revision,
  ): Promise<readonly C.TestRun[]>;
}
export interface RepairController {
  record(attempt: C.RepairAttempt): void;
  canRetry(taskId: C.TaskId, failureSignature: string): boolean;
}
export interface PreviewProvider {
  create(changeSet: C.ChangeSet): Promise<C.PreviewDeployment>;
}
export interface ActivityEventStore {
  append(event: C.ActivityEvent): Promise<void>;
  list(taskId: C.TaskId): Promise<readonly C.ActivityEvent[]>;
}
export interface OrchestrationRepository {
  saveRequest(value: C.DevelopmentRequest): Promise<void>;
  savePlan(value: C.OrchestrationPlan): Promise<void>;
  saveTask(value: C.OrchestrationTask): Promise<void>;
  getTask(id: C.TaskId): Promise<C.OrchestrationTask | undefined>;
}
export interface UsageMeter {
  record(value: C.UsageRecord): Promise<void>;
  total(taskId: C.TaskId): Promise<number>;
}
export interface CostBudgetService {
  check(
    budget: C.CostBudget,
    additionalMinor: number,
  ): Readonly<{ allowed: boolean; remainingMinor: number }>;
}
export interface RedactionService {
  redact(value: string): string;
}
export interface AuditService {
  record(
    event: Readonly<{
      actor: string;
      action: string;
      target: string;
      outcome: string;
      at: C.IsoDateTime;
    }>,
  ): Promise<void>;
}

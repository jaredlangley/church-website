import {
  asId,
  type ActivityEvent,
  type ChangeSet,
  type ChangeSetId,
  type DevelopmentRequest,
  type EmployeeRun,
  type ExecutionLease,
  type GitBranch,
  type OrchestrationPlan,
  type OrchestrationTask,
  type PreviewDeployment,
  type PullRequest,
  type Revision,
  type RunId,
  type TaskId,
  type UsageRecord,
} from './contracts';
import type {
  ActivityEventStore,
  AgentProvider,
  AuditService,
  ExecutionLeaseManager,
  GitProvider,
  OrchestrationRepository,
  PreviewProvider,
  TestRunner,
  UsageMeter,
  WorkspaceProvider,
} from './services';
export const FAKE_NOTICE =
  'FAKE — deterministic in-memory adapter; no network, filesystem, Git, shell or persistence.';
export class FakeAgentProvider implements AgentProvider {
  readonly kind = 'fake';
  async start(
    run: EmployeeRun,
    input: Readonly<{ role: string; task: string }>,
  ) {
    return {
      runId: `fake-${run.id}`,
      output: `${FAKE_NOTICE} ${input.role}: ${input.task}`,
      simulated: true,
    };
  }
  async cancel() {
    return;
  }
}
export class FakeMemoryStore
  implements
    ActivityEventStore,
    OrchestrationRepository,
    UsageMeter,
    AuditService
{
  private requests = new Map<string, DevelopmentRequest>();
  private plans = new Map<string, OrchestrationPlan>();
  private tasks = new Map<string, OrchestrationTask>();
  private events: ActivityEvent[] = [];
  private usage: UsageRecord[] = [];
  private audits: unknown[] = [];
  async append(value: ActivityEvent) {
    this.events.push(value);
  }
  async list(taskId: TaskId) {
    return this.events.filter((item) => item.taskId === taskId);
  }
  async saveRequest(value: DevelopmentRequest) {
    this.requests.set(value.id, value);
  }
  async savePlan(value: OrchestrationPlan) {
    this.plans.set(value.id, value);
  }
  async saveTask(value: OrchestrationTask) {
    this.tasks.set(value.id, value);
  }
  async getTask(id: TaskId) {
    return this.tasks.get(id);
  }
  async record(
    value:
      | UsageRecord
      | Readonly<{
          actor: string;
          action: string;
          target: string;
          outcome: string;
          at: string;
        }>,
  ) {
    if ('taskId' in value) this.usage.push(value);
    else this.audits.push(value);
  }
  async total(taskId: TaskId) {
    return this.usage
      .filter((item) => item.taskId === taskId)
      .reduce((sum, item) => sum + item.estimatedCostMinor, 0);
  }
}
export class FakeExecutionLeaseManager implements ExecutionLeaseManager {
  private count = 0;
  async acquire(taskId: TaskId, holder: string): Promise<ExecutionLease> {
    this.count++;
    return {
      id: `fake-lease-${this.count}`,
      taskId,
      holder,
      acquiredAt: '2030-01-01T00:00:00.000Z',
      expiresAt: '2030-01-01T00:05:00.000Z',
      status: 'active',
    };
  }
  async release() {
    return;
  }
}
export class FakeWorkspaceProvider implements WorkspaceProvider {
  async prepare(taskId: TaskId) {
    return { workspaceId: `fake-workspace-${taskId}`, simulated: true };
  }
  async dispose() {
    return;
  }
}
export class FakeGitProvider implements GitProvider {
  async createBranch(branch: GitBranch) {
    return { ...branch, name: `fake-not-created/${branch.taskId}` };
  }
  async openPullRequest(taskId: TaskId): Promise<PullRequest> {
    return {
      number: 0,
      taskId,
      branch: `fake-not-created/${taskId}`,
      baseBranch: 'main',
      status: 'draft',
    };
  }
  async getChangeSet(taskId: TaskId): Promise<ChangeSet> {
    return {
      id: asId<'ChangeSet'>(`fake-change-${taskId}`) as ChangeSetId,
      taskId,
      revisionId: asId<'Revision'>('fake-revision-1'),
      summary: FAKE_NOTICE,
      files: [],
      status: 'draft',
    };
  }
}
export class FakeTestRunner implements TestRunner {
  async run(task: OrchestrationTask, revision: Revision) {
    return [
      {
        id: `fake-test-${task.id}`,
        taskId: task.id,
        revisionId: revision.id,
        suite: 'simulated-unit',
        status: 'passed' as const,
        evidence: [FAKE_NOTICE],
      },
    ];
  }
}
export class FakePreviewProvider implements PreviewProvider {
  async create(changeSet: ChangeSet): Promise<PreviewDeployment> {
    return {
      id: `fake-preview-${changeSet.id}`,
      changeSetId: changeSet.id,
      status: 'not_requested',
    };
  }
}
export function fakeRun(taskId: TaskId): EmployeeRun {
  return {
    id: asId<'Run'>('fake-run-001') as RunId,
    taskId,
    employeeId: asId<'Employee'>('employee-ceo'),
    status: 'queued',
    outputLabel: 'FAKE',
  };
}

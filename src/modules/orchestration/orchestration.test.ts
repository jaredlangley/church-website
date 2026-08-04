import { describe, expect, it, vi } from 'vitest';
import {
  asId,
  FakeAgentProvider,
  FakeExecutionLeaseManager,
  FakeGitProvider,
  FakeMemoryStore,
  FakePreviewProvider,
  FakeTestRunner,
  FakeWorkspaceProvider,
  fakeRun,
  InvalidTransitionError,
  parseDevelopmentRequest,
  RepairPolicy,
  requiredGates,
  routeEmployees,
  executionPrerequisites,
  assertProtectedPath,
  transition,
  validTargets,
  validateDecision,
  type ApprovalDecision,
  type ApprovalRequest,
  type LifecycleState,
  type RepairAttempt,
  type RequestClassification,
} from '.';
const allStates: readonly LifecycleState[] = [
  'submitted',
  'classified',
  'awaiting_clarification',
  'planning',
  'awaiting_plan_approval',
  'approved_for_execution',
  'in_progress',
  'blocked',
  'under_review',
  'testing',
  'repairing',
  'ready_for_owner_review',
  'changes_requested',
  'changes_approved',
  'ready_to_merge',
  'merged',
  'ready_to_publish',
  'published',
  'rejected',
  'cancelled',
  'failed',
];
const classification = (sensitive = false): RequestClassification => ({
  requestId: asId<'Request'>('request-001'),
  category: sensitive ? 'security' : 'documentation',
  confidence: 'high',
  reason: 'deterministic',
  risks: [],
  requiresClarification: false,
  sensitive,
});
describe('orchestration lifecycle', () => {
  for (const from of allStates)
    for (const to of allStates) {
      const valid = validTargets(from).includes(to);
      it(`${valid ? 'allows' : 'rejects'} ${from} -> ${to}`, () => {
        const context = {
          classification: classification(false),
          explicitApproval: (from === 'awaiting_plan_approval'
            ? 'gate_1_plan'
            : from === 'changes_approved'
              ? 'gate_3_merge'
              : from === 'ready_to_publish'
                ? 'gate_4_production_release'
                : undefined) as never,
          repairAttempts: 1,
        };
        if (valid) expect(transition(from, to, context)).toBe(to);
        else
          expect(() => transition(from, to, context)).toThrow(
            InvalidTransitionError,
          );
      });
    }
  it('never treats silence as approval', () =>
    expect(() =>
      transition('awaiting_plan_approval', 'approved_for_execution', {
        classification: classification(),
      }),
    ).toThrow(/explicit/i));
  it('requires Gate 2 for sensitive execution', () => {
    expect(() =>
      transition('awaiting_plan_approval', 'approved_for_execution', {
        classification: classification(true),
        explicitApproval: 'gate_1_plan',
      }),
    ).toThrow(/Gate 2/i);
    expect(
      transition('awaiting_plan_approval', 'approved_for_execution', {
        classification: classification(true),
        explicitApproval: 'gate_2_sensitive_change',
      }),
    ).toBe('approved_for_execution');
  });
  it('keeps merge and publish separate with explicit gates', () => {
    expect(() => transition('changes_approved', 'ready_to_merge')).toThrow(
      /Gate 3/i,
    );
    expect(
      transition('changes_approved', 'ready_to_merge', {
        explicitApproval: 'gate_3_merge',
      }),
    ).toBe('ready_to_merge');
    expect(() => transition('ready_to_publish', 'published')).toThrow(
      /Gate 4/i,
    );
    expect(
      transition('ready_to_publish', 'published', {
        explicitApproval: 'gate_4_production_release',
      }),
    ).toBe('published');
  });
  it('protects terminal states and cancellation', () => {
    for (const state of [
      'published',
      'rejected',
      'cancelled',
      'failed',
    ] as const)
      expect(() => transition(state, 'in_progress')).toThrow(/Terminal/);
    expect(() =>
      transition('in_progress', 'testing', { cancelRequested: true }),
    ).toThrow(/Cancellation/);
  });
});
describe('routing and prerequisites', () => {
  for (const category of [
    'public_redesign',
    'content_update',
    'new_public_feature',
    'bug_fix',
    'accessibility',
    'performance',
    'security',
    'authentication',
    'database_rls',
    'administration',
    'course_learning',
    'infrastructure_deployment',
    'documentation',
    'unknown_mixed',
  ] as const)
    it(`routes ${category}`, () => {
      const ids = routeEmployees(category);
      expect(ids).toContain('employee-ceo');
      expect(new Set(ids).size).toBe(ids.length);
    });
  it('routes unknown work to clarification roles only', () =>
    expect(routeEmployees('unknown_mixed')).toEqual([
      'employee-ceo',
      'employee-delivery-director',
      'employee-product-analyst',
      'employee-chief-architect',
    ]));
  it('blocks authentication and database execution prerequisites', () => {
    expect(executionPrerequisites('authentication').allowed).toBe(false);
    expect(executionPrerequisites('database_rls').allowed).toBe(false);
  });
  it('protects paused Authentication paths', () => {
    for (const path of [
      'supabase/migrations/001.sql',
      'src/modules/identity/index.ts',
      'src/app/(auth)/login/page.tsx',
      'src/lib/supabase/server.ts',
    ])
      expect(() => assertProtectedPath(path)).toThrow(/protected/);
    expect(() =>
      assertProtectedPath('src/modules/orchestration/index.ts'),
    ).not.toThrow();
  });
});
describe('approval and repair policies', () => {
  const request: ApprovalRequest = {
    id: 'approval-1',
    taskId: asId<'Task'>('task-001'),
    revisionId: asId<'Revision'>('revision-001'),
    planId: asId<'Plan'>('plan-001'),
    planVersion: 2,
    gate: 'gate_1_plan',
    requestedAt: '2030-01-01T00:00:00Z',
    status: 'pending',
  };
  const decision: ApprovalDecision = {
    id: 'decision-1',
    approvalRequestId: 'approval-1',
    taskId: request.taskId,
    revisionId: request.revisionId,
    planId: request.planId,
    planVersion: 2,
    gate: 'gate_1_plan',
    decision: 'approve',
    conditions: [],
    decidedBy: 'owner',
    decidedAt: '2030-01-01T00:01:00Z',
  };
  it('supports all four gates', () => {
    expect(requiredGates(classification(false))).toEqual([
      'gate_1_plan',
      'gate_3_merge',
      'gate_4_production_release',
    ]);
    expect(requiredGates(classification(true))[0]).toBe(
      'gate_2_sensitive_change',
    );
  });
  it('binds decisions to exact task revision plan and version', () => {
    expect(() => validateDecision(request, decision)).not.toThrow();
    expect(() =>
      validateDecision(request, { ...decision, planVersion: 3 }),
    ).toThrow(/exact task/);
  });
  it('requires conditions for conditional approval', () =>
    expect(() =>
      validateDecision(request, {
        ...decision,
        decision: 'approve_with_conditions',
      }),
    ).toThrow(/conditions/));
  it('enforces three diagnosed evidenced attempts', () => {
    const policy = new RepairPolicy();
    for (let attempt = 1; attempt <= 3; attempt++) {
      const value: RepairAttempt = {
        id: `repair-${attempt}`,
        taskId: request.taskId,
        revisionId: request.revisionId,
        failureSignature: 'lint:A',
        attempt,
        diagnosis: 'Deterministic diagnosis',
        assignedEmployeeId: asId<'Employee'>('employee-unit-test-engineer'),
        result: 'failed',
        evidence: ['failure output retained'],
      };
      policy.record(value);
    }
    expect(policy.canRetry(request.taskId, 'lint:A')).toBe(false);
    expect(() =>
      policy.record({ ...policy.list()[2]!, id: 'repair-4', attempt: 4 }),
    ).toThrow(/Maximum three/);
  });
});
describe('contracts and deterministic fake adapters', () => {
  const taskId = asId<'Task'>('task-001');
  it('validates external request input', () =>
    expect(
      parseDevelopmentRequest({
        id: 'request-001',
        title: 'Document architecture',
        description: 'Stage B foundation',
        submittedAt: '2030-01-01T00:00:00Z',
        submittedBy: 'owner',
        sensitive: false,
      }).state,
    ).toBe('submitted'));
  it('produces deterministic fake outputs without network', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const provider = new FakeAgentProvider();
    const run = fakeRun(taskId);
    expect(
      await provider.start(run, { role: 'Architect', task: 'Plan only' }),
    ).toEqual(
      await provider.start(run, { role: 'Architect', task: 'Plan only' }),
    );
    const workspace = new FakeWorkspaceProvider();
    expect(await workspace.prepare(taskId)).toEqual(
      await workspace.prepare(taskId),
    );
    const lease = new FakeExecutionLeaseManager();
    expect((await lease.acquire(taskId, 'test')).status).toBe('active');
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it('never creates real Git or previews', async () => {
    const git = new FakeGitProvider();
    const branch = await git.createBranch({
      name: 'requested',
      taskId,
      protected: false,
    });
    expect(branch.name).toContain('fake-not-created');
    const change = await git.getChangeSet(taskId);
    expect(change.files).toEqual([]);
    const preview = await new FakePreviewProvider().create(change);
    expect(preview.status).toBe('not_requested');
    expect(preview.url).toBeUndefined();
  });
  it('keeps memory and tests process-local and fake', async () => {
    const storeA = new FakeMemoryStore();
    const storeB = new FakeMemoryStore();
    expect(await storeB.getTask(taskId)).toBeUndefined();
    const task = {
      id: taskId,
      requestId: asId<'Request'>('request-001'),
      planId: asId<'Plan'>('plan-001'),
      title: 'Fake task',
      state: 'testing' as const,
      revisionId: asId<'Revision'>('revision-001'),
      dependencies: [],
      sensitive: false,
    };
    const runs = await new FakeTestRunner().run(task, {
      id: task.revisionId,
      taskId,
      number: 1,
      instruction: 'fake',
      createdAt: '2030-01-01T00:00:00Z',
    });
    expect(runs[0]?.evidence[0]).toMatch(/^FAKE/);
    expect(await storeA.getTask(taskId)).toBeUndefined();
  });
});

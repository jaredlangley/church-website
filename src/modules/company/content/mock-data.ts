import { employees } from './employees';
import type {
  ActivityEvent,
  Approval,
  CompanyMemory,
  CompanyOverview,
  Conversation,
  Task,
  TimelineEvent,
  TimelineStage,
} from '../types';

const stages: readonly TimelineStage[] = [
  'CEO acceptance',
  'Delivery planning',
  'Architecture review',
  'Engineering',
  'QA',
  'Security review',
  'Final approval',
];
const actors = [
  'CEO',
  'AI Delivery Director',
  'AI Chief Architect',
  'Next.js Platform Engineer',
  'Unit & Integration Test Engineer',
  'Application Security Engineer',
  'Human Owner',
];

export const conversations: readonly Conversation[] = employees.flatMap(
  (employee, employeeIndex) =>
    (
      [
        'message_received',
        'message_sent',
        'handoff',
        'decision',
        'review_comment',
      ] as const
    ).map((kind, index) => ({
      id: `${employee.id}-${kind}`,
      employeeId: employee.id,
      kind,
      timestamp: new Date(
        Date.UTC(2026, 7, 3, 8 + employeeIndex, index * 5),
      ).toISOString(),
      counterpart: actors[index]!,
      subject: kind.replaceAll('_', ' '),
      summary: `${employee.role} recorded a simulated ${kind.replaceAll('_', ' ')} for prototype review.`,
      simulated: true,
    })),
);

const timeline = (
  taskId: string,
  completedThrough: number,
): readonly TimelineEvent[] =>
  stages.map((stage, index) => ({
    id: `${taskId}-timeline-${index}`,
    stage,
    timestamp: new Date(Date.UTC(2026, 7, 3, 7 + index, 15)).toISOString(),
    employee: actors[index]!,
    action: `${stage} checkpoint`,
    result:
      index <= completedThrough
        ? 'Prototype evidence recorded.'
        : 'Awaiting simulated workflow progression.',
    status:
      index < completedThrough
        ? 'complete'
        : index === completedThrough
          ? 'current'
          : 'upcoming',
  }));

export const tasks: readonly Task[] = [
  {
    id: 'console-stage-a',
    title: 'AI Company Console — Stage A',
    objective:
      'Deliver a local, visibly simulated company operations prototype.',
    ownerEmployeeId: 'employee-delivery-director',
    departmentId: 'executive',
    status: 'in_progress',
    progress: 68,
    priority: 'high',
    currentStep: 'Engineering the approved static prototype',
    acceptanceCriteria: [
      'All company routes render from typed static data',
      'Simulation is unmistakable',
      'No external integrations are called',
    ],
    timeline: timeline('console-stage-a', 3),
    messages: conversations.slice(0, 5),
    findings: [
      {
        id: 'finding-1',
        discipline: 'security',
        severity: 'informational',
        title: 'Prototype is not authenticated',
        summary: 'Local-only UI must never be represented as secure.',
        status: 'accepted_for_prototype',
      },
    ],
    tests: [
      {
        id: 'test-1',
        suite: 'Static repository',
        result: 'passed',
        summary: 'Schema invariants pass.',
        durationSeconds: 1.2,
      },
    ],
    risks: [
      {
        id: 'risk-1',
        severity: 'high',
        title: 'Prototype mistaken for live orchestration',
        mitigation:
          'Persistent simulated-data labeling throughout the console.',
        status: 'mitigating',
      },
    ],
  },
  {
    id: 'public-site',
    title: 'Public Church Website',
    objective: 'Create a premium, accessible public experience.',
    ownerEmployeeId: 'employee-public-website-engineer',
    departmentId: 'application',
    status: 'completed',
    progress: 100,
    priority: 'normal',
    currentStep: 'Awaiting content approval',
    acceptanceCriteria: ['Static public pages complete'],
    timeline: timeline('public-site', 6),
    messages: conversations.slice(5, 10),
    findings: [],
    tests: [
      {
        id: 'test-2',
        suite: 'Public website',
        result: 'passed',
        summary: 'Quality gates passed.',
        durationSeconds: 4.8,
      },
    ],
    risks: [],
  },
  {
    id: 'authentication',
    title: 'Authentication Module',
    objective: 'Provide secure member identity flows after local verification.',
    ownerEmployeeId: 'employee-identity-engineer',
    departmentId: 'data',
    status: 'blocked',
    progress: 42,
    priority: 'critical',
    currentStep: 'Paused pending Docker and Supabase verification',
    acceptanceCriteria: ['Local Supabase verification available'],
    timeline: timeline('authentication', 2),
    messages: conversations.slice(10, 15),
    findings: [
      {
        id: 'finding-2',
        discipline: 'security',
        severity: 'high',
        title: 'Verification unavailable',
        summary:
          'Authentication remains paused until local infrastructure is available.',
        status: 'open',
      },
    ],
    tests: [
      {
        id: 'test-3',
        suite: 'Supabase integration',
        result: 'blocked',
        summary: 'Docker unavailable.',
      },
    ],
    risks: [
      {
        id: 'risk-2',
        severity: 'high',
        title: 'Unverified authorization policies',
        mitigation: 'Do not resume or modify authentication work.',
        status: 'open',
      },
    ],
  },
];

export const approvals: readonly Approval[] = [
  {
    id: 'approval-stage-a',
    taskId: 'console-stage-a',
    gate: 'merge',
    title: 'Stage A prototype review',
    requestedBy: 'AI Delivery Director',
    requestedAt: '2026-08-03T14:15:00.000Z',
    impact: 'Approve the local prototype for owner review only.',
    status: 'pending',
    simulated: true,
  },
];
export const activity: readonly ActivityEvent[] = conversations
  .slice(0, 10)
  .map((item, index) => ({
    id: `activity-${index}`,
    timestamp: item.timestamp,
    employee: employees[index]?.role ?? 'AI Company',
    action: item.subject,
    result: item.summary,
    category: index % 2 ? 'review' : 'handoff',
    simulated: true,
  }));
export const memory: CompanyMemory = {
  currentProjects: [
    {
      id: 'm1',
      title: 'AI Company Console',
      summary: 'Local Stage A prototype in progress.',
      metadata: 'Current · 68%',
    },
  ],
  completedProjects: [
    {
      id: 'm2',
      title: 'Public Church Website',
      summary: 'Static public experience completed for local review.',
      metadata: 'Completed',
    },
  ],
  architectureDecisions: [
    {
      id: 'm3',
      title: 'ADR-003: Static prototype repositories',
      summary: 'Use immutable typed data behind repository interfaces.',
      metadata: 'Accepted',
    },
  ],
  lessonsLearned: [
    {
      id: 'm4',
      title: 'Make simulation explicit',
      summary:
        'Prototype activity must never resemble verified live execution.',
      metadata: 'Feature 3',
    },
  ],
  previousBugs: [
    {
      id: 'm5',
      title: 'Mobile navigation focus regression',
      summary: 'Focus visibility was restored and regression-tested.',
      metadata: 'Resolved',
    },
  ],
  employeePerformance: [
    {
      id: 'm6',
      title: 'Company review throughput',
      summary: 'Mock metric: 94% review pass rate.',
      metadata: 'Simulated metric',
    },
  ],
  companyKnowledge: [
    {
      id: 'm7',
      title: 'Governing documents',
      summary:
        'PROJECT_PLAN.md, PROJECT_RULES.md and AI_COMPANY.md govern all work.',
      metadata: 'Authoritative',
    },
  ],
};
export const overview: CompanyOverview = {
  currentRequest: 'Implement Feature 3 Stage A locally with typed mock data.',
  executiveSummary:
    'The simulated company is delivering the owner console prototype. Authentication remains paused and all integrations remain disconnected.',
  overallProgress: 68,
  tasks,
  approvals,
  risks: tasks.flatMap((t) => t.risks),
  testResults: tasks.flatMap((t) => t.tests),
  recentActivity: activity,
};

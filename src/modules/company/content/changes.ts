import type { ChangeRecord, TimelineEvent, TimelineStage } from '../types';
const stages: readonly TimelineStage[] = [
  'CEO acceptance',
  'Delivery planning',
  'Architecture review',
  'Engineering',
  'QA',
  'Security review',
  'Final approval',
];
const people = [
  'CEO',
  'AI Delivery Director',
  'AI Chief Architect',
  'Public Website Engineer',
  'Unit & Integration Test Engineer',
  'Application Security Engineer',
  'Human Owner',
];
const timeline = (id: string, date: string): readonly TimelineEvent[] =>
  stages.map((stage, index) => ({
    id: `${id}-event-${index}`,
    stage,
    timestamp: new Date(
      new Date(date).getTime() + index * 600000,
    ).toISOString(),
    employee: people[index]!,
    action: `${stage} recorded`,
    result:
      index < 6 ? 'Simulated evidence complete.' : 'Awaiting owner decision.',
    status: index < 6 ? 'complete' : index === 6 ? 'current' : 'upcoming',
  }));
const make = (
  seed: Omit<
    ChangeRecord,
    | 'files'
    | 'tests'
    | 'timeline'
    | 'conversations'
    | 'approvalHistory'
    | 'risks'
    | 'previewRoutes'
  > & { fileCount: number },
): ChangeRecord => {
  const { fileCount, ...base } = seed;
  return {
    ...base,
    files: Array.from(
      { length: fileCount },
      (_, i) =>
        ({
          path:
            i === 0
              ? 'src/app/(public)/page.tsx'
              : `src/components/ui/Change${i}.tsx`,
          action: i === fileCount - 1 && fileCount > 3 ? 'created' : 'modified',
          summary: 'Simulated presentation update.',
        }) as const,
    ),
    tests: [
      {
        id: `${seed.id}-unit`,
        suite: 'Vitest',
        result: 'passed',
        summary: '25 simulated checks passed.',
      },
      {
        id: `${seed.id}-build`,
        suite: 'Production build',
        result: seed.id === 'auth-pause' ? 'blocked' : 'passed',
        summary:
          seed.id === 'auth-pause'
            ? 'Local Docker unavailable.'
            : 'Static build verified.',
      },
    ],
    timeline: timeline(seed.id, seed.occurredAt),
    risks: [
      {
        id: `${seed.id}-risk`,
        severity: 'low',
        title: 'Prototype evidence only',
        mitigation: 'Validate against a real branch in Stage B.',
        status: 'open',
      },
    ],
    conversations: [
      {
        id: `${seed.id}-conversation`,
        employeeId: seed.employeeIds[0]!,
        kind: 'handoff',
        timestamp: seed.occurredAt,
        counterpart: 'AI Delivery Director',
        subject: 'Review handoff',
        summary: 'Simulated change prepared for owner review.',
        simulated: true,
      },
    ],
    approvalHistory: [
      {
        id: `${seed.id}-approval`,
        timestamp: seed.occurredAt,
        employee: 'AI Delivery Director',
        action: 'Requested owner review',
        result: 'Pending simulated decision.',
        category: 'approval',
        simulated: true,
      },
    ],
    previewRoutes: ['/', '/about', '/plan-your-visit', '/sermons', '/events'],
  };
};
export const changes: readonly ChangeRecord[] = [
  make({
    id: 'home-premium-redesign',
    title: 'Premium Home page redesign',
    description: 'A cinematic, editorial first impression for Ecclesia.',
    featureRequest: 'Redesign the Home page to feel like Apple meets Hillsong.',
    status: 'ready_for_owner_review',
    occurredAt: '2026-08-04T08:45:00+02:00',
    employeeIds: [
      'employee-chief-creative-director',
      'employee-public-website-engineer',
      'employee-accessibility-specialist',
    ],
    fileCount: 3,
    securityImpact:
      'No authentication, authorization or data boundaries changed.',
    accessibilityImpact:
      'Semantic hierarchy, focus visibility and responsive reading order reviewed.',
    performanceImpact:
      'Existing optimized imagery reused; no client runtime added.',
    previewAvailable: true,
    approvalStatus: 'pending',
    executiveSummary:
      'The public Home page now uses cinematic storytelling while retaining typed static content.',
    businessObjective:
      'Increase visitor confidence and make the first-visit path immediately clear.',
    beforeSummary: 'A conventional sequence of reusable listing cards.',
    afterSummary:
      'An editorial hero, story, ministry, sermon, event and visit narrative.',
    changes: [
      'Introduced a full-viewport welcome hero',
      'Elevated service information',
      'Reframed ministries and messages as editorial pathways',
    ],
    departmentIds: [
      'executive',
      'product',
      'application',
      'quality',
      'security',
    ],
  }),
  make({
    id: 'local-orchestration-controller',
    title: 'Local orchestration controller',
    description: 'An ephemeral nine-stage Owner request simulation.',
    featureRequest: 'Make the Owner request box demonstrate company workflow.',
    status: 'changes_approved',
    occurredAt: '2026-08-03T19:32:00+02:00',
    employeeIds: [
      'employee-delivery-director',
      'employee-nextjs-platform-engineer',
      'employee-unit-test-engineer',
    ],
    fileCount: 4,
    securityImpact: 'No network calls, persistence or privileged execution.',
    accessibilityImpact: 'Live regions and native controls included.',
    performanceImpact: 'Small client-only state machine scoped to the console.',
    previewAvailable: true,
    approvalStatus: 'approved',
    executiveSummary:
      'Owner requests now progress through a clearly simulated browser-only workflow.',
    businessObjective:
      'Demonstrate future orchestration without implying real agent execution.',
    beforeSummary: 'The Owner request box had no behavior.',
    afterSummary:
      'The box drives a temporary staged workflow with local decisions.',
    changes: [
      'Added ephemeral state controller',
      'Added nine workflow stages',
      'Added pause and decision controls',
    ],
    departmentIds: ['executive', 'platform', 'quality'],
  }),
  make({
    id: 'company-console-stage-a',
    title: 'AI Company Console Stage A',
    description: 'Premium static company operations prototype.',
    featureRequest: 'Create the local AI Company owner console.',
    status: 'changes_approved',
    occurredAt: '2026-08-03T14:15:00+02:00',
    employeeIds: [
      'employee-delivery-director',
      'employee-ux-engineer',
      'employee-nextjs-platform-engineer',
    ],
    fileCount: 18,
    securityImpact:
      'Explicitly unauthenticated; local-only restriction remains.',
    accessibilityImpact:
      'Keyboard focus, reduced motion and semantic structures included.',
    performanceImpact:
      'All routes statically generated from typed repositories.',
    previewAvailable: true,
    approvalStatus: 'approved',
    executiveSummary:
      'The owner can inspect simulated tasks, employees, memory and approvals.',
    businessObjective:
      'Make software delivery governance visible before real integration.',
    beforeSummary: 'No company operations interface existed.',
    afterSummary: 'A cohesive command centre with detailed operational views.',
    changes: [
      'Created company route group',
      'Created typed mock repositories',
      'Created employee and task detail views',
    ],
    departmentIds: ['executive', 'product', 'platform', 'quality'],
  }),
  make({
    id: 'auth-pause',
    title: 'Authentication implementation pause',
    description: 'Authentication retained but paused pending verification.',
    featureRequest: 'Preserve authentication work until Docker is available.',
    status: 'draft',
    occurredAt: '2026-08-02T10:00:00+02:00',
    employeeIds: ['employee-identity-engineer'],
    fileCount: 2,
    securityImpact: 'Unverified authentication remains intentionally inactive.',
    accessibilityImpact: 'No public interface impact.',
    performanceImpact: 'No runtime impact.',
    previewAvailable: false,
    approvalStatus: 'pending',
    executiveSummary: 'Existing work is preserved without modification.',
    businessObjective: 'Prevent unverified security behavior from progressing.',
    beforeSummary: 'Authentication verification was expected locally.',
    afterSummary: 'Work is paused pending Docker and Supabase availability.',
    changes: ['Preserved migrations', 'Recorded verification blocker'],
    departmentIds: ['data', 'security'],
  }),
];

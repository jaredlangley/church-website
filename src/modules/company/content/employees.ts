import type { Employee, EmployeeStatus } from '../types';

type Seed = readonly [
  string,
  string,
  string,
  string,
  string,
  readonly string[],
];
const seeds: readonly Seed[] = [
  [
    'ceo',
    'CEO',
    'Executive Office',
    'executive',
    'Lead the AI software company while preserving human authority.',
    [
      'Classify requests',
      'Activate required departments',
      'Prepare executive reports',
    ],
  ],
  [
    'chief-architect',
    'AI Chief Architect',
    'Executive Office',
    'executive',
    'Preserve modular architecture and trust boundaries.',
    ['Review architecture', 'Protect module boundaries', 'Recommend ADRs'],
  ],
  [
    'chief-creative-director',
    'Chief Creative Director',
    'Executive Office',
    'executive',
    'Direct memorable, accessible and premium public experiences.',
    [
      'Set creative direction',
      'Review visual storytelling',
      'Protect brand expression',
    ],
  ],
  [
    'delivery-director',
    'AI Delivery Director',
    'Executive Office',
    'executive',
    'Coordinate approved work from intake through human review.',
    ['Plan delivery', 'Sequence work', 'Route approvals'],
  ],
  [
    'product-analyst',
    'Product Analyst',
    'Product & Experience',
    'product',
    'Translate approved needs into precise testable requirements.',
    ['Define journeys', 'Write acceptance criteria', 'Escalate decisions'],
  ],
  [
    'ux-engineer',
    'UX/UI Engineer',
    'Product & Experience',
    'product',
    'Design coherent, responsive and inclusive interfaces.',
    [
      'Design interaction patterns',
      'Maintain UI consistency',
      'Specify responsive states',
    ],
  ],
  [
    'accessibility-specialist',
    'Accessibility Specialist',
    'Product & Experience',
    'product',
    'Ensure WCAG 2.2 AA usability across critical flows.',
    ['Review semantics', 'Test keyboard and focus', 'Record findings'],
  ],
  [
    'public-website-engineer',
    'Public Website Engineer',
    'Application Engineering',
    'application',
    'Build approved public church content experiences.',
    [
      'Build public pages',
      'Protect public visibility',
      'Maintain SEO and performance',
    ],
  ],
  [
    'member-learning-engineer',
    'Member Learning Engineer',
    'Application Engineering',
    'application',
    'Build secure member learning journeys.',
    [
      'Implement learning flows',
      'Protect member resources',
      'Test cross-user denial',
    ],
  ],
  [
    'administration-engineer',
    'Administration Engineer',
    'Application Engineering',
    'application',
    'Build deliberate and audited management workflows.',
    [
      'Build admin tools',
      'Restrict privileged operations',
      'Coordinate authorization',
    ],
  ],
  [
    'nextjs-platform-engineer',
    'Next.js Platform Engineer',
    'Architecture & Platform',
    'platform',
    'Maintain server-first Next.js patterns and caching safety.',
    [
      'Maintain App Router',
      'Protect server boundaries',
      'Review framework patterns',
    ],
  ],
  [
    'integration-engineer',
    'Integration Engineer',
    'Architecture & Platform',
    'platform',
    'Maintain minimal safe contracts between modules and services.',
    ['Define adapters', 'Validate failures', 'Prevent hidden coupling'],
  ],
  [
    'database-engineer',
    'Database Engineer',
    'Data, Supabase & Identity',
    'data',
    'Protect PostgreSQL integrity through reviewed migrations.',
    ['Design constraints', 'Rehearse migrations', 'Review query integrity'],
  ],
  [
    'identity-engineer',
    'Identity Engineer',
    'Data, Supabase & Identity',
    'data',
    'Implement secure identity and authorization lifecycle.',
    ['Protect sessions', 'Enforce account status', 'Audit role changes'],
  ],
  [
    'supabase-engineer',
    'Supabase/RLS Engineer',
    'Data, Supabase & Identity',
    'data',
    'Enforce deny-by-default database and Storage policies.',
    ['Design RLS', 'Protect Storage', 'Test role isolation'],
  ],
  [
    'security-engineer',
    'Application Security Engineer',
    'Security & Privacy',
    'security',
    'Independently assess application security and abuse cases.',
    [
      'Maintain threat model',
      'Review sensitive boundaries',
      'Escalate findings',
    ],
  ],
  [
    'privacy-engineer',
    'Privacy Analyst',
    'Security & Privacy',
    'security',
    'Minimize and govern personal and sensitive information.',
    [
      'Review data flows',
      'Define minimization',
      'Escalate retention decisions',
    ],
  ],
  [
    'unit-test-engineer',
    'Unit & Integration Test Engineer',
    'Quality Engineering',
    'quality',
    'Produce deterministic evidence for domain and integration behavior.',
    ['Write unit tests', 'Test failure paths', 'Report evidence'],
  ],
  [
    'playwright-engineer',
    'Playwright Engineer',
    'Quality Engineering',
    'quality',
    'Verify critical journeys in real browser environments.',
    [
      'Test browser journeys',
      'Verify accessibility',
      'Capture reproducible evidence',
    ],
  ],
  [
    'observability-engineer',
    'Observability & Recovery Engineer',
    'Operations & Release',
    'operations',
    'Make the system measurable, supportable and recoverable.',
    ['Design safe logs', 'Plan recovery', 'Monitor operational risks'],
  ],
  [
    'release-engineer',
    'Environment & Release Engineer',
    'Operations & Release',
    'operations',
    'Prepare controlled, reversible releases.',
    ['Prepare releases', 'Verify environment separation', 'Plan rollback'],
  ],
];

const statuses: readonly EmployeeStatus[] = [
  'active',
  'reviewing',
  'idle',
  'blocked',
];

export const employees: readonly Employee[] = Object.freeze(
  seeds.map(
    (
      [slug, role, departmentName, departmentId, mission, responsibilities],
      index,
    ) => {
      const active = index < 9;
      const status =
        index === 12 || index === 13 || index === 14
          ? 'blocked'
          : statuses[index % statuses.length]!;
      return {
        id: `employee-${slug}`,
        slug,
        name: role,
        role,
        departmentId,
        mission,
        responsibilities,
        sourcePath:
          slug === 'ceo'
            ? 'ai/CEO.md'
            : `ai/${departmentName === 'Executive Office' ? 'executives' : 'departments'}/${slug}.md`,
        status,
        currentAssignment: active
          ? {
              id: `assignment-${slug}`,
              title:
                index < 4
                  ? 'Direct Stage A prototype'
                  : 'Review console workflow',
              project: 'AI Company Console',
              status:
                status === 'blocked'
                  ? 'blocked'
                  : status === 'reviewing'
                    ? 'under_review'
                    : 'in_progress',
            }
          : null,
        previousAssignments: [
          {
            id: `previous-${slug}`,
            title: 'Foundation review',
            project: 'Church Platform Foundation',
            status: 'completed',
          },
        ],
        assignedProjects: active
          ? ['AI Company Console', 'Church Platform Foundation']
          : ['Church Platform Foundation'],
        performance: {
          tasksCompleted: 8 + index,
          reviewPassRate: 88 + (index % 10),
          handoffsCompleted: 4 + (index % 7),
          averageCycleHours: 3.5 + (index % 5),
        },
      } satisfies Employee;
    },
  ),
);

import type { RequestCategory, SimulationPlan } from './types';
const core = ['employee-ceo', 'employee-delivery-director'];
const routes: Record<RequestCategory, readonly string[]> = {
  public_website_redesign: [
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
  accessibility_improvement: [
    ...core,
    'employee-ux-engineer',
    'employee-accessibility-specialist',
    'employee-public-website-engineer',
    'employee-playwright-engineer',
  ],
  performance_improvement: [
    ...core,
    'employee-chief-architect',
    'employee-nextjs-platform-engineer',
    'employee-public-website-engineer',
    'employee-unit-test-engineer',
  ],
  security_change: [
    ...core,
    'employee-chief-architect',
    'employee-security-engineer',
    'employee-privacy-engineer',
    'employee-unit-test-engineer',
  ],
  authentication_change: [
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
  database_change: [
    ...core,
    'employee-chief-architect',
    'employee-database-engineer',
    'employee-supabase-engineer',
    'employee-security-engineer',
    'employee-unit-test-engineer',
    'employee-release-engineer',
  ],
  administration_feature: [
    ...core,
    'employee-chief-architect',
    'employee-product-analyst',
    'employee-administration-engineer',
    'employee-security-engineer',
    'employee-unit-test-engineer',
    'employee-playwright-engineer',
  ],
  course_learning_feature: [
    ...core,
    'employee-chief-architect',
    'employee-product-analyst',
    'employee-member-learning-engineer',
    'employee-accessibility-specialist',
    'employee-security-engineer',
    'employee-unit-test-engineer',
    'employee-playwright-engineer',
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
const specialized: Partial<Record<RequestCategory, readonly string[]>> = {
  public_website_redesign: [
    'Creative direction',
    'UX composition',
    'Accessibility review',
    'Public website simulation',
    'Browser QA',
  ],
  content_update: [
    'Content validation',
    'Public copy simulation',
    'Accessibility review',
    'Content QA',
  ],
  bug_fix: [
    'Reproduction',
    'Diagnosis',
    'Repair simulation',
    'Regression test',
  ],
  authentication_change: [
    'Identity architecture',
    'RLS planning',
    'Threat review',
    'Verification blocker',
  ],
  database_change: [
    'Schema planning',
    'RLS planning',
    'Migration risk review',
    'Verification blocker',
  ],
  accessibility_improvement: [
    'Accessibility audit',
    'Remediation simulation',
    'Keyboard and zoom review',
  ],
  performance_improvement: [
    'Performance baseline',
    'Optimization simulation',
    'Regression measurement',
  ],
};
export function employeesFor(category: RequestCategory) {
  return routes[category];
}
export function workflowFor(category: RequestCategory): readonly string[] {
  return [
    'CEO classification',
    'Delivery planning',
    ...(specialized[category] ?? [
      'Architecture review',
      'Specialist implementation simulation',
      'Quality review',
    ]),
    'CEO final report',
    'Ready for Owner Review',
  ];
}
export function planFor(
  category: RequestCategory,
  request: string,
  risks: readonly string[],
): SimulationPlan {
  return {
    businessObjective: `Deliver a controlled simulated ${category.replaceAll('_', ' ')} response for: ${request}`,
    scope: [
      `Request-specific ${category.replaceAll('_', ' ')} planning`,
      'Typed local workflow evidence',
      'Owner review handoff',
    ],
    outOfScope: [
      'Real file edits',
      'External integrations',
      'Production deployment',
    ],
    assignedEmployeeIds: employeesFor(category),
    dependencies:
      category === 'authentication_change' || category === 'database_change'
        ? ['Verified Docker and Supabase access (unavailable)']
        : ['Approved typed mock content'],
    risks: risks.length
      ? risks
      : ['Prototype may be mistaken for real execution'],
    approvalGates: [
      category === 'authentication_change' ||
      category === 'database_change' ||
      category === 'security_change' ||
      category === 'infrastructure_deployment'
        ? 'Gate 2 sensitive plan approval'
        : 'Gate 1 plan approval',
      'Owner change approval',
      'Separate release approval',
    ],
    plannedTests:
      category === 'accessibility_improvement'
        ? ['Keyboard', 'Focus', 'Contrast', 'Zoom', 'Reduced motion']
        : category === 'security_change'
          ? ['Threat review only — no verification claim']
          : [
              'Unit simulation',
              'Accessibility review',
              'Production build simulation',
            ],
    expectedDeliverables: [
      'Executive summary',
      'Activity and handoff record',
      'Ephemeral View Changes entry',
    ],
    stages: workflowFor(category),
  };
}
export function mockFilesFor(category: RequestCategory): readonly string[] {
  const map: Partial<Record<RequestCategory, readonly string[]>> = {
    public_website_redesign: [
      'src/app/(public)/page.tsx',
      'src/app/globals.css',
    ],
    content_update: ['src/modules/public-site/content/site-settings.ts'],
    bug_fix: ['src/components/ui/SimulatedFix.tsx'],
    documentation: ['PROJECT_DOCUMENTATION.md'],
  };
  return map[category] ?? ['Planning artifact only — no file edited'];
}

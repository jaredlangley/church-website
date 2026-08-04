import type { Classification, RequestCategory } from './types';
const rules: readonly {
  category: RequestCategory;
  words: readonly string[];
  sensitive?: boolean;
}[] = [
  {
    category: 'authentication_change',
    words: [
      'authentication',
      'login',
      'logout',
      'password',
      'mfa',
      'session',
      'sign in',
      'registration',
    ],
    sensitive: true,
  },
  {
    category: 'database_change',
    words: [
      'database',
      'postgres',
      'migration',
      'schema',
      'table',
      'rls',
      'row level',
    ],
    sensitive: true,
  },
  {
    category: 'security_change',
    words: [
      'security',
      'secret',
      'permission',
      'vulnerability',
      'csrf',
      'xss',
      'encrypt',
    ],
    sensitive: true,
  },
  {
    category: 'infrastructure_deployment',
    words: [
      'deploy',
      'deployment',
      'infrastructure',
      'vercel',
      'docker',
      'dns',
      'production',
      'ci/cd',
    ],
    sensitive: true,
  },
  {
    category: 'accessibility_improvement',
    words: [
      'accessibility',
      'wcag',
      'keyboard',
      'contrast',
      'screen reader',
      'focus',
    ],
  },
  {
    category: 'performance_improvement',
    words: [
      'performance',
      'speed',
      'faster',
      'lighthouse',
      'bundle',
      'latency',
      'optimize',
    ],
  },
  {
    category: 'public_website_redesign',
    words: [
      'redesign',
      'visual design',
      'hero image',
      'typography',
      'branding',
      'layout',
    ],
  },
  {
    category: 'content_update',
    words: [
      'content update',
      'update text',
      'copy change',
      'service time',
      'address',
      'contact details',
    ],
  },
  {
    category: 'new_public_feature',
    words: [
      'new public',
      'public feature',
      'contact form',
      'sermon search',
      'visitor feature',
    ],
  },
  {
    category: 'bug_fix',
    words: ['bug', 'broken', 'fix', 'error', 'regression', 'not working'],
  },
  {
    category: 'administration_feature',
    words: ['admin', 'administrator', 'manage members', 'back office'],
  },
  {
    category: 'course_learning_feature',
    words: ['course', 'lesson', 'learning', 'enrol', 'progress'],
  },
  {
    category: 'documentation',
    words: [
      'documentation',
      'readme',
      'project plan',
      'rules',
      'guide',
      'runbook',
    ],
  },
];
export function classificationForCategory(
  category: RequestCategory,
): Classification {
  const rule = rules.find((item) => item.category === category);
  const sensitive = Boolean(rule?.sensitive);
  return {
    category,
    confidence: category === 'unknown_mixed' ? 'low' : 'high',
    reason:
      category === 'unknown_mixed'
        ? 'The request spans multiple areas or lacks a deterministic keyword match.'
        : `Matched deterministic ${category.replaceAll('_', ' ')} rules.`,
    risks: sensitive
      ? ['Sensitive trust boundary', 'Real execution unavailable in Stage A']
      : category === 'unknown_mixed'
        ? ['Scope ambiguity', 'Human clarification required']
        : [],
    approvalLevel: sensitive ? 'Gate 2' : 'Gate 1',
    sensitive,
    needsClarification: category === 'unknown_mixed',
  };
}
export function classifyRequest(request: string): Classification {
  const text = request.toLowerCase();
  const matches = rules.filter((rule) =>
    rule.words.some((word) => text.includes(word)),
  );
  if (matches.length === 0) return classificationForCategory('unknown_mixed');
  const distinct = [...new Set(matches.map((match) => match.category))];
  if (distinct.length > 1) {
    const sensitive = matches.some((match) => match.sensitive);
    return {
      ...classificationForCategory('unknown_mixed'),
      reason: `Matched multiple categories: ${distinct.map((value) => value.replaceAll('_', ' ')).join(', ')}.`,
      sensitive,
      approvalLevel: sensitive ? 'Gate 2' : 'Gate 1',
      risks: [
        'Mixed scope',
        'Human clarification required',
        ...(sensitive ? ['Sensitive trust boundary'] : []),
      ],
    };
  }
  return classificationForCategory(distinct[0]!);
}
export function clarificationQuestions(
  classification: Classification,
): readonly string[] {
  return classification.needsClarification
    ? [
        'What single outcome should this request deliver?',
        'Which area of the product is in scope?',
        'Is this planning only, or a future implementation request?',
      ]
    : [];
}

import type { RequestCategory } from './types';
export function responseFor(
  employeeId: string,
  category: RequestCategory,
  stage: string,
  risk?: string,
): string {
  if (employeeId.includes('creative'))
    return `Visual review: hierarchy, emotion, typography, imagery and motion are scoped for ${stage}.`;
  if (employeeId.includes('architect'))
    return `Architecture review: boundaries, dependencies, maintainability and system impact are recorded for ${category.replaceAll('_', ' ')}.`;
  if (employeeId.includes('security'))
    return `Security review: permissions, exposure, secrets and abuse paths remain ${risk ? 'flagged' : 'within the simulated boundary'}.`;
  if (employeeId.includes('accessibility'))
    return 'Accessibility review: keyboard use, focus, contrast, semantics, zoom and reduced motion are included.';
  if (employeeId.includes('test') || employeeId.includes('playwright'))
    return `QA evidence: reproducibility, regression risk and simulated test state are recorded for ${stage}.`;
  if (employeeId.includes('delivery'))
    return `Delivery handoff: scope, dependencies and approval gates are aligned for ${stage}.`;
  if (employeeId.includes('ceo'))
    return `Executive decision: ${stage} is classified and routed without claiming real execution.`;
  return `Specialist update: processing simulated step “${stage}” for ${category.replaceAll('_', ' ')}.`;
}

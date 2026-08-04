import type { Department } from '../types';

export const departments: readonly Department[] = Object.freeze([
  {
    id: 'executive',
    name: 'Executive Office',
    mandate: 'Scope, architecture, creative direction and delivery governance.',
    health: 'healthy',
  },
  {
    id: 'product',
    name: 'Product & Experience',
    mandate: 'Requirements, interface design and accessibility.',
    health: 'healthy',
  },
  {
    id: 'application',
    name: 'Application Engineering',
    mandate: 'Public, member and administrative application experiences.',
    health: 'healthy',
  },
  {
    id: 'platform',
    name: 'Architecture & Platform',
    mandate: 'Next.js foundations and safe integration contracts.',
    health: 'healthy',
  },
  {
    id: 'data',
    name: 'Data, Supabase & Identity',
    mandate: 'Identity, database integrity and deny-by-default authorization.',
    health: 'blocked',
  },
  {
    id: 'security',
    name: 'Security & Privacy',
    mandate: 'Independent security, privacy and data-governance review.',
    health: 'attention',
  },
  {
    id: 'quality',
    name: 'Quality Engineering',
    mandate: 'Unit, integration, browser and accessibility evidence.',
    health: 'healthy',
  },
  {
    id: 'operations',
    name: 'Operations & Release',
    mandate: 'Observability, recovery and controlled releases.',
    health: 'attention',
  },
]);

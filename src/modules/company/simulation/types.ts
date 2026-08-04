export const requestCategories = [
  'public_website_redesign',
  'content_update',
  'new_public_feature',
  'bug_fix',
  'accessibility_improvement',
  'performance_improvement',
  'security_change',
  'authentication_change',
  'database_change',
  'administration_feature',
  'course_learning_feature',
  'infrastructure_deployment',
  'documentation',
  'unknown_mixed',
] as const;
export type RequestCategory = (typeof requestCategories)[number];
export type Confidence = 'high' | 'medium' | 'low';
export type Classification = {
  category: RequestCategory;
  confidence: Confidence;
  reason: string;
  risks: readonly string[];
  approvalLevel: 'Gate 1' | 'Gate 2';
  sensitive: boolean;
  needsClarification: boolean;
};
export type SimulationPlan = {
  businessObjective: string;
  scope: readonly string[];
  outOfScope: readonly string[];
  assignedEmployeeIds: readonly string[];
  dependencies: readonly string[];
  risks: readonly string[];
  approvalGates: readonly string[];
  plannedTests: readonly string[];
  expectedDeliverables: readonly string[];
  stages: readonly string[];
};
export type EngineStatus =
  | 'idle'
  | 'awaiting_clarification'
  | 'awaiting_plan_approval'
  | 'running'
  | 'paused'
  | 'repairing'
  | 'ready'
  | 'blocked'
  | 'cancelled'
  | 'approved'
  | 'rejected';
export type EngineMessage = {
  id: string;
  employeeId: string;
  type:
    | 'question'
    | 'decision'
    | 'review'
    | 'approval'
    | 'warning'
    | 'suggestion'
    | 'handoff'
    | 'diagnosis';
  text: string;
  stage: string;
};
export type EphemeralChange = {
  id: string;
  title: string;
  summary: string;
  employeeIds: readonly string[];
  files: readonly string[];
  tests: readonly string[];
  risks: readonly string[];
  revision: number;
  approvalState: 'pending' | 'approved' | 'changes_requested' | 'rejected';
};
export type EngineState = {
  request: string;
  classification: Classification | null;
  manualCategory: RequestCategory | null;
  plan: SimulationPlan | null;
  status: EngineStatus;
  stageIndex: number;
  progress: number;
  clarificationAnswers: readonly string[];
  messages: readonly EngineMessage[];
  repairAttempts: number;
  testState: 'not_run' | 'failed' | 'repairing' | 'passed' | 'blocked';
  revision: number;
  elapsedSeconds: number;
  viewChange: EphemeralChange | null;
};

export type EmployeeStatus = 'active' | 'idle' | 'blocked' | 'reviewing';
export type TaskStatus =
  | 'planning'
  | 'awaiting_owner_approval'
  | 'in_progress'
  | 'blocked'
  | 'under_review'
  | 'testing'
  | 'ready_for_owner_review'
  | 'completed'
  | 'cancelled'
  | 'rejected';
export type ConversationKind =
  | 'message_received'
  | 'message_sent'
  | 'handoff'
  | 'decision'
  | 'review_comment';
export type TimelineStage =
  | 'CEO acceptance'
  | 'Delivery planning'
  | 'Architecture review'
  | 'Engineering'
  | 'QA'
  | 'Security review'
  | 'Final approval';

export type Department = Readonly<{
  id: string;
  name: string;
  mandate: string;
  health: 'healthy' | 'attention' | 'blocked';
}>;

export type Assignment = Readonly<{
  id: string;
  title: string;
  project: string;
  status: TaskStatus;
}>;

export type PerformanceMetrics = Readonly<{
  tasksCompleted: number;
  reviewPassRate: number;
  handoffsCompleted: number;
  averageCycleHours: number;
}>;

export type Employee = Readonly<{
  id: string;
  slug: string;
  name: string;
  role: string;
  departmentId: string;
  mission: string;
  responsibilities: readonly string[];
  sourcePath: string;
  status: EmployeeStatus;
  currentAssignment: Assignment | null;
  previousAssignments: readonly Assignment[];
  assignedProjects: readonly string[];
  performance: PerformanceMetrics;
}>;

export type Conversation = Readonly<{
  id: string;
  employeeId: string;
  kind: ConversationKind;
  timestamp: string;
  counterpart: string;
  subject: string;
  summary: string;
  simulated: true;
}>;

export type TimelineEvent = Readonly<{
  id: string;
  stage: TimelineStage;
  timestamp: string;
  employee: string;
  action: string;
  result: string;
  status: 'complete' | 'current' | 'upcoming' | 'blocked';
}>;

export type ReviewFinding = Readonly<{
  id: string;
  discipline: 'architecture' | 'accessibility' | 'quality' | 'security';
  severity: 'high' | 'medium' | 'low' | 'informational';
  title: string;
  summary: string;
  status: 'open' | 'resolved' | 'accepted_for_prototype';
}>;

export type TestResult = Readonly<{
  id: string;
  suite: string;
  result: 'passed' | 'failed' | 'blocked' | 'not_run';
  summary: string;
  durationSeconds?: number;
}>;

export type Risk = Readonly<{
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  mitigation: string;
  status: 'open' | 'mitigating' | 'resolved';
}>;

export type Task = Readonly<{
  id: string;
  title: string;
  objective: string;
  ownerEmployeeId: string;
  departmentId: string;
  status: TaskStatus;
  progress: number;
  priority: 'critical' | 'high' | 'normal';
  currentStep: string;
  acceptanceCriteria: readonly string[];
  timeline: readonly TimelineEvent[];
  messages: readonly Conversation[];
  findings: readonly ReviewFinding[];
  tests: readonly TestResult[];
  risks: readonly Risk[];
}>;

export type Approval = Readonly<{
  id: string;
  taskId: string;
  gate: 'plan' | 'sensitive_change' | 'merge' | 'production_release';
  title: string;
  requestedBy: string;
  requestedAt: string;
  impact: string;
  status:
    'pending' | 'approved' | 'changes_requested' | 'rejected' | 'cancelled';
  simulated: true;
}>;

export type ActivityEvent = Readonly<{
  id: string;
  timestamp: string;
  employee: string;
  action: string;
  result: string;
  category:
    'planning' | 'engineering' | 'review' | 'testing' | 'approval' | 'handoff';
  simulated: true;
}>;

export type MemoryEntry = Readonly<{
  id: string;
  title: string;
  summary: string;
  metadata: string;
}>;

export type CompanyMemory = Readonly<{
  currentProjects: readonly MemoryEntry[];
  completedProjects: readonly MemoryEntry[];
  architectureDecisions: readonly MemoryEntry[];
  lessonsLearned: readonly MemoryEntry[];
  previousBugs: readonly MemoryEntry[];
  employeePerformance: readonly MemoryEntry[];
  companyKnowledge: readonly MemoryEntry[];
}>;

export type CompanyOverview = Readonly<{
  currentRequest: string;
  executiveSummary: string;
  overallProgress: number;
  tasks: readonly Task[];
  approvals: readonly Approval[];
  risks: readonly Risk[];
  testResults: readonly TestResult[];
  recentActivity: readonly ActivityEvent[];
}>;

export type ChangeStatus =
  | 'draft'
  | 'under_review'
  | 'changes_requested'
  | 'ready_for_owner_review'
  | 'changes_approved'
  | 'ready_to_publish'
  | 'published'
  | 'rejected'
  | 'cancelled';
export type ChangeFile = Readonly<{
  path: string;
  action: 'created' | 'modified' | 'deleted';
  summary: string;
}>;
export type ChangeRecord = Readonly<{
  id: string;
  title: string;
  description: string;
  featureRequest: string;
  status: ChangeStatus;
  occurredAt: string;
  employeeIds: readonly string[];
  files: readonly ChangeFile[];
  tests: readonly TestResult[];
  securityImpact: string;
  accessibilityImpact: string;
  performanceImpact: string;
  previewAvailable: boolean;
  approvalStatus:
    'pending' | 'approved' | 'changes_requested' | 'rejected' | 'cancelled';
  executiveSummary: string;
  businessObjective: string;
  beforeSummary: string;
  afterSummary: string;
  changes: readonly string[];
  departmentIds: readonly string[];
  risks: readonly Risk[];
  timeline: readonly TimelineEvent[];
  conversations: readonly Conversation[];
  approvalHistory: readonly ActivityEvent[];
  previewRoutes: readonly string[];
}>;

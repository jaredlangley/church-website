import {
  MetricCard,
  Panel,
  ProgressBar,
  SimulationBadge,
  StatusBadge,
  TextLink,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
import { OwnerRequestController } from '@/components/company/OwnerRequestController';
export default function CompanyDashboard() {
  const overview = companyRepository.getOverview();
  const employees = companyRepository.getEmployees();
  const departments = companyRepository.getDepartments();
  const changes = companyRepository.getLatestChanges(3);
  const awaiting = changes.filter(
    (change) => change.status === 'ready_for_owner_review',
  ).length;
  const approved = changes.filter(
    (change) => change.status === 'changes_approved',
  ).length;
  const requested = changes.filter(
    (change) => change.status === 'changes_requested',
  ).length;
  const rejected = changes.filter(
    (change) => change.status === 'rejected',
  ).length;
  const testsPassed = changes
    .flatMap((change) => change.tests)
    .filter((test) => test.result === 'passed').length;
  const counts = (s: string) => employees.filter((e) => e.status === s).length;
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Owner command centre</p>
          <h1>Operate the company.</h1>
          <p>{overview.executiveSummary}</p>
        </div>
        <SimulationBadge />
      </header>
      <div className="metric-grid">
        <MetricCard
          label="Active employees"
          value={counts('active')}
          detail={`${counts('idle')} idle`}
        />
        <MetricCard
          label="Pending changes"
          value={changes.length}
          detail={`${awaiting} awaiting owner review`}
        />
        <MetricCard
          label="Overall progress"
          value={`${overview.overallProgress}%`}
          detail="Current development request"
        />
        <MetricCard
          label="Pending approvals"
          value={
            overview.approvals.filter((a) => a.status === 'pending').length
          }
          detail="Owner action required"
        />
        <MetricCard
          label="Company size"
          value={employees.length}
          detail={`${departments.length} departments`}
        />
      </div>
      <div className="dashboard-grid">
        <OwnerRequestController />
        <Panel title="Company statistics" eyebrow="Typed mock data">
          <div className="company-stat-grid">
            <div>
              <strong>{overview.tasks.length}</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>
                {
                  overview.tasks.filter((task) => task.status === 'completed')
                    .length
                }
              </strong>
              <span>Completed features</span>
            </div>
            <div>
              <strong>{awaiting}</strong>
              <span>Pending reviews</span>
            </div>
            <div>
              <strong>{counts('active')}</strong>
              <span>Employees active</span>
            </div>
            <div>
              <strong>{testsPassed}</strong>
              <span>Tests passed</span>
            </div>
            <div>
              <strong>3.8h</strong>
              <span>Average review time</span>
            </div>
            <div>
              <strong>Healthy</strong>
              <span>Company health</span>
            </div>
          </div>
        </Panel>
        <Panel title="Owner review pulse" eyebrow="Recent decisions">
          <div className="list">
            <div className="list-row">
              <span>Pending Reviews</span>
              <strong>{awaiting}</strong>
            </div>
            <div className="list-row">
              <span>Approved Changes</span>
              <strong>{approved}</strong>
            </div>
            <div className="list-row">
              <span>Changes Requested</span>
              <strong>{requested}</strong>
            </div>
            <div className="list-row">
              <span>Rejected Changes</span>
              <strong>{rejected}</strong>
            </div>
            <div className="list-row">
              <span>Latest Revision</span>
              <strong>{changes[0]?.title}</strong>
            </div>
            <div className="list-row">
              <span>Average Review Time</span>
              <strong>3.8h</strong>
            </div>
          </div>
          <p className="notice">
            Recent Owner decision: Premium Home page redesign remains ready for
            review.
          </p>
        </Panel>
        <Panel
          title="Latest change"
          eyebrow="Review centre"
          action={<TextLink href="/company/changes">View Changes</TextLink>}
        >
          <h3>{changes[0]?.title}</h3>
          <p>{changes[0]?.description}</p>
          <div className="list">
            <div className="list-row">
              <span>Awaiting owner review</span>
              <strong>{awaiting}</strong>
            </div>
            <div className="list-row">
              <span>Approved, not published</span>
              <strong>{approved}</strong>
            </div>
          </div>
        </Panel>
        <Panel
          title="Current project"
          eyebrow="Priority"
          action={
            <TextLink href="/company/tasks/console-stage-a">Open task</TextLink>
          }
        >
          <h3>{overview.currentRequest}</h3>
          <ProgressBar value={overview.overallProgress} />
          <p className="notice">
            Typed static repository · local prototype · no real agents
          </p>
        </Panel>
        <Panel title="Employee state" eyebrow="Workforce">
          <div className="list">
            {(['active', 'reviewing', 'blocked', 'idle'] as const).map((s) => (
              <div className="list-row" key={s}>
                <StatusBadge status={s} />
                <strong>{counts(s)}</strong>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Department health" eyebrow="Operations">
          <div className="list">
            {departments.map((d) => (
              <div className="list-row" key={d.id}>
                <div>
                  <strong>{d.name}</strong>
                  <p>{d.mandate}</p>
                </div>
                <StatusBadge status={d.health} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Recent activity" eyebrow="Simulated">
          <div className="list">
            {overview.recentActivity.slice(0, 5).map((a) => (
              <div className="list-row" key={a.id}>
                <div>
                  <strong>{a.employee}</strong>
                  <p>
                    {a.action} · {a.result}
                  </p>
                </div>
                <SimulationBadge compact />
              </div>
            ))}
          </div>
          <TextLink href="/company/activity">View activity</TextLink>
        </Panel>
        <Panel title="Risks & blockers" eyebrow="Attention">
          <div className="list">
            {overview.risks.map((r) => (
              <div className="list-row" key={r.id}>
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.mitigation}</p>
                </div>
                <StatusBadge status={r.severity} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Test summary" eyebrow="Evidence">
          <div className="list">
            {overview.testResults.map((t) => (
              <div className="list-row" key={t.id}>
                <div>
                  <strong>{t.suite}</strong>
                  <p>{t.summary}</p>
                </div>
                <StatusBadge status={t.result} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title="Approval queue"
          eyebrow="Owner gates"
          action={<TextLink href="/company/approvals">Review all</TextLink>}
        >
          <div className="list">
            {overview.approvals.map((a) => (
              <div className="list-row" key={a.id}>
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.impact}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title="Company memory"
          eyebrow="Read only"
          action={<TextLink href="/company/memory">Explore memory</TextLink>}
        >
          <p className="notice">
            Architecture decisions, lessons, bugs, performance and knowledge
            retained as static prototype records.
          </p>
        </Panel>
      </div>
    </>
  );
}

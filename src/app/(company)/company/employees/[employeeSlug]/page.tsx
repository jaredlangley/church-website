import { notFound } from 'next/navigation';
import {
  ConversationFeed,
  MetricCard,
  Panel,
  SimulationBadge,
  StatusBadge,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export function generateStaticParams() {
  return companyRepository
    .getEmployees()
    .map((e) => ({ employeeSlug: e.slug }));
}
export default async function EmployeePage({
  params,
}: {
  params: Promise<{ employeeSlug: string }>;
}) {
  const { employeeSlug } = await params;
  const e = companyRepository.getEmployee(employeeSlug);
  if (!e) notFound();
  const feed = companyRepository.getEmployeeConversations(e.id);
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Employee profile</p>
          <h1>{e.name}</h1>
          <p>{e.mission}</p>
        </div>
        <div>
          <StatusBadge status={e.status} /> <SimulationBadge />
        </div>
      </header>
      <div className="metric-grid">
        <MetricCard
          label="Tasks completed"
          value={e.performance.tasksCompleted}
          detail="Mock metric"
        />
        <MetricCard
          label="Review pass rate"
          value={`${e.performance.reviewPassRate}%`}
          detail="Mock metric"
        />
        <MetricCard
          label="Handoffs"
          value={e.performance.handoffsCompleted}
          detail="Mock metric"
        />
        <MetricCard
          label="Avg. cycle"
          value={`${e.performance.averageCycleHours}h`}
          detail="Mock metric"
        />
      </div>
      <div className="dashboard-grid">
        <Panel title="Role & responsibilities" eyebrow={e.role}>
          <ul>
            {e.responsibilities.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Panel>
        <Panel title="Current assignment" eyebrow="Simulated">
          {e.currentAssignment ? (
            <>
              <h3>{e.currentAssignment.title}</h3>
              <p>{e.currentAssignment.project}</p>
              <StatusBadge status={e.currentAssignment.status} />
            </>
          ) : (
            <p className="empty-state">
              No current assignment. Employee is idle.
            </p>
          )}
        </Panel>
        <Panel title="Previous assignments" eyebrow="History">
          <div className="list">
            {e.previousAssignments.map((a) => (
              <div className="list-row" key={a.id}>
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.project}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Assigned projects" eyebrow="Portfolio">
          <ul>
            {e.assignedProjects.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Panel>
        <Panel title="Recent conversations" eyebrow="All items simulated">
          <ConversationFeed items={feed} />
        </Panel>
        <Panel title="Activity timeline" eyebrow="Simulated">
          <div className="list">
            {feed.map((i) => (
              <div className="list-row" key={`timeline-${i.id}`}>
                <div>
                  <strong>{i.subject}</strong>
                  <p>{i.summary}</p>
                </div>
                <time dateTime={i.timestamp}>
                  {new Date(i.timestamp).toLocaleDateString('en-ZA')}
                </time>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Recent decisions" eyebrow="Simulated">
          <ConversationFeed
            items={feed.filter(
              (i) => i.kind === 'decision' || i.kind === 'review_comment',
            )}
          />
        </Panel>
      </div>
    </>
  );
}

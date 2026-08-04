import { notFound } from 'next/navigation';
import {
  ConversationFeed,
  Panel,
  ProgressBar,
  SimulationBadge,
  StatusBadge,
  Timeline,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export function generateStaticParams() {
  return companyRepository.getTasks().map((t) => ({ taskId: t.id }));
}
export default async function TaskPage({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  const task = companyRepository.getTask(taskId);
  if (!task) notFound();
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Task detail</p>
          <h1>{task.title}</h1>
          <p>{task.objective}</p>
        </div>
        <SimulationBadge />
      </header>
      <div className="metric-grid">
        <article className="metric-card">
          <p>Status</p>
          <StatusBadge status={task.status} />
          <small>{task.currentStep}</small>
        </article>
        <article className="metric-card">
          <p>Priority</p>
          <strong>{task.priority}</strong>
          <small>Prototype classification</small>
        </article>
        <article className="metric-card">
          <p>Owner</p>
          <strong>{task.ownerEmployeeId.replace('employee-', '')}</strong>
          <small>Simulated assignment</small>
        </article>
        <article className="metric-card">
          <ProgressBar value={task.progress} />
        </article>
      </div>
      <div className="dashboard-grid">
        <Panel title="Task timeline" eyebrow="Chronological workflow">
          <Timeline events={task.timeline} />
        </Panel>
        <Panel title="Acceptance criteria" eyebrow="Definition">
          <ul>
            {task.acceptanceCriteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Panel>
        <Panel title="Messages & handoffs" eyebrow="Simulated">
          <ConversationFeed items={task.messages} />
        </Panel>
        <Panel title="Review findings" eyebrow="Evidence">
          <div className="list">
            {task.findings.length ? (
              task.findings.map((f) => (
                <div className="list-row" key={f.id}>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.summary}</p>
                  </div>
                  <StatusBadge status={f.severity} />
                </div>
              ))
            ) : (
              <p className="empty-state">No findings recorded.</p>
            )}
          </div>
        </Panel>
        <Panel title="Test results" eyebrow="Quality">
          <div className="list">
            {task.tests.map((t) => (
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
        <Panel title="Risks" eyebrow="Governance">
          <div className="list">
            {task.risks.length ? (
              task.risks.map((r) => (
                <div className="list-row" key={r.id}>
                  <div>
                    <strong>{r.title}</strong>
                    <p>{r.mitigation}</p>
                  </div>
                  <StatusBadge status={r.severity} />
                </div>
              ))
            ) : (
              <p className="empty-state">No open risks recorded.</p>
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}

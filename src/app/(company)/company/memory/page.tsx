import { Panel, SimulationBadge } from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'Company Memory' };
const labels = {
  currentProjects: 'Current projects',
  completedProjects: 'Previous completed projects',
  architectureDecisions: 'Architecture decisions (ADRs)',
  lessonsLearned: 'Lessons learned',
  previousBugs: 'Previous bugs',
  employeePerformance: 'Employee performance',
  companyKnowledge: 'Company knowledge',
} as const;
export default function MemoryPage() {
  const memory = companyRepository.getMemory();
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Read-only prototype</p>
          <h1>Company memory</h1>
          <p>
            Static institutional context for demonstrating future retrieval and
            governance.
          </p>
        </div>
        <SimulationBadge />
      </header>
      <div className="dashboard-grid">
        {Object.entries(memory).map(([key, items]) => (
          <Panel
            key={key}
            title={labels[key as keyof typeof labels]}
            eyebrow="Mock records"
          >
            <div className="list">
              {items.map((item) => (
                <article className="list-row" key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.summary}</p>
                  </div>
                  <small>{item.metadata}</small>
                </article>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

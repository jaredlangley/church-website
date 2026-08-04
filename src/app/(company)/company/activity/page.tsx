import {
  Panel,
  SimulationBadge,
  StatusBadge,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'Activity' };
export default function ActivityPage() {
  const events = companyRepository.getOverview().recentActivity;
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Company operations</p>
          <h1>Activity</h1>
          <p>
            A chronological, static illustration of company communication and
            handoffs.
          </p>
        </div>
        <SimulationBadge />
      </header>
      <Panel title="Recent company activity" eyebrow="Simulated">
        <div className="list">
          {events.map((e) => (
            <article className="list-row" key={e.id}>
              <div>
                <strong>
                  {e.employee} · {e.action}
                </strong>
                <p>{e.result}</p>
                <time dateTime={e.timestamp}>
                  {new Date(e.timestamp).toLocaleString('en-ZA')}
                </time>
              </div>
              <StatusBadge status={e.category} />
            </article>
          ))}
        </div>
      </Panel>
    </>
  );
}

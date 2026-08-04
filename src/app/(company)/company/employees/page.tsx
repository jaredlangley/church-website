import {
  SimulationBadge,
  StatusBadge,
  TextLink,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'Employees' };
export default function EmployeesPage() {
  const repo = companyRepository;
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Simulated workforce</p>
          <h1>Employees</h1>
          <p>
            Role definitions shape this prototype; no employee is genuinely
            running.
          </p>
        </div>
        <SimulationBadge />
      </header>
      {repo.getDepartments().map((d) => (
        <section key={d.id} className="panel" style={{ marginBottom: '1rem' }}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Department</p>
              <h2>{d.name}</h2>
            </div>
            <StatusBadge status={d.health} />
          </div>
          <div className="card-grid">
            {repo
              .getEmployees()
              .filter((e) => e.departmentId === d.id)
              .map((e) => (
                <article className="employee-card" key={e.id}>
                  <StatusBadge status={e.status} />
                  <h2>{e.name}</h2>
                  <p>{e.mission}</p>
                  <TextLink href={`/company/employees/${e.slug}`}>
                    Open employee
                  </TextLink>
                </article>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}

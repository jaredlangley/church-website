import {
  ProgressBar,
  StatusBadge,
  TextLink,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'Tasks' };
export default function TasksPage() {
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Delivery portfolio</p>
          <h1>Tasks</h1>
          <p>Every record below is static, simulated prototype data.</p>
        </div>
      </header>
      <div className="card-grid">
        {companyRepository.getTasks().map((t) => (
          <article className="task-card" key={t.id}>
            <StatusBadge status={t.status} />
            <h2>{t.title}</h2>
            <p>{t.objective}</p>
            <ProgressBar value={t.progress} />
            <TextLink href={`/company/tasks/${t.id}`}>Inspect task</TextLink>
          </article>
        ))}
      </div>
    </>
  );
}

import Link from 'next/link';
import type {
  Conversation,
  EmployeeStatus,
  TimelineEvent,
} from '@/modules/company';

export function SimulationBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span className="simulation-badge" aria-label="Simulated prototype data">
      {compact ? 'Simulated' : 'Simulated data · not live'}
    </span>
  );
}
export function StatusBadge({ status }: { status: EmployeeStatus | string }) {
  return (
    <span className={`status status-${status.replaceAll('_', '-')}`}>
      {status.replaceAll('_', ' ')}
    </span>
  );
}
export function ProgressBar({
  value,
  label = 'Progress',
}: {
  value: number;
  label?: string;
}) {
  return (
    <div className="progress-wrap">
      <div className="progress-label">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="progress-track">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <article className="metric-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}
export function Panel({
  title,
  eyebrow,
  children,
  action,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
export function Timeline({ events }: { events: readonly TimelineEvent[] }) {
  return (
    <ol className="timeline">
      {events.map((event) => (
        <li key={event.id} className={`timeline-${event.status}`}>
          <span className="timeline-dot" />
          <div>
            <div className="timeline-top">
              <strong>{event.stage}</strong>
              <StatusBadge status={event.status} />
            </div>
            <time dateTime={event.timestamp}>
              {new Date(event.timestamp).toLocaleString('en-ZA', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </time>
            <p>
              {event.employee} · {event.action}
            </p>
            <small>{event.result}</small>
          </div>
        </li>
      ))}
    </ol>
  );
}
const kindLabel: Record<Conversation['kind'], string> = {
  message_received: 'Received',
  message_sent: 'Sent',
  handoff: 'Handoff',
  decision: 'Decision',
  review_comment: 'Review comment',
};
export function ConversationFeed({
  items,
}: {
  items: readonly Conversation[];
}) {
  return (
    <div className="feed">
      {items.map((item) => (
        <article key={item.id} className="feed-item">
          <div>
            <span className="feed-kind">{kindLabel[item.kind]}</span>
            <SimulationBadge compact />
          </div>
          <h3>{item.subject}</h3>
          <p>{item.summary}</p>
          <small>
            {item.counterpart} ·{' '}
            <time dateTime={item.timestamp}>
              {new Date(item.timestamp).toLocaleString('en-ZA', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </time>
          </small>
        </article>
      ))}
    </div>
  );
}
export function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="empty-state">{children}</p>;
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <span aria-hidden="true"> →</span>
    </Link>
  );
}

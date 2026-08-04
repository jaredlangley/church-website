'use client';
import { useMemo, useState } from 'react';
import type {
  ChangeRecord,
  ChangeStatus,
  TimelineEvent,
} from '@/modules/company';
import { companyRepository } from '@/modules/company';
import { Preview } from './ChangeReviewCentre';
import { SimulationBadge, StatusBadge } from './ConsoleUi';
const initials = (value: string) =>
  value
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
function VisualComparison() {
  const [mode, setMode] = useState<'slider' | 'side'>('slider');
  const [position, setPosition] = useState(52);
  const mock = (after: boolean) => (
    <div className={`visual-mock ${after ? 'visual-after' : 'visual-before'}`}>
      <span>{after ? 'AFTER' : 'BEFORE'}</span>
      <div className="mock-nav" />
      <div className="mock-copy">
        <i />
        <strong>{after ? 'A place to belong.' : 'Welcome to Ecclesia'}</strong>
        <p>
          {after
            ? 'Cinematic, clear and visitor-focused'
            : 'Structured static church information'}
        </p>
        <button tabIndex={-1}>Plan your visit</button>
      </div>
    </div>
  );
  return (
    <section className="review-section" aria-labelledby="visual-title">
      <div className="review-heading">
        <div>
          <p className="eyebrow">Visual changes</p>
          <h2 id="visual-title">Before & after</h2>
        </div>
        <div className="segmented" role="group" aria-label="Comparison layout">
          <button
            aria-pressed={mode === 'slider'}
            onClick={() => setMode('slider')}
          >
            Slider
          </button>
          <button
            aria-pressed={mode === 'side'}
            onClick={() => setMode('side')}
          >
            Side by side
          </button>
        </div>
      </div>
      <p className="preview-warning">Simulated visual comparison.</p>
      {mode === 'side' ? (
        <div className="comparison-side">
          {mock(false)}
          {mock(true)}
        </div>
      ) : (
        <div className="comparison-slider">
          {mock(false)}
          <div className="comparison-after" style={{ width: `${position}%` }}>
            {mock(true)}
          </div>
          <input
            aria-label="Before and after comparison"
            type="range"
            min="10"
            max="90"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
          />
        </div>
      )}
    </section>
  );
}
function Files({ change }: { change: ChangeRecord }) {
  const employees = companyRepository.getEmployees();
  return (
    <section className="review-section">
      <div className="review-heading">
        <div>
          <p className="eyebrow">Files changed</p>
          <h2>Delivery surface</h2>
        </div>
        <strong>{change.files.length} files</strong>
      </div>
      <div className="evidence-list">
        {change.files.map((file, index) => {
          const owner = employees.find(
            (e) =>
              e.id === change.employeeIds[index % change.employeeIds.length],
          );
          return (
            <details key={file.path}>
              <summary>
                <StatusBadge status={file.action} />
                <span>
                  <strong>{file.path}</strong>
                  <small>{file.summary}</small>
                </span>
                <span className="file-evidence">
                  <small>{owner?.role ?? 'Assigned engineer'}</small>
                  <StatusBadge status="reviewed" />
                </span>
              </summary>
              <div className="detail-body">
                <p>
                  {file.summary} This human-readable prototype summary replaces
                  a raw Git diff.
                </p>
                <dl>
                  <div>
                    <dt>Responsible</dt>
                    <dd>{owner?.name ?? 'Simulated engineer'}</dd>
                  </div>
                  <div>
                    <dt>Test coverage</dt>
                    <dd>
                      {index % 2
                        ? 'Component and build'
                        : 'Unit, accessibility and build'}
                    </dd>
                  </div>
                  <div>
                    <dt>Review status</dt>
                    <dd>Reviewed</dd>
                  </div>
                </dl>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
function InteractiveTimeline({ events }: { events: readonly TimelineEvent[] }) {
  return (
    <section className="review-section">
      <p className="eyebrow">Timeline</p>
      <h2>From request to review</h2>
      <div className="interactive-timeline">
        {events.map((event, index) => (
          <details key={event.id} open={event.status === 'current'}>
            <summary>
              <span className="timeline-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>
                <strong>{event.stage}</strong>
                <small>
                  {event.employee} ·{' '}
                  {new Date(event.timestamp).toLocaleTimeString('en-ZA', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </small>
              </span>
              <StatusBadge status={event.status} />
            </summary>
            <div className="detail-body">
              <p>{event.action}</p>
              <dl>
                <div>
                  <dt>Department</dt>
                  <dd>
                    {event.stage === 'QA'
                      ? 'Quality Engineering'
                      : event.stage === 'Security review'
                        ? 'Security & Privacy'
                        : 'Delivery team'}
                  </dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{event.result}</dd>
                </div>
                <div>
                  <dt>Verification</dt>
                  <dd>
                    {event.status === 'complete'
                      ? 'Evidence recorded'
                      : 'Pending simulated evidence'}
                  </dd>
                </div>
              </dl>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
export function PremiumChangeDetail({ change }: { change: ChangeRecord }) {
  const employees = companyRepository.getEmployees();
  const [status, setStatus] = useState<ChangeStatus>(change.status);
  const [instruction, setInstruction] = useState('');
  const [revisions, setRevisions] = useState<string[]>([]);
  const revisionEvents = useMemo(
    () =>
      revisions.map((text, index) => ({
        id: `v2-revision-${index}`,
        stage: 'Engineering' as const,
        timestamp: new Date(
          Date.parse(change.occurredAt) + (index + 20) * 60000,
        ).toISOString(),
        employee: 'Assigned simulated specialists',
        action: `Revision ${index + 1}: ${text}`,
        result:
          'Instruction acknowledged; mock assignment updated. No files changed.',
        status: 'current' as const,
      })),
    [change.occurredAt, revisions],
  );
  const owner = employees.filter((e) => change.employeeIds.includes(e.id));
  const requestRevision = (text: string) => {
    setRevisions((items) => [...items, text]);
    setStatus('changes_requested');
    setInstruction('');
  };
  return (
    <>
      <header className="review-hero">
        <div>
          <p className="eyebrow">Software delivery review · Stage A</p>
          <h1>{change.title}</h1>
          <p>{change.featureRequest}</p>
          <div className="review-meta">
            <StatusBadge status={status} />
            <span>{change.files.length} files</span>
            <span>
              {change.tests.filter((t) => t.result === 'passed').length} checks
              passed
            </span>
            <SimulationBadge />
          </div>
        </div>
        <div className="review-score">
          <span>Delivery confidence</span>
          <strong>94</strong>
          <small>Simulated score</small>
        </div>
      </header>
      <nav className="review-jump" aria-label="Change detail sections">
        {[
          'summary',
          'preview',
          'visual',
          'files',
          'conversations',
          'timeline',
          'tests',
          'risks',
          'chat',
          'decision',
        ].map((item) => (
          <a href={`#${item}`} key={item}>
            {item}
          </a>
        ))}
      </nav>
      <main className="review-workspace">
        <section id="summary" className="review-summary">
          <article className="review-section feature-summary">
            <p className="eyebrow">Feature Summary</p>
            <h2>{change.description}</h2>
            <p>{change.businessObjective}</p>
            <div className="impact-strip">
              <span>
                Security<small>{change.securityImpact}</small>
              </span>
              <span>
                Accessibility<small>{change.accessibilityImpact}</small>
              </span>
              <span>
                Performance<small>{change.performanceImpact}</small>
              </span>
            </div>
          </article>
          <article className="review-section executive-summary">
            <p className="eyebrow">Executive Summary</p>
            <h2>Ready for a deliberate Owner decision.</h2>
            <p>{change.executiveSummary}</p>
            <div className="before-after-copy">
              <div>
                <strong>Before</strong>
                <p>{change.beforeSummary}</p>
              </div>
              <div>
                <strong>After</strong>
                <p>{change.afterSummary}</p>
              </div>
            </div>
          </article>
        </section>
        <div>
          <Preview change={change} />
        </div>
        <div id="visual">
          <VisualComparison />
        </div>
        <div id="files">
          <Files change={change} />
        </div>
        <section id="conversations" className="review-section">
          <p className="eyebrow">Employee Conversations</p>
          <h2>How the team reached its decisions</h2>
          <div className="conversation-v2">
            {[
              ...change.conversations,
              ...revisions.map((text, index) => ({
                ...change.conversations[0]!,
                id: `revision-conversation-${index}`,
                kind: 'review_comment' as const,
                summary: `Owner revision acknowledged: ${text}`,
                timestamp: new Date(
                  Date.parse(change.occurredAt) + (index + 20) * 60000,
                ).toISOString(),
              })),
            ].map((message, index) => {
              const employee =
                employees.find((e) => e.id === message.employeeId) ??
                owner[index % owner.length];
              return (
                <article key={message.id}>
                  <span className="avatar" aria-hidden="true">
                    {initials(employee?.name ?? 'AI')}
                  </span>
                  <div>
                    <div className="conversation-head">
                      <strong>{employee?.name ?? 'Assigned specialist'}</strong>
                      <StatusBadge status={employee?.status ?? 'active'} />
                    </div>
                    <p className="conversation-meta">
                      {employee?.departmentId ?? 'delivery'} ·{' '}
                      {employee?.role ?? 'Specialist'} ·{' '}
                      {new Date(message.timestamp).toLocaleString('en-ZA')}
                    </p>
                    <span className="conversation-type">
                      {message.kind === 'review_comment'
                        ? 'Review'
                        : index % 3 === 0
                          ? 'Decision'
                          : index % 3 === 1
                            ? 'Suggestion'
                            : 'Approval'}
                    </span>
                    <p>{message.summary}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <div id="timeline">
          <InteractiveTimeline
            events={[...change.timeline, ...revisionEvents]}
          />
        </div>
        <section id="tests" className="review-section">
          <p className="eyebrow">Test Results</p>
          <h2>Verification evidence</h2>
          <div className="test-grid">
            {change.tests.map((test) => (
              <article key={test.id}>
                <StatusBadge status={test.result} />
                <strong>{test.suite}</strong>
                <p>{test.summary}</p>
                <small>Simulated evidence · current revision</small>
              </article>
            ))}
          </div>
        </section>
        <section id="risks" className="review-section">
          <p className="eyebrow">Risks</p>
          <h2>Known limits and mitigations</h2>
          {change.risks.map((risk) => (
            <article className="risk-row" key={risk.id}>
              <StatusBadge status={risk.severity} />
              <div>
                <strong>{risk.title}</strong>
                <p>{risk.mitigation}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="chat" className="review-section owner-chat">
          <p className="eyebrow">Owner Chat</p>
          <h2>Direct the next revision</h2>
          <p className="preview-warning">
            Prototype chat. No real AI is running.
          </p>
          <div className="chat-thread">
            {revisions.map((text, index) => (
              <div key={`${text}-${index}`}>
                <p>
                  <strong>Owner</strong>
                  {text}
                </p>
                <p>
                  <strong>Simulated team</strong>Instruction acknowledged.
                  Revision {index + 1} created; assignments, timeline and
                  conversations updated. No files were modified.
                </p>
              </div>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const clean = instruction.trim();
              if (clean) requestRevision(clean);
            }}
          >
            <label htmlFor="owner-v2-instruction">Revision instruction</label>
            <textarea
              id="owner-v2-instruction"
              value={instruction}
              onChange={(event) => setInstruction(event.target.value)}
              placeholder="Improve mobile spacing."
              rows={4}
            />
            <div className="chat-suggestions">
              {[
                'Reduce spacing.',
                'Move logo higher.',
                'Use different typography.',
                'Improve mobile.',
              ].map((example) => (
                <button
                  type="button"
                  onClick={() => setInstruction(example)}
                  key={example}
                >
                  {example}
                </button>
              ))}
            </div>
            <button type="submit">Create simulated revision</button>
          </form>
          {revisions.length > 0 && (
            <p role="status">
              Changes Requested. Assigned employees are active on a simulated
              revision.
            </p>
          )}
        </section>
        <section id="decision" className="review-section owner-decision">
          <p className="eyebrow">Owner Decision</p>
          <h2>Review first. Release separately.</h2>
          <div className="decision-groups">
            <fieldset>
              <legend>Review Actions</legend>
              <div className="button-row">
                <button onClick={() => setStatus('changes_approved')}>
                  Approve Changes
                </button>
                <button onClick={() => setStatus('changes_requested')}>
                  Request Changes
                </button>
                <button onClick={() => setStatus('rejected')}>Reject</button>
              </div>
            </fieldset>
            <fieldset>
              <legend>Release Actions</legend>
              <button disabled>Publish</button>
              <small>Unavailable in the local Stage A prototype.</small>
            </fieldset>
          </div>
          {status === 'changes_approved' && (
            <p className="approval-message" role="status">
              Changes approved.
              <br />
              <br />
              Publishing requires separate Owner approval.
            </p>
          )}
          <p>
            Current state: <StatusBadge status={status} />
          </p>
        </section>
      </main>
    </>
  );
}

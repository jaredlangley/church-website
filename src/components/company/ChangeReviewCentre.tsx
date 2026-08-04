'use client';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import type { ChangeRecord, ChangeStatus } from '@/modules/company';
import {
  SimulationBadge,
  StatusBadge,
  Timeline,
  ConversationFeed,
} from './ConsoleUi';
const label = (value: string) => value.replaceAll('_', ' ');
export function ChangeCards({ changes }: { changes: readonly ChangeRecord[] }) {
  const [states, setStates] = useState<Record<string, ChangeStatus>>({});
  if (!changes.length)
    return <p className="empty-state">Website is up to date</p>;
  return (
    <div className="change-grid">
      {changes.slice(0, 3).map((change) => {
        const status = states[change.id] ?? change.status;
        const set = (next: ChangeStatus) =>
          setStates((current) => ({ ...current, [change.id]: next }));
        const passed = change.tests.filter((t) => t.result === 'passed').length;
        const failed = change.tests.filter((t) => t.result === 'failed').length;
        const blocked = change.tests.filter(
          (t) => t.result === 'blocked',
        ).length;
        return (
          <article className="change-card" key={change.id}>
            <div className="panel-heading">
              <SimulationBadge />
              <StatusBadge status={status} />
            </div>
            <p className="eyebrow">
              {new Date(change.occurredAt).toLocaleString('en-ZA')}
            </p>
            <h2>{change.title}</h2>
            <p>{change.description}</p>
            <dl>
              <div>
                <dt>Feature request</dt>
                <dd>{change.featureRequest}</dd>
              </div>
              <div>
                <dt>Employees</dt>
                <dd>{change.employeeIds.length} involved</dd>
              </div>
              <div>
                <dt>Files</dt>
                <dd>{change.files.length} changed</dd>
              </div>
              <div>
                <dt>Tests</dt>
                <dd>
                  {passed} passed · {failed} failed · {blocked} blocked
                </dd>
              </div>
              <div>
                <dt>Security</dt>
                <dd>{change.securityImpact}</dd>
              </div>
              <div>
                <dt>Accessibility</dt>
                <dd>{change.accessibilityImpact}</dd>
              </div>
              <div>
                <dt>Preview</dt>
                <dd>{change.previewAvailable ? 'Available' : 'Unavailable'}</dd>
              </div>
              <div>
                <dt>Approval</dt>
                <dd>{label(change.approvalStatus)}</dd>
              </div>
            </dl>
            <div className="button-row">
              <Link href={`/company/changes/${change.id}`}>View Changes</Link>
              {change.previewAvailable && (
                <Link href={`/company/changes/${change.id}#preview`}>
                  Preview Website
                </Link>
              )}
              <button onClick={() => set('changes_approved')}>
                Approve Changes
              </button>
              <button onClick={() => set('changes_requested')}>
                Request Changes
              </button>
              <button onClick={() => set('rejected')}>Reject</button>
              <button onClick={() => set('cancelled')}>Cancel</button>
            </div>
            {status === 'changes_approved' && (
              <p role="status">
                Changes approved. Publishing requires a separate approval.
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
type Viewport = 'desktop' | 'tablet' | 'mobile';
export function Preview({ change }: { change: ChangeRecord }) {
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [route, setRoute] = useState(change.previewRoutes[0] ?? '/');
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState(true);
  const preview = (
    <div className={`preview-frame preview-${viewport}`}>
      {loading && (
        <div
          className="preview-skeleton"
          aria-label="Loading simulated preview"
        />
      )}
      <iframe
        title={`Simulated ${viewport} website preview`}
        src={route}
        onLoad={() => setLoading(false)}
      />
    </div>
  );
  return (
    <section id="preview" className="panel wide">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Website preview</p>
          <h2>Website Preview</h2>
        </div>
        <SimulationBadge />
      </div>
      <p className="preview-warning">
        Simulated preview — no real branch or deployment is connected.
      </p>
      <div className="preview-toolbar">
        <div className="button-row" role="group" aria-label="Preview viewport">
          {(['desktop', 'tablet', 'mobile'] as const).map((size) => (
            <button
              aria-pressed={viewport === size}
              onClick={() => setViewport(size)}
              key={size}
            >
              {size}
            </button>
          ))}
        </div>
        <label>
          Page{' '}
          <select
            value={route}
            onChange={(e) => {
              const next = e.target.value;
              if (!next.startsWith('/company')) {
                setLoading(true);
                setRoute(next);
              }
            }}
          >
            {change.previewRoutes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => {
            dialog.current?.showModal();
            closeButton.current?.focus();
          }}
        >
          Full Screen Preview
        </button>
      </div>
      {change.previewAvailable ? (
        preview
      ) : (
        <p className="empty-state">
          Preview unavailable. Static fallback summary: {change.afterSummary}
        </p>
      )}
      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-labelledby="preview-dialog-title"
      >
        <div className="panel-heading">
          <h2 id="preview-dialog-title">Full-page simulated preview</h2>
          <button ref={closeButton} onClick={() => dialog.current?.close()}>
            Close preview
          </button>
        </div>
        {preview}
      </dialog>
    </section>
  );
}
export function ChangeDetailReview({ change }: { change: ChangeRecord }) {
  const [status, setStatus] = useState<ChangeStatus>(change.status);
  const [messages, setMessages] = useState<string[]>([]);
  const [instruction, setInstruction] = useState('');
  const revisionTimeline = useMemo(
    () =>
      messages.map((message, index) => ({
        id: `revision-${index}`,
        stage: 'Engineering' as const,
        timestamp: new Date(
          Date.parse(change.occurredAt) + (index + 1) * 60_000,
        ).toISOString(),
        employee: 'Assigned simulated specialists',
        action: 'Owner requested a prototype revision',
        result: `Acknowledged: “${message}”. No files were modified.`,
        status: 'current' as const,
      })),
    [change.occurredAt, messages],
  );
  const decide = (next: ChangeStatus) => setStatus(next);
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Change review centre</p>
          <h1>{change.title}</h1>
          <p>{change.executiveSummary}</p>
        </div>
        <div>
          <SimulationBadge /> <StatusBadge status={status} />
        </div>
      </header>
      <div className="dashboard-grid">
        <section className="panel">
          <p className="eyebrow">Business objective</p>
          <h2>{change.businessObjective}</h2>
          <h3>Before</h3>
          <p>{change.beforeSummary}</p>
          <h3>After</h3>
          <p>{change.afterSummary}</p>
        </section>
        <section className="panel">
          <p className="eyebrow">Human-readable changes</p>
          <h2>What changed</h2>
          <ul>
            {change.changes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <p className="eyebrow">Files</p>
          <h2>Created, modified and deleted</h2>
          <div className="list">
            {change.files.map((file) => (
              <div className="list-row" key={file.path}>
                <div>
                  <strong>{file.path}</strong>
                  <p>{file.summary}</p>
                </div>
                <StatusBadge status={file.action} />
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <p className="eyebrow">People</p>
          <h2>Employees & departments</h2>
          <p>{change.employeeIds.map(label).join(' · ')}</p>
          <p>{change.departmentIds.map(label).join(' · ')}</p>
          <p>
            Assigned employee status:{' '}
            <StatusBadge
              status={status === 'changes_requested' ? 'active' : 'reviewing'}
            />
          </p>
        </section>
        <section className="panel">
          <p className="eyebrow">Verification</p>
          <h2>Tests</h2>
          {change.tests.map((test) => (
            <div className="list-row" key={test.id}>
              <div>
                <strong>{test.suite}</strong>
                <p>{test.summary}</p>
              </div>
              <StatusBadge status={test.result} />
            </div>
          ))}
        </section>
        <section className="panel">
          <p className="eyebrow">Impact review</p>
          <h2>Security, accessibility & performance</h2>
          <h3>Security</h3>
          <p>{change.securityImpact}</p>
          <h3>Accessibility</h3>
          <p>{change.accessibilityImpact}</p>
          <h3>Performance</h3>
          <p>{change.performanceImpact}</p>
        </section>
        <section className="panel">
          <p className="eyebrow">Known risks & blockers</p>
          <h2>Review findings</h2>
          {change.risks.map((risk) => (
            <div key={risk.id}>
              <strong>{risk.title}</strong>
              <p>{risk.mitigation}</p>
            </div>
          ))}
        </section>
        <section className="panel">
          <p className="eyebrow">Approval history</p>
          <h2>Owner gates</h2>
          {change.approvalHistory.map((item) => (
            <div className="list-row" key={item.id}>
              <div>
                <strong>{item.action}</strong>
                <p>{item.result}</p>
              </div>
              <SimulationBadge compact />
            </div>
          ))}
        </section>
        <section className="panel wide">
          <p className="eyebrow">Task timeline</p>
          <h2>Delivery history</h2>
          <Timeline events={[...change.timeline, ...revisionTimeline]} />
        </section>
        <section className="panel">
          <p className="eyebrow">Conversations & handoffs</p>
          <h2>Employee feed</h2>
          <ConversationFeed items={change.conversations} />
          {messages.map((message, index) => (
            <p className="live-entry" key={`${message}-${index}`}>
              <SimulationBadge compact /> Owner revision handed to assigned
              specialists: {message}
            </p>
          ))}
        </section>
        <section className="panel">
          <p className="eyebrow">Change request chat</p>
          <h2>Prototype chat</h2>
          <p className="preview-warning">
            Prototype chat — messages do not modify the website.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const clean = instruction.trim();
              if (!clean) return;
              setMessages((items) => [...items, clean]);
              setStatus('changes_requested');
              setInstruction('');
            }}
          >
            <label htmlFor="change-instruction">Revision instruction</label>
            <textarea
              id="change-instruction"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="Make the heading larger"
              rows={4}
            />
            <button type="submit">Send simulated instruction</button>
          </form>
          {messages.at(-1) && (
            <p role="status">
              Simulated response: Instruction acknowledged. A mock revision was
              added; no files were edited.
            </p>
          )}
        </section>
        <Preview change={change} />
        <section className="panel wide">
          <p className="eyebrow">Owner decision</p>
          <h2>Approval is separate from publishing</h2>
          <div className="button-row">
            <button onClick={() => decide('changes_approved')}>
              Approve Changes
            </button>
            <button onClick={() => decide('changes_requested')}>
              Request Changes
            </button>
            <button onClick={() => decide('rejected')}>Reject</button>
            <button onClick={() => decide('cancelled')}>Cancel</button>
            <button disabled title="Separate simulated release approval">
              Publish Approval
            </button>
          </div>
          {status === 'changes_approved' && (
            <p role="status">
              Changes approved. Publishing requires a separate approval.
            </p>
          )}
          <p>
            Current simulated state: <StatusBadge status={status} />
          </p>
        </section>
      </div>
    </>
  );
}

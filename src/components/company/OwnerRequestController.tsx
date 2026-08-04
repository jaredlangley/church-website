'use client';
import { useState } from 'react';
import {
  clarificationQuestions,
  companyRepository,
  requestCategories,
  type RequestCategory,
} from '@/modules/company';
import { SimulationBadge, StatusBadge } from './ConsoleUi';
import { useSimulation } from './SimulationController';
const pretty = (value: string) => value.replaceAll('_', ' ');
export function OwnerRequestController() {
  const api = useSimulation();
  const { state } = api;
  const [request, setRequest] = useState('');
  const [answers, setAnswers] = useState(['', '', '']);
  const [clarifiedCategory, setClarifiedCategory] =
    useState<RequestCategory>('documentation');
  const busy = ['running', 'paused', 'repairing'].includes(state.status);
  const employees = companyRepository.getEmployees();
  const assigned = new Set(state.plan?.assignedEmployeeIds ?? []);
  const currentStage =
    state.plan?.stages[state.stageIndex] ??
    (state.status === 'awaiting_plan_approval'
      ? 'Plan awaiting Owner approval'
      : state.status === 'awaiting_clarification'
        ? 'Awaiting Owner Clarification'
        : 'Waiting');
  return (
    <section
      className="panel wide simulation-v2"
      aria-labelledby="owner-request-title"
    >
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Simulation Engine V2</p>
          <h2 id="owner-request-title">Owner request</h2>
        </div>
        <SimulationBadge />
      </div>
      <p className="truth-note">
        No AI agents, files, branches, tests or deployments are actually
        running.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          api.submit(request);
        }}
      >
        <label className="request-label" htmlFor="owner-request">
          Describe the work to simulate
        </label>
        <div className="request-row">
          <textarea
            id="owner-request"
            value={request}
            onChange={(event) => setRequest(event.target.value)}
            disabled={
              state.status !== 'idle' &&
              state.status !== 'cancelled' &&
              state.status !== 'approved' &&
              state.status !== 'rejected'
            }
            required
            rows={3}
            placeholder="Enter a development request…"
          />
          <button type="submit" disabled={busy || !request.trim()}>
            Classify request
          </button>
        </div>
      </form>
      {state.classification && (
        <div className="simulation-run" aria-live="polite">
          <div className="simulation-overview">
            <div>
              <span>Detected category</span>
              <strong>{pretty(state.classification.category)}</strong>
            </div>
            <div>
              <span>Confidence</span>
              <StatusBadge status={state.classification.confidence} />
            </div>
            <div>
              <span>Approval</span>
              <strong>{state.classification.approvalLevel}</strong>
            </div>
            <div>
              <span>Current phase</span>
              <strong>{currentStage}</strong>
            </div>
            <div>
              <span>Progress</span>
              <strong>{state.progress}%</strong>
            </div>
            <div>
              <span>Elapsed</span>
              <strong>{state.elapsedSeconds}s simulated</strong>
            </div>
          </div>
          <p>{state.classification.reason}</p>
          <label>
            Manual classification{' '}
            <select
              aria-label="Manual classification"
              value={state.manualCategory ?? state.classification.category}
              disabled={busy}
              onChange={(event) =>
                api.override(event.target.value as RequestCategory)
              }
            >
              {requestCategories.map((category) => (
                <option value={category} key={category}>
                  {pretty(category)}
                </option>
              ))}
            </select>
          </label>
          {state.classification.sensitive && (
            <div className="sensitive-warning">
              <strong>Sensitive · Gate 2 required</strong>
              <p>
                Real implementation is blocked until Stage B prerequisites
                exist. No database, security or production verification will be
                claimed.
              </p>
            </div>
          )}
          {state.status === 'awaiting_clarification' && (
            <form
              className="clarification-box"
              onSubmit={(event) => {
                event.preventDefault();
                api.clarify(answers, clarifiedCategory);
              }}
            >
              <h3>Awaiting Owner Clarification</h3>
              {clarificationQuestions(state.classification).map(
                (question, index) => (
                  <label key={question}>
                    {question}
                    <input
                      value={answers[index]}
                      required
                      onChange={(event) =>
                        setAnswers((items) =>
                          items.map((item, i) =>
                            i === index ? event.target.value : item,
                          ),
                        )
                      }
                    />
                  </label>
                ),
              )}
              <label>
                Reclassify as
                <select
                  value={clarifiedCategory}
                  onChange={(event) =>
                    setClarifiedCategory(event.target.value as RequestCategory)
                  }
                >
                  {requestCategories
                    .filter((category) => category !== 'unknown_mixed')
                    .map((category) => (
                      <option value={category} key={category}>
                        {pretty(category)}
                      </option>
                    ))}
                </select>
              </label>
              <button>Submit clarification</button>
            </form>
          )}
          {state.plan && (
            <div className="simulation-plan">
              <h3>Request-specific simulated plan</h3>
              <div className="plan-grid">
                <div>
                  <span>Business objective</span>
                  <p>{state.plan.businessObjective}</p>
                </div>
                <div>
                  <span>Scope</span>
                  <ul>
                    {state.plan.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Out of scope</span>
                  <ul>
                    {state.plan.outOfScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Dependencies</span>
                  <ul>
                    {state.plan.dependencies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Risks</span>
                  <ul>
                    {state.plan.risks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Approval gates</span>
                  <ul>
                    {state.plan.approvalGates.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Planned tests</span>
                  <ul>
                    {state.plan.plannedTests.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span>Deliverables</span>
                  <ul>
                    {state.plan.expectedDeliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
          <div className="button-row engine-controls">
            {state.status === 'awaiting_plan_approval' && (
              <button onClick={api.approvePlan}>Approve plan</button>
            )}
            {state.status === 'running' && (
              <>
                <button onClick={api.pause}>Pause</button>
                <button onClick={api.failTest}>Simulate test failure</button>
              </>
            )}
            {state.status === 'paused' && (
              <button onClick={api.resume}>Resume</button>
            )}
            {[
              'running',
              'paused',
              'repairing',
              'awaiting_plan_approval',
              'awaiting_clarification',
            ].includes(state.status) && (
              <button onClick={api.cancel}>Cancel</button>
            )}
            {state.status === 'ready' && (
              <>
                <button onClick={api.approve}>Approve changes</button>
                <button
                  onClick={() =>
                    api.requestChanges('Owner requested a new revision')
                  }
                >
                  Request changes
                </button>
                <button onClick={api.reject}>Reject</button>
              </>
            )}
            <button onClick={api.reset}>Reset simulation</button>
          </div>
          <div className="engine-dashboard">
            <section>
              <h3>Employee routing</h3>
              {employees.map((employee) => (
                <div className="list-row" key={employee.id}>
                  <span>
                    {employee.name}
                    {assigned.has(employee.id) && (
                      <small> · {currentStage}</small>
                    )}
                  </span>
                  <StatusBadge
                    status={
                      assigned.has(employee.id)
                        ? busy
                          ? 'active'
                          : 'reviewing'
                        : 'idle'
                    }
                  />
                </div>
              ))}
            </section>
            <section>
              <h3>Workflow timeline</h3>
              <ol className="compact-timeline">
                {state.plan?.stages.map((stage, index) => (
                  <li
                    key={stage}
                    data-state={
                      index < state.stageIndex
                        ? 'complete'
                        : index === state.stageIndex
                          ? 'current'
                          : 'upcoming'
                    }
                  >
                    <strong>{stage}</strong>
                    <small>
                      {index <= state.stageIndex
                        ? 'Processing simulated step'
                        : 'Pending'}
                    </small>
                  </li>
                ))}
              </ol>
              <h3>Activity, conversations & handoffs</h3>
              {state.messages.map((item) => (
                <article className="engine-message" key={item.id}>
                  <StatusBadge status={item.type} />
                  <strong>
                    {employees.find(
                      (employee) => employee.id === item.employeeId,
                    )?.name ?? item.employeeId}
                  </strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </section>
            <section>
              <h3>Live state</h3>
              <div className="list">
                <div className="list-row">
                  <span>Test state</span>
                  <StatusBadge status={state.testState} />
                </div>
                <div className="list-row">
                  <span>Repair attempts</span>
                  <strong>{state.repairAttempts} / 3</strong>
                </div>
                <div className="list-row">
                  <span>Pending clarification</span>
                  <strong>
                    {state.status === 'awaiting_clarification' ? 'Yes' : 'No'}
                  </strong>
                </div>
                <div className="list-row">
                  <span>Latest revision</span>
                  <strong>{state.revision}</strong>
                </div>
              </div>
              {state.viewChange && (
                <div className="ephemeral-change">
                  <p className="eyebrow">Latest View Changes item</p>
                  <h4>{state.viewChange.title}</h4>
                  <p>{state.viewChange.summary}</p>
                  <span>
                    Revision {state.viewChange.revision} ·{' '}
                    {state.viewChange.approvalState}
                  </span>
                </div>
              )}
            </section>
          </div>
          {state.status === 'blocked' && (
            <p className="blocked-message" role="alert">
              {state.classification.sensitive
                ? 'Planning complete — real execution blocked pending verified Authentication, Docker and Supabase access.'
                : 'Task Blocked after three repair attempts. Owner direction required.'}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

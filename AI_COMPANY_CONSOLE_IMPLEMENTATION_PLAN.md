# AI Company Console Implementation Plan

**Feature:** Feature 3 — AI Company Orchestrator and Owner Console  
**Status:** Proposed; awaiting human approval  
**Prepared by:** AI Delivery Director  
**Date:** 3 August 2026  
**Authority:** `PROJECT_PLAN.md`, `PROJECT_RULES.md`, `AI_COMPANY.md`, `ai/CEO.md`, all role definitions under `ai/executives/` and `ai/departments/`, all protocols under `ai/orchestration/`, and `ai/governance/owner-only-console-policy.md`

## Decision summary

Feature 3 is divided into two hard-gated stages:

- **Stage A — UI and workflow prototype:** may proceed after this plan is approved. It uses typed static mock repositories only and performs no authentication, persistence, orchestration, Git operation, command execution, API call, merge, or deployment. Every screen must state that all employee activity is simulated.
- **Stage B — Real orchestration:** planned here but not authorized for implementation. It remains blocked until local Docker/Supabase verification is available, Authentication is resumed and independently verified, the dedicated `owner` capability and RLS are approved, and the OpenAI/Codex/GitHub security and cost model receives the required human approvals.

Stage A is a local/preview prototype, not an owner-secured production console. It must not be deployed publicly or described as secure merely because its URL is unlinked or hidden.

## 1. Business objective

Create a private, owner-oriented control surface that makes AI-assisted software delivery visible, understandable, governable, and auditable without obscuring human authority.

The console should eventually allow the Human Owner to:

- Submit and inspect development requests.
- See how the CEO and Delivery Director classified and routed work.
- Understand which AI employee roles are active, idle, blocked, or reviewing.
- Follow tasks, messages, handoffs, review findings, test evidence, risks, approvals, usage, and cost.
- Approve, reject, cancel, or request changes at explicit gates.
- Prevent merge and production release unless all applicable human approvals and quality/security gates are satisfied.

The console must not imply autonomous corporate authority. AI employees recommend, implement within scope, and report evidence. Humans retain authority over scope, security/privacy risk, sensitive changes, merge, and production release.

### Success outcomes

1. Stage A demonstrates the complete information architecture and owner workflow using deterministic mock scenarios.
2. Simulated work is unmistakable and cannot trigger real external or repository side effects.
3. Stage B has a reviewable security, persistence, orchestration, Git, observability, failure, and cost architecture before any provider integration is attempted.
4. The console remains separate from public, member, course-leader, and website-administrator experiences.

## 2. Stage A scope — UI and workflow prototype

### 2.1 Included

- `/company` executive dashboard.
- Current development request and executive summary.
- Overall task progress with counts and accessible progress descriptions.
- Employee status cards for active, idle, blocked, and reviewing states.
- Department groupings based on the Markdown role catalogue.
- Task timeline and structured activity events.
- Employee-to-employee messages and formal handoffs.
- Approval queue with simulated approve, reject, cancel, and request-changes controls.
- Review findings, test results, risks, and blockers.
- Employee directory/detail pages.
- Task list/detail pages.
- Activity feed and prototype settings page.
- Typed static mock repository interfaces and deterministic fixture data.
- Responsive, accessible UI states for empty, loading-preview, populated, filtered, blocked, rejected, cancelled, and completed scenarios.
- Persistent visible simulation labels at page, activity, status, and action levels.

### 2.2 Stage A control behavior

Owner controls are interaction prototypes only:

- They may update ephemeral Client Component state for demonstrating confirmation, result, and disabled states.
- A page refresh restores canonical mock data.
- They must not call a Server Action, Route Handler, provider SDK, Supabase, GitHub, filesystem API, shell command, OpenAI, Codex, or any network mutation.
- Confirmation copy must say “Simulated” and state that no real task, agent, branch, merge, or deployment is affected.
- The prototype must not claim the acting person is authenticated or authorized.

### 2.3 Explicitly excluded

- Authentication, owner provisioning, MFA, reauthentication, or session integration.
- Supabase clients, database schema, migrations, RLS, Storage, Edge Functions, or realtime.
- OpenAI API, Agents SDK, Codex, model calls, tool calls, or streaming provider events.
- GitHub API/App integration, branch/worktree creation, commits, pushes, pull requests, merges, or deployments.
- Shell execution, file editing, automatic testing, repair loops, or cancellation of real processes.
- Secrets, API keys, tokens, provider account configuration, or real usage/cost data.
- Public deployment or navigation from the public website.
- Changes to paused Authentication implementation or migrations.

### 2.4 Simulation truthfulness requirements

- A persistent banner states: **“Prototype mode — all activity, employees, approvals, tests, costs, and timelines shown here are simulated.”**
- Simulated status badges include an accessible text label; color alone is never the differentiator.
- Mock timestamps and costs are labeled as examples.
- No animated “typing,” pulsing “live,” or streaming treatment may suggest a real agent is operating.
- The activity feed uses “Simulated event” terminology.
- Settings must show all integrations as “Not connected.”
- Empty/error states must not invent provider failures.

## 3. Stage B scope — real orchestration

Stage B is planned but not approved for implementation.

### 3.1 Preconditions

All of the following are required before Stage B begins:

1. Local Docker and Supabase verification are available.
2. Paused Authentication is resumed, migrations replay successfully, and identity/RLS tests pass.
3. A dedicated database-authoritative `owner` capability is approved and implemented independently from `administrator`.
4. Owner MFA, secure session validation, and reauthentication for consequential actions are designed and verified.
5. Threat model, data classification, retention, deletion, audit, and incident requirements are approved.
6. OpenAI/Codex integration option, model policy, tool permissions, cost budgets, and provider data-handling terms are approved.
7. GitHub App or equivalent least-privilege integration and protected-branch workflow are approved.
8. Sandbox/runner architecture for file and command operations receives technical and security approval.
9. An ADR records the orchestration runtime and provider decisions.

### 3.2 Included after approval

- Owner-authenticated request submission and explicit execution gates.
- Role-based routing from versioned Markdown role definitions.
- Persistent tasks, assignments, employee runs, messages, handoffs, approvals, reviews, tests, risks, logs, usage, and costs.
- OpenAI Agents SDK or approved Codex subagent orchestration through a server-only adapter.
- Controlled GitHub branch/worktree and pull-request workflow.
- Sandboxed file editing and allowlisted command execution.
- Test-and-repair loops capped at three automatic repair attempts per failure.
- Streaming normalized activity events to the owner console.
- Cancellation, timeout, retry, recovery, and abandoned-run reconciliation.
- Append-only audit evidence for consequential actions.
- Usage and cost reporting against task, employee run, model, and billing period.

### 3.3 Still excluded without separate approval

- Autonomous merge to a protected branch.
- Autonomous production deployment, DNS changes, migration deployment, secret rotation, or destructive data operations.
- Any provider access from the browser.
- AI access for website administrators, content editors, course leaders, or members.
- Production data, member records, contact submissions, private resources, credentials, or pastoral information in prompts.
- Self-approval by the authoring agent for sensitive work.

## 4. Route structure

```text
/company
  Executive dashboard and current request

/company/tasks
  Task register, status filters, department/employee filters

/company/tasks/[taskId]
  Task brief, progress, timeline, assignments, messages, handoffs,
  findings, tests, risks, approval gates, and executive outcome

/company/employees
  Company directory grouped by executive/department ownership

/company/employees/[employeeSlug]
  Role charter, permitted scope, current assignment, status,
  evidence, handoffs, and recent simulated activity

/company/approvals
  Pending and historical approval decisions, consequences,
  required approvers, conditions, and immutable decision summaries

/company/activity
  Filterable normalized event stream

/company/settings
  Prototype/integration status, orchestration limits, budget display,
  repository policy summary, and security readiness checklist
```

### Route rules

- Stage A routes render from static repositories and must be marked `noindex`.
- No `/company` link appears in public, member, or administrator navigation.
- Stage A includes no security theater such as a client-only owner guard.
- Stage B applies a server authorization guard to every page, nested layout, Server Action, Route Handler, stream endpoint, and mutation service.
- Unknown IDs/slugs return an accessible non-revealing console 404.
- Stage B responses are dynamic, private, `no-store`, and never placed in a shared public cache.

## 5. Component architecture

### 5.1 Route shell

- `CompanyConsoleLayout` — console-only visual shell; never reused as website administration.
- `PrototypeModeBanner` — persistent Stage A simulation disclosure.
- `CompanySidebar` / `CompanyMobileNavigation` — route navigation and current state.
- `OwnerContextPanel` — Stage A says “Owner verification unavailable in prototype”; Stage B shows verified owner/session state without exposing identifiers unnecessarily.
- `ConsoleBreadcrumbs` — task/employee context.

### 5.2 Dashboard components

- `CurrentRequestCard`
- `ExecutiveSummaryPanel`
- `OverallProgressPanel`
- `DepartmentStatusBoard`
- `EmployeeStatusCard`
- `ApprovalQueuePreview`
- `RiskAndBlockerPanel`
- `TestResultSummary`
- `RecentActivityFeed`

### 5.3 Task components

- `TaskTable` with a responsive card alternative.
- `TaskStatusBadge`
- `TaskBriefPanel`
- `TaskProgressSteps`
- `TaskTimeline`
- `AssignmentRoster`
- `MessageThread`
- `HandoffCard`
- `ReviewFindingList`
- `TestRunPanel`
- `RiskRegister`
- `ApprovalGatePanel`
- `DecisionControls`

### 5.4 Employee components

- `DepartmentGroup`
- `EmployeeDirectoryCard`
- `EmployeeRoleSummary`
- `EmployeeScopePanel`
- `EmployeeAssignmentPanel`
- `EmployeeEvidenceFeed`
- `EmployeeHandoffHistory`

### 5.5 Approval components

- `ApprovalQueue`
- `ApprovalRequestCard`
- `ApprovalImpactSummary`
- `ApprovalDecisionDialog`
- `RequestChangesForm`
- `CancelTaskDialog`
- `DecisionReceipt`

Stage A dialogs modify only local mock state. Stage B dialogs submit validated server mutations after owner authorization and, where consequential, recent reauthentication.

### 5.6 Rendering boundaries

- Server Components are the default for reading repository data and composing pages.
- Client Components are limited to filtering, disclosures, dialogs, tabs, and Stage A ephemeral decision simulation.
- Domain status semantics and transition rules live in the company module, not presentation components.
- Components consume typed DTOs/repository interfaces, not static fixture imports or future database rows directly.

## 6. Mock data models

Stage A uses readonly TypeScript models with constrained unions and ISO timestamps.

### 6.1 Core identifiers and status unions

- `DevelopmentRequestId`, `TaskId`, `EmployeeId`, `EmployeeSlug`, `DepartmentId`, `RunId`, `MessageId`, `ApprovalId`, `FindingId`, `TestRunId`, `RiskId`, `ActivityEventId`.
- Employee status: `active | idle | blocked | reviewing`.
- Workflow status: `queued | planning | awaiting_owner_approval | in_progress | blocked | under_review | testing | ready_for_owner_review | approved | rejected | cancelled | completed`.
- Approval outcome: `pending | approved | approved_with_conditions | changes_requested | rejected | cancelled`.
- Finding severity: `critical | high | medium | low | informational`.
- Test result: `queued | running | passed | failed | skipped | blocked`.
- Risk status: `open | mitigating | accepted_by_authorized_human | resolved`.
- Activity source: `simulated | system | employee | owner`.

### 6.2 Models

**DevelopmentRequest**

- ID, title, business objective, requested scope, prohibited scope, submitted timestamp, status, current stage, progress summary, owner decisions required, linked tasks, and explicit `simulationMode`.

**Department**

- ID, name, mandate, display order, employee IDs, active-task count, blocked count, and aggregate status.

**Employee**

- ID, slug, display name, role title, department, reporting line, mission, responsibilities, owned domains, allowed paths, prohibitions, required collaborators, status, assignment IDs, and source Markdown path.

**Task**

- ID, request ID, title, objective, acceptance criteria, status, priority, owning employee, collaborators, reviewers, dependencies, scope paths/domains, prohibited actions, planned verification, progress percent for display only, created/updated timestamps, and current blocker.

**EmployeeRun**

- ID, task ID, employee ID, attempt number, run status, started/ended timestamps, normalized current step, evidence summary, stop reason, token/usage estimate, and `isSimulated`.

**Message**

- ID, task ID, sender employee/owner, recipient employee/department/owner, timestamp, message type, subject, concise body, linked evidence, and simulation source.

**Handoff**

- ID, task ID, from/to employee, outcome, files/domains, decisions, impacts, exact tests and results, unrun checks, risks, required reviewers, required approvals, and timestamp.

**ApprovalRequest**

- ID, task/request ID, gate type, requested action, impact summary, requested by, required human authority, prerequisites, status, conditions, decision timestamp, decision reason, and reauthentication requirement.

**ReviewFinding**

- ID, task ID, reviewer, discipline, severity, title, evidence, impact, recommendation, status, resolution evidence, and release-blocking flag.

**TestRun**

- ID, task ID, command label, suite, environment, status, started/ended timestamps, passed/failed/skipped counts, redacted summary, artifact references, repair attempt count, and blocker.

**Risk**

- ID, task/request ID, category, severity, description, likelihood, impact, mitigation, owner, status, decision needed, and authorized risk acceptor where applicable.

**ActivityEvent**

- ID, request/task/run correlation IDs, event type, actor, timestamp, concise summary, source, visibility, and redacted metadata.

**ExecutiveSummary**

- Feature requested, business goal, departments involved, files affected, database/security/accessibility/performance impact, tests completed/unrun, risks, blockers, decisions, and human approvals required.

### 6.3 Static repository interfaces

- `CompanyOverviewRepository`
- `DevelopmentRequestRepository`
- `TaskRepository`
- `EmployeeDirectoryRepository`
- `ApprovalRepository`
- `ActivityRepository`
- `ReviewRepository`
- `TestEvidenceRepository`
- `RiskRepository`

Each interface exposes only query methods needed by pages. Stage A static adapters return frozen fixtures and deterministic ordering. No generic mutable store is introduced.

## 7. Future database models

Stage B persistence should use a dedicated schema or clearly prefixed tables reviewed through the normal migration process. Final names require Database, Supabase/RLS, Security, Privacy, and Human Technical approval.

### 7.1 Proposed entities

- `company_development_requests`
- `company_tasks`
- `company_task_dependencies`
- `company_task_assignments`
- `company_employee_roles`
- `company_employee_role_versions`
- `company_employee_runs`
- `company_messages`
- `company_handoffs`
- `company_approval_requests`
- `company_approval_decisions` (append-only)
- `company_review_findings`
- `company_test_runs`
- `company_risks`
- `company_activity_events` (append-only)
- `company_usage_records`
- `company_cost_budgets`
- `company_execution_leases`
- `company_audit_events` (append-only)

### 7.2 Data rules

- UUID primary keys and `timestamptz` timestamps.
- Human owner identity references verified `profiles`, but `owner` capability is stored in a dedicated database-authoritative assignment, not inferred from administrator.
- Task and run status transitions are constrained; terminal states cannot silently return to active states.
- Approval decisions are appended, never overwritten. A superseding decision references its predecessor.
- Employee role versions store content hashes and approved snapshots of role instructions used for each run.
- Provider run IDs, GitHub identifiers, and worktree paths are server-only and minimally exposed.
- Logs store normalized, redacted events—not hidden chain-of-thought, raw secrets, full prompts containing sensitive material, or unbounded terminal output.
- Usage records are immutable provider observations or reconciled estimates, denominated in provider units and currency with model/rate version.
- Retention periods are not invented; Privacy and the Human Owner must approve them before collection.

### 7.3 RLS direction

- Enable RLS on every exposed console table.
- Only the authenticated active Owner may read ordinary console records.
- Browser clients receive no direct insert/update/delete authority for consequential records.
- State transitions occur through narrowly scoped server services or reviewed database functions.
- Service-role use, if required for orchestration workers, remains server-only and uses explicit tenant/project scoping even for a single-owner V1.
- Website administrators, content editors, course leaders, members, visitors, and suspended accounts receive no console access.
- Policy tests cover unauthenticated, member, course leader, administrator without owner, owner, suspended owner, and revoked owner cases.

## 8. Orchestration architecture

### 8.1 Logical flow

```text
Human Owner
  -> Owner-only Next.js console
  -> authorized Server Action / Route Handler
  -> Orchestration application service
       |- Request classifier / CEO policy
       |- Delivery planner
       |- Role router
       |- Approval gate engine
       |- Run scheduler and lease manager
       |- Provider adapter (OpenAI/Codex)
       |- Workspace/Git adapter
       |- Test and repair controller
       |- Event normalizer / redactor
       |- Usage and cost meter
  -> Queue/worker execution boundary
  -> isolated repository worktree and command sandbox
  -> GitHub pull-request adapter
  -> Supabase persistence + realtime/event stream
  -> console read model
```

### 8.2 State machine

1. Owner submits request.
2. CEO classification produces a bounded business outcome and required departments.
3. Delivery Director proposes task decomposition and acceptance criteria.
4. Owner approves the plan where Gate 1 applies.
5. Scheduler activates only required roles.
6. Employees execute bounded tasks in isolated workspaces.
7. Independent reviewers produce findings.
8. QA runs required checks.
9. Repair controller may authorize at most three automatic repair attempts for the same failed gate.
10. CEO creates an executive summary.
11. Owner approves, requests changes, rejects, or cancels.
12. Approved automation may open/update a pull request; merge remains human-gated.
13. Production release requires a separate explicit Gate 4 decision.

### 8.3 Control boundaries

- The console never executes provider or Git commands directly from a Client Component.
- Orchestration services validate current persisted state and approval prerequisites before every transition.
- Workers use expiring execution leases and idempotency keys.
- Provider output is untrusted input and cannot alter governing instructions, permissions, or approval requirements.
- Tool permissions are role- and task-scoped; they are not inferred from model text.
- The scheduler stops when budgets, timeout, cancellation, security findings, or approval gates require it.

## 9. Employee activation and routing

### 9.1 Role catalogue

Role definitions are versioned from:

- `ai/CEO.md`
- `ai/executives/*.md`
- `ai/departments/**/*.md`
- `ai/orchestration/*.md`
- applicable governing documents and task brief

The router parses structured headings into a validated role manifest containing mission, responsibilities, owned domains, allowed paths, prohibitions, collaborators, success criteria, and reporting requirements. Markdown is configuration input, not executable authority.

### 9.2 Activation rules

- CEO classifies scope and proposes departments.
- Delivery Director creates tasks and resolves file ownership/dependencies.
- Only roles needed for the request become active.
- Idle roles do not receive provider runs or consume budget.
- Each task has one accountable implementation owner and named reviewers.
- Two employees may not edit the same files concurrently unless the Delivery Director defines coordination and ownership boundaries.
- Sensitive changes require independent domain reviewers and human approvals defined in `AI_COMPANY.md`.

### 9.3 Routing examples

- Public redesign: Creative Director, Product, UX, Accessibility, Public Website, Performance/Platform, QA.
- Authentication: Architect, Identity, Database, Supabase/RLS, Security, Privacy, Unit/Integration, Playwright.
- Content-only change: Product, Public Website, Accessibility, QA.
- Console Stage A: Delivery Director, Chief Architect, Product, UX, Accessibility, Next.js Platform, Administration/Application UI owner, Security reviewer, Unit/Playwright QA.
- Console Stage B: all Stage A roles plus Identity, Database, Supabase/RLS, Integration, Security, Privacy, Observability/Recovery, Release, and Human Technical/Security/Release approvers.

### 9.4 Run context

Each run receives only:

- Governing documents required for the role.
- Approved task brief and acceptance criteria.
- Relevant repository context and allowed paths.
- Explicit prohibited actions.
- Tool capability allowlist.
- Budget, timeout, retry/repair limit, and required output schema.

It must not receive unrelated secrets, production data, member/contact records, or other employees’ private scratch reasoning.

## 10. OpenAI/Codex integration strategy

### 10.1 Decision gate

Before implementation, compare and record an ADR for:

- OpenAI Agents SDK with explicit tools, handoffs, tracing controls, and server-side API authentication.
- Codex subagent/task orchestration where supported by the approved deployment environment.
- A hybrid adapter only if it reduces risk and avoids duplicate orchestration semantics.

The application depends on an internal `AgentProvider` interface; pages and domain workflows do not depend on provider-specific SDK types.

### 10.2 Authentication and secrets

- Provider API keys remain server-only in an approved environment secret store.
- No key, project identifier that should remain private, authorization header, or provider response secret reaches the browser, logs, fixtures, or database.
- Use a dedicated project/service identity with least privilege and environment-specific budgets.
- Key rotation and incident procedures are documented before production use.

### 10.3 Provider request policy

- Model allowlist by task type and risk.
- Fixed system/governance instructions assembled server-side.
- Structured outputs validated before state transitions.
- Tool calls independently authorized by the orchestration service.
- Prompt and response redaction before durable logging.
- No hidden chain-of-thought collection; retain decisions, concise reasoning summaries, evidence, and handoffs only.
- Idempotency/correlation IDs on provider requests where available.
- Retries limited to transient failures with bounded exponential backoff and jitter; repair attempts are counted separately.

### 10.4 Streaming

- Provider-specific events are normalized into safe activity events.
- Stream only user-safe summaries, status changes, bounded tool descriptions, evidence links, and usage counters.
- Never stream raw secrets, environment values, full terminal output, sensitive diffs, hidden reasoning, or unreviewed personal data.
- Persist the authoritative event before or atomically with broadcast where practical, so reconnecting clients can resume by cursor.

## 11. GitHub integration

### 11.1 Authentication

- Prefer a GitHub App with installation-scoped, short-lived tokens over a personal access token.
- Minimal permissions: repository contents, pull requests, checks/statuses, and metadata only as required.
- Merge/admin/environment permissions are omitted unless separately approved and still human-gated.
- Tokens never enter provider prompts or browser responses.

### 11.2 Branch and worktree strategy

- One approved development request maps to a short-lived feature branch.
- Parallel tasks use isolated Git worktrees/branches only when file ownership and dependencies permit.
- Branch names are generated from validated task IDs and safe slugs.
- Workers begin from a recorded base commit and cannot rewrite shared history.
- Each run records base commit, branch, worktree identifier, changed files, and resulting commit(s).
- Uncommitted human changes are detected and never overwritten or absorbed without explicit scope.
- Worktree cleanup occurs only after terminal state and evidence retention, with validated paths and recoverable procedures.

### 11.3 Commit and pull-request flow

- Commits are cohesive, imperative, and scoped to the assigned task.
- Automated commits identify the task/run in metadata without pretending to be a human reviewer.
- Pull requests include scope, linked acceptance criteria, test evidence, security/privacy/accessibility/performance impact, migration/RLS impact, rollback notes, and required approvers.
- Protected branch rules and CI remain authoritative.
- Owner approval in the console does not bypass GitHub branch protection or mandatory domain reviewers.
- Merge requires explicit human approval after required checks pass.
- Production deployment requires a distinct explicit release approval.

## 12. Owner-only security model

### 12.1 Dedicated capability

- `owner` is a dedicated capability, not the `administrator` role and not inherited by website administrators.
- Visitor, member, course leader, administrator, and owner are independently evaluated states/capabilities.
- Owner assignment and revocation are audited sensitive actions with a bootstrap/recovery runbook.
- The last-owner and owner-recovery policies require explicit design and human approval before implementation.

### 12.2 Enforcement layers

1. Secure authenticated session validation on the server.
2. Active-account check.
3. Database-authoritative owner capability check.
4. Server authorization on layout/page reads.
5. Repeated server authorization on every action, API route, stream, download, and provider/Git operation.
6. RLS on console records.
7. Recent reauthentication for request execution, approval, cancellation of active work, merge, secret/integration changes, and release.
8. MFA for Owner before production use.
9. CSRF/origin protections and POST-only state changes.
10. Rate limits, idempotency keys, audit events, and anomaly monitoring.

### 12.3 Additional protections

- No public navigation or sitemap entry.
- `noindex`, `no-store`, restrictive caching, and no sensitive data in metadata.
- Generic 404/unauthorized behavior that does not disclose console records.
- Content Security Policy and existing security headers maintained.
- Approval reason fields are bounded, validated, and safely rendered.
- All secrets and provider credentials are server-only.
- Audit logs are append-only to ordinary application actors.
- Consequential actions show exact impact and require deliberate confirmation.

Stage A cannot satisfy this model and therefore remains non-production and simulation-only.

## 13. Approval workflow

### 13.1 Gates

- **Gate 1 — Plan approval:** before non-trivial implementation/execution.
- **Gate 2 — Sensitive-change approval:** before implementing or merging authentication, authorization, RLS, migrations, secrets, infrastructure, destructive actions, or production configuration.
- **Gate 3 — Merge approval:** after final report, diff, reviews, and tests.
- **Gate 4 — Production release approval:** always separate and explicit.

### 13.2 Outcomes

- Approve.
- Approve with conditions.
- Request changes.
- Reject.
- Cancel.

Silence, elapsed time, AI confidence, green tests, or a previous gate never implies approval at a later gate.

### 13.3 Transition behavior

- **Approve:** records the exact object/version, conditions, approver, timestamp, and next permitted transition.
- **Approve with conditions:** blocks downstream transition until each condition is satisfied and independently evidenced.
- **Request changes:** creates a linked revision task and returns work to planning or implementation without erasing prior evidence.
- **Reject:** terminal for that proposal/version; resubmission requires a new version.
- **Cancel:** requests cooperative cancellation; active workers stop at a safe boundary, and final cancellation status is recorded only after reconciliation.

### 13.4 Separation of duties

- AI agents cannot approve on behalf of humans.
- An implementation author is not the sole reviewer of sensitive work.
- Security/Privacy risk can be accepted only by the Human Security & Privacy Approver.
- Technical architecture/migration approval belongs to the Human Technical Approver.
- Production belongs to the Human Release Approver.
- If one person holds multiple human roles, the console still records which authority each decision exercises.

## 14. Failure and rollback behavior

### 14.1 Failure classes

- Validation or scope failure.
- Provider unavailable/rate-limited/malformed output.
- Worker crash or lost lease.
- Tool permission denial.
- File conflict or dirty worktree.
- Command/test failure.
- Git/GitHub failure.
- Budget exhaustion.
- Timeout or owner cancellation.
- Security/privacy stop condition.
- Database/event-stream interruption.

### 14.2 Automatic repair

- A failed test may enter an automatic diagnose-and-repair loop only if the task and tool permissions allow it.
- Maximum **three** repair attempts for the same failure signature.
- Each attempt records diagnosis summary, changes, command, result, usage, and cost.
- Attempts may not delete/skip tests, weaken assertions, disable security/accessibility/lint rules, or expand scope.
- After attempt three, the task becomes blocked and requires human direction.
- Critical/high security findings bypass automatic repair when investigation could increase exposure; they stop and escalate.

### 14.3 Cancellation and timeout

- Cancellation writes intent first, signals the worker, prevents new tool calls, and waits for a bounded safe-stop acknowledgement.
- Commands use process-group/job control so children are terminated safely.
- A timed-out run loses its lease and may not later publish results.
- Partial filesystem changes remain isolated in the task worktree for inspection; they are not merged or silently discarded.
- Provider runs that cannot be cancelled are marked cancellation-pending and their late events ignored except for usage reconciliation.

### 14.4 Recovery

- Reconciler identifies stale leases, orphaned worktrees, incomplete events, provider runs, and GitHub operations.
- Idempotent transitions prevent duplicate tasks, approvals, commits, and pull requests.
- Recovery resumes from the last durable checkpoint or creates a new run attempt; it never fabricates completion.
- Application rollback and database rollback remain separate plans.
- No production rollback or data mutation occurs without release authority.

## 15. Testing strategy

### 15.1 Stage A unit/component tests

- Model/schema validation and unique IDs/slugs.
- Repository sorting, filtering, lookup, department grouping, and aggregate counts.
- Status badge labels and status-to-visual mappings.
- Progress calculations and terminal-state handling.
- Timeline chronological ordering.
- Approval queue filtering and simulated transition behavior.
- Simulated controls cannot call network, Server Actions, or external adapters.
- Persistent prototype disclosure is present on every route.
- Message, handoff, finding, test, risk, and executive-summary rendering.
- Empty, blocked, rejected, cancelled, and completed states.

### 15.2 Stage A Playwright tests

- Navigate every `/company` route on desktop and mobile.
- Open task and employee details from list pages.
- Filter tasks/employees/activity without losing accessible names/state.
- Simulate approve, reject, request changes, and cancel; verify confirmation and reset-on-refresh.
- Verify no mutation network request and no real activity claim.
- Keyboard navigation, dialogs, Escape/focus return, focus order, landmarks, headings, tables/cards, and status announcements.
- 320px layout, 200% zoom, text spacing, reduced motion, and high contrast.
- Unknown task/employee routes return accessible 404.
- No `/company` link appears in public navigation or sitemap.

### 15.3 Stage B tests before release

- Owner versus administrator/member/unauthenticated/suspended/revoked authorization matrix.
- RLS positive and negative tests for every console table.
- MFA and recent-reauthentication gates.
- CSRF, origin, rate-limit, IDOR, replay, and approval-version tests.
- Provider adapter contract tests with deterministic fakes plus approved non-production live smoke tests.
- Tool allowlist and prohibited-path tests.
- Dirty worktree, branch collision, protected-branch, and GitHub permission tests.
- Command sandbox, timeout, cancellation, child-process cleanup, and output-redaction tests.
- Repair loop proves maximum three attempts and prohibited weakening behavior.
- Cost budget, token cap, concurrency cap, and emergency-stop tests.
- Stream reconnect/cursor, ordering, deduplication, and redaction tests.
- Crash, stale lease, orphan reconciliation, and idempotency tests.
- Audit completeness for submission, execution, approval, cancellation, PR, merge, and release decisions.
- Secret scanning and dependency review.

### 15.4 Quality gates

- Prettier, zero-warning ESLint, strict TypeScript, Vitest, production build, Playwright, accessibility automation/manual review, security tests, dependency/secret scans.
- Stage B additionally requires migration replay, generated-type verification, RLS matrix, backup/recovery readiness, provider/GitHub non-production tests, and observability evidence.
- No flaky test is retried into acceptance without an owner and expiry.

## 16. Cost controls

### 16.1 Pre-execution controls

- Owner-visible estimated budget by request/task.
- Model allowlist and maximum model tier by task category.
- Maximum tokens/input size/output size per run.
- Maximum active runs globally and per request.
- Maximum wall-clock duration and tool-call count.
- Maximum three automatic repair attempts.
- Daily and monthly hard spending caps with lower warning thresholds.
- Owner approval required to increase a request budget.

### 16.2 Runtime controls

- Meter usage per provider request, employee run, task, feature, and environment.
- Stop scheduling before the next call if remaining budget cannot cover the configured allowance.
- Cache/reuse approved deterministic context where safe without caching sensitive user data.
- Route simple classification/summarization tasks to the lowest approved capable model.
- Idle roles consume no model calls.
- Prevent runaway delegation depth and circular handoffs.
- Circuit breakers for abnormal error, retry, token, or cost rates.

### 16.3 Reporting and reconciliation

- Show estimated versus actual usage and cost, model/rate version, adjustments, and incomplete provider reconciliation.
- Reconcile provider billing records asynchronously where APIs permit.
- Costs are informational until reconciled; the UI distinguishes estimates from provider-confirmed values.
- Alerts at configurable percentages of task, daily, and monthly budgets.
- Emergency kill switch prevents new runs without cancelling evidence review.

## 17. Risks

| Risk                                                        | Severity                     | Mitigation / gate                                                                                                    |
| ----------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Stage A appears operational or owner-secured                | High                         | Persistent simulation banner, local-only/no public deployment, no server mutations, explicit acceptance tests.       |
| Administrator gains owner console access                    | Critical                     | Dedicated owner capability, server checks everywhere, RLS matrix, no inheritance from administrator.                 |
| Provider/API secret exposure                                | Critical                     | Server-only secret store, strict adapters, redaction, secret scanning, never include keys in prompts/browser/logs.   |
| Prompt injection causes unsafe tool use                     | Critical                     | Provider output is untrusted; orchestration service enforces tool/path/command/approval policies independently.      |
| Agent overwrites human or paused Authentication work        | High                         | Dirty-tree detection, scoped worktrees, path allowlists, file ownership, explicit paused-file denylist.              |
| Unauthorized merge/deployment                               | Critical                     | Protected branches, GitHub least privilege, separate human merge and release gates, audit evidence.                  |
| Runaway cost or delegation                                  | High                         | Budgets, concurrency/depth limits, call/token/time caps, circuit breakers, kill switch, usage reconciliation.        |
| Infinite repair loop or test weakening                      | High                         | Maximum three attempts, immutable evidence, rule enforcement, blocked escalation, independent QA.                    |
| Sensitive data enters prompts/logs/traces                   | High                         | Data classification, context minimization, synthetic data, redaction, bounded structured events, approved retention. |
| Raw chain-of-thought is exposed                             | Medium                       | Store only decisions, concise summaries, evidence, and handoffs; normalized event schema.                            |
| Cancellation leaves live processes/worktrees                | High                         | Execution leases, process-group cancellation, reconciler, isolated worktrees, stale-run fencing.                     |
| Duplicate approval/commit/PR after retry                    | High                         | Idempotency keys, versioned approvals, unique constraints, state machine, provider/Git reconciliation.               |
| Stale role Markdown silently changes behavior               | High                         | Content hash/version snapshot per run; approval required for material role/governance changes.                       |
| Streaming leaks data or misorders state                     | High                         | Persisted normalized events, cursors, deduplication, redaction, authoritative state separate from stream.            |
| Database/RLS cannot be verified while Docker is unavailable | Critical blocker for Stage B | Do not implement Stage B; Stage A remains static and non-production.                                                 |
| AI self-review is mistaken for independent/human approval   | High                         | Role attribution, reviewer separation, human authority labels, explicit gate records.                                |

## 18. Acceptance criteria

### 18.1 Stage A

- [ ] All suggested `/company` routes exist and use typed static mock repositories.
- [ ] Dashboard shows current request, progress, employees, departments, timeline, messages/handoffs, approvals, findings, tests, risks/blockers, and executive summary.
- [ ] Employee detail and task detail pages are complete.
- [ ] Active, idle, blocked, and reviewing states are visually and textually distinct.
- [ ] Approve, reject, cancel, and request-changes controls demonstrate accessible ephemeral workflows only.
- [ ] Every console route and activity surface clearly states that activity is simulated.
- [ ] Refresh restores mock state; no mutation persists.
- [ ] No OpenAI, Codex, GitHub, Supabase, database, filesystem, shell, or other external mutation occurs.
- [ ] No API keys or integration secrets exist in client/server code, fixtures, logs, or documentation.
- [ ] `/company` is absent from public navigation and sitemap and remains `noindex`.
- [ ] Console is not presented as authenticated, authorized, production-ready, or safe for public deployment.
- [ ] Responsive behavior, keyboard use, focus, status announcements, contrast, reduced motion, zoom, and semantic structure meet WCAG 2.2 AA requirements.
- [ ] Lint, typecheck, Vitest, production build, Playwright prototype journeys, and accessibility checks pass.
- [ ] Paused Authentication and Supabase files/migrations are unchanged.
- [ ] Stage A receives human Product/Technical approval before merge and is not publicly deployed.

### 18.2 Stage B planning readiness

- [ ] Stage B remains unimplemented.
- [ ] Owner authorization, MFA, reauthentication, RLS, provider, GitHub, sandbox, audit, retention, streaming, recovery, and cost decisions are captured in approved ADRs/specifications.
- [ ] Docker/Supabase verification and paused Authentication completion are proven prerequisites.
- [ ] Threat model and permission matrices are approved.
- [ ] Provider and GitHub credentials use least privilege and approved secret stores.
- [ ] Maximum three automatic repair attempts is enforced by persisted orchestration state.
- [ ] Human approval is required before merge and separately before production deployment.

## 19. Phased implementation sequence

### Phase 0 — Human plan approval

- Review this plan for scope, architecture, prototype truthfulness, security boundaries, and Stage B gates.
- Confirm whether Stage A may exist in preview environments or local development only; default is local only.
- Confirm accountable Product Owner and Human Technical Approver.

**Exit:** explicit Gate 1 approval for Stage A only.

### Phase 1 — Stage A domain contracts and fixtures

- Define status unions, DTOs, validators, transition descriptions, repository interfaces, and deterministic mock fixtures.
- Map employee fixtures to every Markdown role and department.
- Add model/repository tests.

**Owners:** Product Analyst, Chief Architect, Next.js Platform Engineer.  
**Review:** Quality, Security for simulation boundaries.

### Phase 2 — Stage A console shell and information architecture

- Build isolated console layout, responsive navigation, prototype banner, breadcrumbs, page metadata, and empty/error patterns.
- Ensure no public navigation/sitemap exposure.

**Owners:** UX/UI Engineer, Next.js Platform Engineer.  
**Review:** Accessibility, Product, Architecture.

### Phase 3 — Stage A dashboard, tasks, and employees

- Implement dashboard panels, task register/detail, employee directory/detail, department grouping, status cards, progress, timeline, messages, and handoffs.

**Owners:** Application/Console Engineer, Product.  
**Review:** UX, Accessibility, Quality.

### Phase 4 — Stage A approvals, reviews, activity, and settings

- Implement simulated decision dialogs, approval queue, findings, test evidence, risks, executive summary, activity feed, and disconnected integration/settings display.
- Prove that controls have no durable or external effect.

**Owners:** Application/Console Engineer.  
**Review:** Security, Accessibility, Quality, Delivery Director.

### Phase 5 — Stage A hardening and human review

- Complete Vitest, Playwright, accessibility, responsive, performance, no-network-mutation, noindex, and public-isolation verification.
- Produce screenshots and implementation evidence.
- Obtain human Product/Technical approval before merge.

**Exit:** Stage A accepted as a non-production prototype. No Stage B authorization is implied.

### Phase 6 — Stage B discovery and ADRs (blocked)

- Resume only after Docker/Supabase and Authentication prerequisites pass.
- Produce owner capability/RLS specification, threat model, retention decisions, provider ADR, GitHub App design, worker/sandbox ADR, streaming/event schema, budget policy, and recovery runbooks.

**Required humans:** Product Owner, Human Technical Approver, Human Security & Privacy Approver.

### Phase 7 — Stage B identity and persistence foundation (blocked)

- Implement/verify owner capability, MFA/reauthentication, console schema, RLS, audit, and policy tests.
- No provider or Git execution until this layer receives sensitive-change approval.

### Phase 8 — Stage B provider orchestration in isolated development (blocked)

- Implement provider adapter, role routing, scheduler, leases, normalized events, budgets, and deterministic fake-provider tests.
- Add narrowly scoped non-production provider smoke tests after secret approval.

### Phase 9 — Stage B Git/worktree and test-repair execution (blocked)

- Implement GitHub App, isolated worktrees, command sandbox, test controller, three-attempt repair cap, cancellation, timeout, and recovery.
- Prove protected-branch and paused-file denial.

### Phase 10 — Stage B streaming, observability, cost, and recovery (blocked)

- Add resumable activity streaming, usage reconciliation, alerts, kill switch, stale-run reconciliation, audit review, and incident/recovery exercises.

### Phase 11 — Stage B security review and staged release (blocked)

- Complete full authorization/RLS, provider, sandbox, GitHub, privacy, cost, recovery, accessibility, and operational review.
- Open a reviewed pull request only after Gate 3 approval.
- Production release remains a separate Gate 4 decision and is not authorized by this plan.

## Approval checkpoint

This document requests human approval for **planning only**. No Stage A implementation and no Stage B work has begun. If approved, the approval must explicitly state whether it authorizes Stage A implementation and the permitted environment. Stage B requires separate future authorization after all stated prerequisites are verified.

## Stage B addendum: real change review and preview architecture

This addendum is planning only and does not authorize Stage B implementation.

- Every persisted change maps one-to-one to a dedicated GitHub branch and pull request. Branch, repository, commit SHA, pull-request number, and lifecycle state are immutable audit references.
- Each change stores its preview deployment URL and deployment state. The authenticated Owner may browse the complete preview website through an allowlisted, sandboxed preview surface; `/company` and other private routes are never recursively embedded.
- Changed-file lists, patches, and diffs come from GitHub through a least-privilege server integration. The browser never receives GitHub credentials.
- Owner chat instructions create a new revision task associated with the existing change and pull request. They do not directly edit files or bypass approval gates.
- Routed AI employees update the same isolated branch/worktree. Concurrent writes are serialized and the recorded head SHA prevents stale updates.
- Required checks rerun after every revision. A revision cannot inherit stale passing evidence from an earlier commit.
- **Approve Changes** authorizes merge only. It never authorizes a production release or changes publication state.
- Publishing requires a separate explicit release approval after merge, environment verification, and release evidence.
- Every instruction, assignment, command, file change, test result, approval, rejection, cancellation, merge, and release decision is append-only audited.
- Only the authenticated Owner may access change review data or perform decisions. Authorization is enforced server-side on every read and mutation; UI visibility and middleware are not authorization boundaries.

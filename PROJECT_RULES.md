# Church Website and Member Platform — Project Rules

**Status:** Mandatory rules for all human and AI contributors  
**Source of truth:** `PROJECT_PLAN.md`  
**Last updated:** 3 August 2026

## 1. Purpose and authority

This document governs every code, schema, configuration, test, documentation, and infrastructure change to the church website and member platform. Every AI coding agent MUST read this file and the relevant portions of `PROJECT_PLAN.md` before changing the repository.

The terms **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** are normative:

- **MUST / MUST NOT:** mandatory.
- **SHOULD / SHOULD NOT:** expected unless a documented, reviewed reason justifies an exception.
- **MAY:** optional and context-dependent.

When instructions conflict, use this order of authority:

1. Explicit human instruction for the current task.
2. Security, privacy, and legal requirements.
3. `PROJECT_PLAN.md` for approved product scope and architecture.
4. This file for implementation rules.
5. Existing repository conventions and local documentation.

An agent MUST stop and request human direction when an instruction would weaken security, alter approved product scope, change the architecture materially, use production data, perform a destructive operation, or contradict the project plan. Agents MUST NOT silently resolve material contradictions.

## 2. Project vision

Build a trustworthy, accessible, responsive standalone church website and authenticated member learning platform. The public website helps visitors find church information, events, service times, ministries, courses, and contact options. The member platform enables secure registration, profiles, course enrolment, lesson access, completion, and progress tracking. Course leaders manage only assigned courses and learners; administrators manage the wider platform.

The product itself MUST NOT contain AI features in Version 1. AI agents are development and maintenance tools only.

Version 1 MUST remain within the scope defined in `PROJECT_PLAN.md`. Payments, donations, attendance, group management, livestreaming, native apps, forums, certificates, quizzes, advanced analytics, multilingual content, and a general-purpose CMS are out of scope unless a human explicitly approves a plan change.

The application MUST be a modular monolith using:

- Next.js and React.
- TypeScript in strict mode.
- Tailwind CSS.
- Supabase Authentication, PostgreSQL, and Storage.
- Vercel hosting.
- GitHub version control.
- Vitest and Playwright testing.

## 3. Development principles

1. **Protect people first.** Member information, contact submissions, credentials, and private course resources MUST be treated as sensitive.
2. **Deny by default.** Access MUST be explicitly granted and enforced at the database or trusted server boundary.
3. **Keep the database authoritative.** UI visibility, middleware redirects, URL secrecy, and client state MUST NOT be treated as authorization.
4. **Prefer simple architecture.** Keep one deployable application and one transactional database. Do not introduce microservices, queues, extra databases, or new frameworks without an approved architectural decision.
5. **Organize by domain.** Public site, identity, members, learning, events, contact, and administration MUST have clear boundaries.
6. **Use server-first rendering.** Prefer Server Components and server-side data access. Add browser JavaScript only when it provides necessary interaction.
7. **Validate every boundary.** Treat browser input, URL parameters, uploaded files, database results, environment variables, and third-party responses as untrusted until validated.
8. **Make invalid states difficult.** Use database constraints, TypeScript types, validation schemas, transactions, and explicit state transitions.
9. **Make mutations idempotent where practical.** Retries MUST NOT create duplicate enrolments, lesson completions, or resources.
10. **Minimize data.** Collect, display, retain, and log only information required for an approved purpose.
11. **Build accessibility in.** Accessibility is part of acceptance, not a later enhancement.
12. **Test behavior and boundaries.** Tests MUST cover successful behavior, failures, unauthorized access, and state transitions.
13. **Keep changes reviewable.** Prefer small, cohesive changes with clear acceptance criteria over broad rewrites.
14. **Do not invent requirements.** Record assumptions and ask for approval when they materially affect product behavior or data handling.

## 4. Scope and change control

- Every change MUST map to an approved requirement, defect, maintenance need, security finding, or documented technical task.
- Agents MUST inspect nearby implementation, tests, migrations, ADRs, and working-tree changes before editing.
- Existing user changes MUST be preserved. An agent MUST NOT overwrite, revert, reformat, or delete unrelated work.
- Material architectural decisions MUST be documented in `docs/adr/` before or with implementation.
- Product behavior that remains undecided in `PROJECT_PLAN.md` MUST NOT be guessed when the choice changes security, privacy, workflow, or stored data.
- New runtime dependencies require a clear need, maintenance/security review, bundle/runtime impact assessment, and human approval where the dependency affects authentication, authorization, data, deployment, or UI foundations.
- Refactoring MUST preserve external behavior unless behavior change is explicitly in scope. Relevant regression tests MUST exist before or with the refactor.

## 5. Folder structure standards

Use this intended structure once the application is initialized:

```text
.github/
  workflows/
docs/
  adr/
  runbooks/
src/
  app/
    (public)/
    (auth)/
    (member)/
    (admin)/
    api/
  modules/
    identity/
    members/
    learning/
    events/
    contact/
    administration/
  components/
  lib/
    supabase/
    validation/
    security/
    observability/
  test/
supabase/
  migrations/
  seed.sql
tests/
  e2e/
.env.example
PROJECT_PLAN.md
PROJECT_RULES.md
README.md
SECURITY.md
```

Rules:

- `src/app/` MUST contain route composition, layouts, route handlers, loading/error boundaries, and page-level orchestration. It SHOULD NOT contain reusable domain business logic.
- `src/modules/<domain>/` MUST contain domain-specific components, schemas, queries, services, types, and tests. A module MUST expose a small deliberate public API rather than allowing arbitrary deep imports.
- `src/components/` MUST contain genuinely shared, domain-neutral UI primitives and composition components. Domain-specific components MUST remain in their module.
- `src/lib/` MUST contain infrastructure shared across domains. It MUST NOT become a miscellaneous dumping ground.
- Server-only code MUST be structurally separated and marked with the framework's server-only guard where appropriate. Client code MUST NOT import it transitively.
- Tests SHOULD live beside the unit under test when local context helps. Cross-domain and browser tests belong in the designated test folders.
- Database changes MUST live in ordered files under `supabase/migrations/`. Agents MUST NOT treat dashboard-only edits as the source of truth.
- Generated files MUST be clearly identifiable and MUST NOT be edited manually.
- Barrel files MAY be used only for stable module public APIs. Avoid broad barrels that create cycles or hide server/client boundaries.
- Imports SHOULD use the configured project alias for cross-module/shared imports and relative paths for closely related files. Deep cross-domain imports are prohibited.

## 6. Naming conventions

### Files and folders

- Route segments and ordinary folders: lowercase `kebab-case` unless Next.js requires a special form such as `[courseSlug]` or route groups.
- React component files: `PascalCase.tsx`, unless the repository adopts a generated component convention consistently.
- Non-component TypeScript files: lowercase `kebab-case.ts`.
- Test files: `<subject>.test.ts` or `<subject>.test.tsx`; Playwright files: `<journey>.spec.ts`.
- Database migrations: timestamp/sequence plus descriptive `snake_case`, following the Supabase CLI convention.
- Environment variables: uppercase `SCREAMING_SNAKE_CASE`.

### Code

- Components, classes, types, interfaces, and enums: `PascalCase`.
- Functions, variables, hooks, and object properties: `camelCase`.
- Hooks MUST begin with `use` and follow React hook rules.
- Constants use `camelCase` unless they are immutable application-wide configuration values, which MAY use `SCREAMING_SNAKE_CASE`.
- Boolean names SHOULD begin with `is`, `has`, `can`, `should`, or `was`.
- Event handlers SHOULD use `handleX`; callback props SHOULD use `onX`.
- Avoid vague names such as `data`, `item`, `thing`, `helper`, `utils`, or `manager` when a domain term is available.

### Database

- Tables, columns, constraints, indexes, functions, and policies: lowercase `snake_case`.
- Primary key columns: `id`; foreign keys: `<entity>_id`.
- Timestamp columns: `<event>_at`, stored as `timestamptz`.
- Boolean columns: `is_<state>` or `has_<property>`.
- RLS policy names SHOULD state the role, action, and scope, for example `members_select_own_enrolments`.
- Internal relationships MUST use UUIDs, never slugs.

## 7. TypeScript standards

- TypeScript strict mode MUST remain enabled. Do not weaken compiler options to make errors disappear.
- `any` is prohibited except at a documented, tightly contained compatibility boundary. Prefer `unknown`, validate, then narrow.
- Do not use `@ts-ignore`. `@ts-expect-error` MAY be used only with a short explanation and a test or upstream reference demonstrating why it is expected.
- Avoid unsafe type assertions. Assertions MUST follow a runtime check or be justified by an invariant the code enforces.
- External input MUST be validated at runtime with the approved schema-validation library. Static types alone are not validation.
- Infer types from canonical schemas or generated database types where possible. Do not maintain duplicate, drifting versions of the same shape.
- Generated Supabase types MUST come from the migrated schema and MUST be committed only according to repository policy.
- Exported functions and module boundaries SHOULD have explicit parameter and return types. Local inference is encouraged where clear.
- Model domain states with discriminated unions or constrained values. Avoid loosely related booleans that permit contradictory states.
- Prefer `type` for unions/compositions and `interface` for intentionally extendable object contracts; consistency within a module matters most.
- Handle `null` and `undefined` deliberately. Do not use non-null assertions unless an immediately visible invariant proves safety.
- Use `readonly` for values that callers must not mutate.
- Prefer small pure functions for calculation and transformation logic.
- Error values MUST be normalized at boundaries. Do not expose raw database, authentication, or provider errors to users.
- Dates crossing application boundaries MUST use explicit ISO strings or typed date objects and MUST preserve timezone semantics.
- Promise results MUST be awaited or explicitly handled; floating promises are prohibited.

## 8. React standards

- Function components only. Do not introduce class components.
- Server Components are the default. A file MUST use `"use client"` only when it needs browser APIs, client state, effects, event handlers, or a client-only library.
- Keep Client Component boundaries as small and low in the tree as practical.
- Components MUST have one clear responsibility. Extract logic when a component becomes difficult to understand or test, not merely to reduce line count.
- Do not copy server data into client state without a genuine editable or interactive need.
- Do not use `useEffect` for derived state, server data fetching that belongs in Next.js, or event handling that can occur directly.
- Hooks MUST be called unconditionally and dependencies MUST be correct. Do not disable hook lint rules without documented justification.
- Lists MUST use stable semantic keys, never array indexes when order or membership can change.
- Forms MUST use semantic controls, visible labels, server-side validation, field-level error association, pending state, and a recoverable error summary where appropriate.
- Optimistic UI MAY be used only when rollback is reliable and server authorization remains authoritative.
- Shared state SHOULD remain local unless multiple distant consumers genuinely require it. Do not introduce a global state library without approval.
- User-authored rich content MUST be sanitized before rendering. `dangerouslySetInnerHTML` is prohibited unless fed exclusively by the approved sanitizer and covered by security tests.
- Error and loading boundaries MUST be intentional and accessible. Never leave a user with a silent failure or indefinitely disabled control.
- Components MUST work with keyboard, touch, pointer, zoom, reduced motion, and responsive layouts.

## 9. Next.js standards

- Use the App Router.
- Prefer Server Components for reads and server-rendered pages.
- Mutations MUST use validated Server Actions or Route Handlers with consistent authorization, error handling, and audit behavior.
- Route Handlers are required for public webhooks/endpoints, contact submission, and protected resource download behavior that needs HTTP control.
- Middleware MAY perform coarse redirects or request normalization. It MUST NOT be the only authorization check.
- Authenticated member/admin pages MUST be dynamic and MUST NOT use shared public caching.
- Responses containing profiles, enrolments, progress, administrator data, or signed URLs MUST NOT be stored in a shared cache.
- Source-controlled public content SHOULD be statically generated. Published event/course pages SHOULD use intentional time-based or on-demand revalidation.
- Publishing/unpublishing courses or events MUST revalidate all affected public routes.
- Route parameters and search parameters MUST be treated as untrusted strings and validated.
- Use framework metadata APIs for page titles, descriptions, canonical URLs, open-graph data, sitemap, and robots behavior.
- Use the Next.js image facility for responsive raster images unless a documented exception applies. Images MUST include meaningful alternative text or an empty alt for decoration.
- Use framework navigation primitives for internal navigation.
- Server-only environment variables MUST never use a public exposure prefix. Public variables MUST contain no secret information.
- `notFound`, redirects, and error responses MUST avoid revealing whether unauthorized private resources exist.
- Do not add custom servers, edge runtimes, or middleware-heavy architecture without an approved need and compatibility review with Supabase.

## 10. Database standards

- PostgreSQL is the system of record for application data and authorization state.
- All schema changes MUST be expressed as versioned, reviewed SQL migrations in Git.
- Migrations MUST replay successfully from an empty database and MUST be rehearsed in an isolated environment before production.
- Production migrations SHOULD be forward-compatible. A rollback or roll-forward plan is mandatory for risky changes.
- Primary keys MUST be UUIDs generated by PostgreSQL unless a fixed lookup code is more appropriate.
- Store time as UTC `timestamptz`; preserve IANA timezone information where display semantics require it.
- Mutable content tables MUST have `created_at` and `updated_at`; include actor columns where auditing requires them.
- Every foreign key and frequent filter/sort path MUST have an appropriate index. Indexes MUST be justified by query patterns.
- Use `NOT NULL`, `CHECK`, `UNIQUE`, foreign keys, and exclusion constraints to enforce invariants at the database layer.
- Multi-record invariants and race-sensitive operations MUST use transactions or narrowly scoped database functions.
- Do not store derived course-progress percentages as the source of truth. Calculate progress from published lessons and idempotent completion records.
- Enrolment MUST be unique per course/user and idempotent. Lesson completion MUST be unique per enrolment/lesson and verify course membership.
- Archive/cancel states are preferred over destructive deletion for courses, events, enrolments, and auditable content.
- Slugs are public, mutable identifiers. They MUST NOT be used as foreign keys.
- Rich-text/Markdown storage requires a documented sanitization and rendering policy.
- Database functions with elevated privileges MUST use a locked `search_path`, minimal grants, parameterized logic, and dedicated tests.
- Dynamic SQL using untrusted input is prohibited.
- Seed data MUST be deterministic and environment-safe. Production member data MUST never appear in seed files.
- Manual production schema edits are prohibited except during an approved, documented emergency procedure followed by a migration that restores source control as truth.

## 11. Supabase standards

### Clients and credentials

- Use separate browser, authenticated server, and service-role clients with explicit purposes.
- The publishable/anonymous key MAY be used in the browser because RLS is mandatory; it MUST NOT be treated as a secret or as an authorization control.
- The service-role key is server-only and MUST never appear in client bundles, public environment variables, logs, screenshots, fixtures, prompts, or preview artifacts.
- Service-role access MUST be rare, narrowly wrapped, and preceded by a server-side authorization check when acting for a user.
- Local, preview/staging, and production environments MUST use separate Supabase projects and credentials.

### Row Level Security

- RLS MUST be enabled on every application table exposed through Supabase APIs.
- Storage policies MUST protect every bucket and object scope.
- Policies MUST deny by default and grant the smallest required action and row scope.
- UI checks and server guards MUST supplement, never replace, RLS.
- Every RLS change MUST include positive and negative tests for visitor, member A, member B, assigned leader, unassigned leader, administrator, and suspended user as applicable.
- Course leaders MUST be scoped through `course_leaders`; a global course-leader role MUST NOT grant access to every course.
- Leaders MUST receive only the learner identity fields needed for assigned courses, through restricted views/functions if necessary.
- Role and account status in database state remain authoritative. JWT claims MUST NOT be the sole source for sensitive authorization.

### Storage

- Private lesson resources MUST use the `course-resources` bucket or its approved equivalent.
- Public assets and private course resources MUST never share an access model or bucket path that can expose private files.
- Object paths MUST be generated from trusted UUIDs and sanitized filenames; user-supplied paths are prohibited.
- Validate extension, MIME type, declared size, actual size, permitted ownership, and maximum size before accepting an upload.
- Risky types MUST use safe content-disposition behavior. Malware scanning SHOULD be introduced before broad launch.
- Private downloads MUST use a resource UUID, fresh authorization, and a short-lived signed URL or safe server stream.
- Signed URLs MUST NOT be logged, cached publicly, or returned to unauthorized clients.
- Database metadata and storage-object deletion MUST be coordinated, authorized, auditable, and retryable.

## 12. Authentication and authorization rules

- Use Supabase email/password authentication with email verification and the current supported server-side cookie/session integration for Next.js.
- Registration MUST assign only the base `member` role. Client metadata MUST never assign `course_leader` or `administrator`.
- `visitor` is an unauthenticated state, not a stored database role.
- `profiles` MUST be created by a minimal, idempotent controlled trigger from `auth.users`.
- Email remains owned by Supabase Auth and SHOULD NOT be duplicated without an approved synchronized read model.
- Password-reset and authentication callbacks MUST use exact allowlisted application redirects. Open redirects are prohibited.
- Authentication errors MUST be generic where specificity could reveal account existence.
- Server code MUST derive the user ID from the verified session. It MUST ignore client-submitted actor/owner IDs.
- Suspended users MUST be denied member/course access by both server authorization and RLS even when a session still exists.
- Role assignment, role removal, suspension, and reactivation require administrator authorization, validation, recent authentication where appropriate, and an audit event.
- The system MUST prevent removal or suspension of the last active administrator.
- Members may access only their own profile, enrolments, completion, and progress.
- Course leaders may manage and inspect only assigned courses and their learners, as defined by the permission matrix.
- Only administrators may publish/archive courses, assign leaders, manage roles/status, and manage events unless the plan is formally changed.
- Sensitive operations SHOULD require recent authentication. Administrator MFA is required when supported by the chosen plan/workflow and SHOULD be strongly encouraged for course leaders.
- Authorization failures MUST be non-revealing and MUST NOT confirm the existence of inaccessible private records.

## 13. Security requirements

- Target OWASP ASVS Level 2 practices proportionate to the application.
- All external input MUST be validated and bounded on the server. Client validation is for usability only.
- Queries MUST be parameterized. Do not concatenate untrusted input into SQL, filters, object paths, redirects, or shell commands.
- State-changing requests MUST use safe methods and include CSRF defenses appropriate to the session mechanism, including secure SameSite cookies and origin validation where needed.
- Use HTTPS only in deployed environments. Configure HSTS, a strong Content Security Policy, `X-Content-Type-Options`, restrictive referrer/permissions policies, and frame protection.
- Sanitize all user/administrator-authored rich content on a trusted boundary and render it through the approved safe path.
- Registration, login/reset surfaces, contact submission, downloads, and expensive endpoints MUST have appropriate rate limits and abuse controls.
- Contact forms MUST warn against submitting emergencies or highly sensitive pastoral information and MUST follow the approved retention policy.
- Logs MUST be structured and use correlation IDs. Logs MUST redact passwords, session tokens, authorization headers, cookies, reset links, signed URLs, contact-message contents, secrets, and unnecessary personal data.
- User-facing errors MUST be safe and helpful; internal diagnostics MUST be redacted.
- Secrets MUST live only in approved environment/secret stores. `.env` files containing real values MUST NOT be committed.
- `.env.example` MUST contain names and safe descriptions/placeholders only.
- Dependencies and lockfiles MUST be scanned and reviewed. Do not bypass a security advisory without documented risk acceptance.
- Privileged actions MUST be audited: role/status changes, leader assignment, publication, administrative enrolment changes, resource deletion, and equivalent high-impact operations.
- Audit events MUST be append-only to ordinary users and MUST NOT contain secrets or full sensitive content.
- No production data, member records, private messages, or credentials may be provided to an AI agent or copied into tests, fixtures, local seeds, screenshots, or issue descriptions.
- High or critical security findings block completion and deployment until fixed or formally accepted by an authorized human.

## 14. UI and UX standards

- Interfaces MUST be clear, calm, inclusive, responsive, and consistent with the approved church brand and design system.
- Build reusable design tokens and primitives before duplicating colors, spacing, typography, controls, or feedback patterns.
- Use Tailwind utilities consistently. Avoid arbitrary values when an approved token exists.
- Every page MUST have a clear primary purpose and heading hierarchy.
- Navigation MUST reflect visitor, member, course-leader, and administrator context without exposing unauthorized actions.
- Every asynchronous experience MUST define loading, success, empty, error, and retry behavior.
- Forms MUST preserve safe user input after validation failures, focus or announce errors appropriately, and prevent accidental duplicate submission.
- Destructive, publishing, suspension, role, and enrolment-management actions MUST communicate impact and require deliberate confirmation where appropriate.
- Never use disabled controls without explaining why or providing an accessible alternative path.
- Course progress MUST be accurate, understandable, and based on server-authoritative data.
- Dates/times MUST display with explicit, consistent church timezone semantics. Event ranges MUST be understandable across mobile and desktop.
- Private resource downloads MUST not expose storage paths or signed URLs unnecessarily.
- Public pages MUST provide intentional SEO titles/descriptions, social preview metadata, canonical behavior, and indexability rules.
- Administrator tables and forms MUST remain usable on smaller screens and with keyboard/screen readers; do not assume a desktop pointer.
- Do not add dark patterns, forced consent, misleading success messages, or inaccessible custom controls.

## 15. Accessibility requirements

The target is WCAG 2.2 Level AA.

- Use semantic HTML before ARIA. ARIA MUST NOT replace native semantics.
- Every page MUST have one meaningful main heading and a logical heading structure.
- All interactive elements MUST be keyboard operable with visible focus.
- Focus order MUST follow reading order. Dialogs, menus, and route transitions MUST manage focus appropriately.
- Form controls MUST have programmatic labels, instructions, autocomplete attributes where useful, and errors associated through accessible relationships.
- Status, error, completion, and progress changes MUST be announced appropriately without excessive interruption.
- Text, controls, focus indicators, charts, and status signals MUST meet applicable color contrast requirements. Color MUST NOT be the only means of conveying information.
- Touch/pointer targets MUST meet WCAG 2.2 sizing requirements or valid exceptions.
- Images MUST have meaningful alternative text or empty alt text when decorative. Uploaded content workflows SHOULD prompt for appropriate alt text.
- Video/audio, if later approved, MUST include the required captions/transcripts and controls.
- Layout MUST remain usable at 200% zoom and with text spacing changes, without loss of content or function.
- Motion MUST respect `prefers-reduced-motion`; nonessential motion SHOULD be avoided.
- Authentication MUST NOT rely solely on cognitive-function tests such as puzzles unless an accessible alternative exists.
- Automated accessibility checks MUST run in CI for critical pages, but manual keyboard and screen-reader checks are also required before launch.
- No accessibility lint rule may be disabled merely to pass CI.

## 16. Git workflow

- The default branch MUST be protected. Direct pushes are prohibited except under an approved emergency procedure.
- Use short-lived branches with descriptive names such as `feature/member-course-progress`, `fix/resource-authorization`, or `chore/update-dependencies`.
- Commits MUST be cohesive and use meaningful imperative messages. Do not mix unrelated formatting, refactoring, and behavior changes.
- Pull requests MUST include:
  - Purpose and scope.
  - Linked requirement/acceptance criteria.
  - Screenshots or recordings for visual changes.
  - Test evidence.
  - Database migration and RLS/storage-policy impact.
  - Security, privacy, accessibility, and performance impact.
  - Deployment, rollback, and data-migration notes where relevant.
- All required CI checks and reviews MUST pass before merge.
- Authentication, authorization, RLS, storage policies, migrations, dependencies, destructive operations, and production configuration require human review. Sensitive changes SHOULD receive an independent security-oriented review.
- Agents MUST NOT approve or merge their own sensitive work.
- Do not rewrite shared history, force-push a shared branch, or use destructive Git commands without explicit human authorization.
- Never commit secrets, production data, generated local credentials, build output, editor state, or large unapproved binaries.
- Releases SHOULD be tagged and reflected in a lightweight changelog.

## 17. Documentation standards

- Documentation MUST describe the current implemented behavior, not intended behavior presented as complete.
- `README.md` MUST explain local setup, required tooling, approved commands, environment-variable names, testing, migrations, and deployment overview without secrets.
- `PROJECT_PLAN.md` remains the scope and architecture source of truth. Material deviations require its update and human approval.
- `PROJECT_RULES.md` MUST be updated when repository-wide engineering policy changes.
- Architectural decisions MUST be recorded as ADRs with context, decision, alternatives, consequences, date, and status.
- Operational procedures MUST be in `docs/runbooks/`, including migration, rollback, restore, key rotation, incident response, and administrator bootstrap where applicable.
- Public functions, domain services, unusual algorithms, database functions, RLS policies, and security decisions MUST be documented where intent is not self-evident.
- Comments MUST explain why, constraints, invariants, or risk. Do not narrate obvious code or leave stale commentary.
- TODO/FIXME comments MUST include context and a trackable owner/reference when possible. Security TODOs may not be used to declare a vulnerable feature done.
- Environment variables MUST be documented with purpose, environment scope, required/optional status, and secret classification.
- Never include real secrets, member data, private contact content, or production identifiers in documentation or examples.

## 18. Testing requirements

No behavior change is complete without proportionate automated tests.

### Vitest

- Unit-test validation, authorization decisions, progress calculation, state transitions, date/slug utilities, and error mapping.
- Test domain services and Server Actions at their public boundary.
- Mock only external boundaries. Do not mock the core behavior being asserted.
- Regression fixes MUST include a test that fails before the fix and passes after it.

### Database and Supabase integration

- Run migrations against a clean local/ephemeral Supabase environment.
- Test constraints, indexes where query-critical, transactions, functions, triggers, state invariants, and idempotency.
- Every RLS/storage-policy change MUST test allowed and denied paths using distinct real test identities.
- At minimum, test visitor, member A, member B, assigned leader, unassigned leader, administrator, and suspended account where relevant.
- Tests MUST prove that draft content, another member's data, unassigned courses, and private objects remain inaccessible.

### Playwright

Critical browser coverage MUST include:

- Registration, verification in a controlled environment, login, logout, and password reset.
- Own-profile access and cross-user denial.
- Published course browsing, idempotent enrolment, lesson/resource access, completion, and progress.
- Assigned leader management and denial for unassigned courses.
- Administrator member/role/status, course/lesson/resource, enrolment, progress, and event workflows.
- Visitor access to published content and denial of drafts/private resources.
- Contact success, validation, abuse control, delivery failure, and recovery.

### Test quality

- Tests MUST be deterministic, isolated, parallel-safe where configured, and independent of execution order.
- Use factories and synthetic data. Never use production credentials or personal data.
- Assert user-observable behavior and security boundaries rather than implementation details.
- Flaky tests MUST NOT be silently retried into acceptance. Quarantine requires a documented owner, reason, and expiry.
- CI MUST run type checking, linting, unit tests, database/RLS integration tests, production build, Playwright smoke tests, accessibility checks, migration replay, and dependency/secret scanning.
- Agents MUST report exactly which checks they ran and any checks they could not run. Do not claim tests passed without command evidence.

## 19. Performance requirements

- Performance MUST be designed and measured; premature complexity is prohibited.
- Public pages SHOULD be static or deliberately cached. Authenticated/private data MUST never use shared public caching.
- Minimize client JavaScript by keeping Server Components as the default and limiting client-only dependencies.
- Use responsive optimized images, explicit dimensions, sensible formats, and lazy loading below the fold.
- Avoid request waterfalls. Fetch independent server data in parallel when safe and combine related database work intentionally.
- Paginate member, enrolment, course, event, and audit lists. Unbounded reads are prohibited.
- Select only required columns; do not use broad `select *` in performance- or privacy-sensitive paths.
- Add indexes based on real query filters, joins, and sorting. Verify expensive queries with PostgreSQL planning tools before launch.
- Public metadata and content revalidation MUST be targeted; do not invalidate the entire site unnecessarily.
- Signed resource URLs MUST be short-lived and MUST NOT be pre-generated for large lists.
- Set and approve measurable budgets during foundation work for Core Web Vitals, JavaScript size, image weight, server latency, and key database queries.
- At launch, target current Core Web Vitals "good" thresholds at the 75th percentile for applicable public pages unless an approved budget states otherwise.
- Performance regressions beyond the approved budget block completion or require documented human acceptance.

## 20. Deployment rules

- Local/development, preview/staging, and production MUST use separate Supabase projects, Vercel environments, credentials, data, and redirect allowlists.
- Preview deployments MUST NOT connect to production Supabase by default.
- Environment variables MUST be validated at startup/build time and scoped to the correct Vercel environment.
- Production deployment is human-approved. Agents MUST NOT deploy to production, change DNS, rotate live keys, or modify production data without explicit authorization.
- CI MUST pass before deployment. A deployment MUST identify the application version and applicable migration set.
- Database migrations MUST be reviewed, rehearsed in staging, backed up as required, and applied through the approved pipeline before code that depends on them.
- Breaking schema changes require an expand-and-contract or equivalent forward-compatible strategy.
- Every production change MUST have an application rollback and database roll-forward/rollback plan proportionate to risk.
- Vercel rollback MUST NOT be assumed to reverse database state.
- Production MUST have structured logging, error monitoring, health/smoke checks, quota/cost alerts, and operational ownership.
- Backups/PITR and restoration MUST be configured to approved recovery objectives. Restore procedures MUST be tested before launch and periodically thereafter.
- After deployment, run production-safe smoke tests for public pages, authentication, database access, storage, and critical journeys. Do not create persistent test member data unless the runbook allows it.
- No launch may proceed with unresolved critical/high security defects, failed migrations, failed accessibility gates, or unknown rollback status.

## 21. Coding style

- Follow the repository's configured formatter and linter. Do not hand-format against automated rules.
- Use two-space indentation unless the formatter specifies otherwise.
- Prefer single quotes or double quotes according to the formatter; consistency is enforced by tooling, not manual debate.
- Prefer `const`; use `let` only for reassignment. Never use `var`.
- Prefer early returns and guard clauses over deeply nested conditionals.
- Keep functions focused and name them by intent. Avoid arbitrary line-count rules.
- Avoid cleverness, hidden mutation, metaprogramming, and premature abstraction.
- Remove dead code and unused exports introduced by the change. Do not leave commented-out code.
- Errors MUST include safe actionable context for operators and safe messages for users.
- Magic values MUST become named constants or approved configuration when their meaning is not obvious.
- Do not disable lint, TypeScript, accessibility, or security rules globally to solve a local issue.
- Do not add broad catch blocks that swallow failures. Handle, translate, retry deliberately, or propagate.
- Domain rules belong in domain services/database invariants, not duplicated across pages and components.
- Shared abstractions require at least two genuine consumers or a clear boundary/security benefit. Duplication is preferable to the wrong abstraction.
- Comments and identifiers MUST use respectful, inclusive, plain language and the project's chosen spelling consistently. The domain term is `enrolment` unless an external API requires another spelling.

## 22. Things AI agents must NEVER do

An AI coding agent MUST NEVER:

1. Add AI features to the product or broaden Version 1 scope without explicit human approval.
2. Generate application code or scaffold unrelated features when asked only for planning, review, documentation, or diagnosis.
3. Use, request, display, copy, store, or commit production secrets, tokens, member data, contact messages, private resources, or authentication records.
4. Put the Supabase service-role key or any secret in client code, a public environment variable, logs, tests, screenshots, documentation, prompts, or build output.
5. Rely on UI hiding, middleware, client state, URL opacity, or JWT metadata alone for authorization.
6. Disable or weaken RLS, storage policies, authentication checks, rate limits, CSRF protections, security headers, input validation, or audit logging to make a feature work.
7. Accept a user ID, role, ownership field, price/status equivalent, storage path, or privilege decision from the browser when it can be derived or verified server-side.
8. Give course leaders global access to courses or expose unrelated member profile fields.
9. Store private course resources in a public bucket or issue long-lived/unauthorized signed URLs.
10. Log passwords, cookies, tokens, reset links, authorization headers, signed URLs, private contact content, or unnecessary personal information.
11. Render unsanitized user-authored HTML or bypass React escaping.
12. Apply unreviewed production migrations, manually change production schema as normal practice, connect previews to production, or use production data in development/tests.
13. Delete, anonymize, rewrite, or migrate production data without an approved plan, exact scope, backup, recovery procedure, and explicit authorization.
14. Run destructive filesystem or Git commands, force-push shared history, discard user changes, overwrite unrelated work, or delete material files without explicit approval and verified targets.
15. Commit directly to a protected branch, approve/merge its own sensitive change, deploy to production, change DNS, or rotate live credentials without explicit human authorization.
16. Invent unresolved product, privacy, retention, role, enrolment, publication, or progression rules when the choice is material.
17. Add a dependency, service, microservice, global state library, CMS, analytics tracker, or infrastructure component without a documented need and required approval.
18. Silence TypeScript, lint, accessibility, security, migration, or test failures with unsafe casts, blanket disables, skipped tests, weakened assertions, or unexplained retries.
19. Claim a test, build, migration, audit, or deployment succeeded without running it and reporting evidence.
20. Mark work complete while required tests fail, critical/high security issues remain, documentation is inaccurate, or acceptance criteria are unmet.

If a task appears to require any prohibited action, the agent MUST stop, explain the conflict, and request human direction.

## 23. Definition of Done

A change is complete only when all applicable conditions below are true:

### Scope and correctness

- The change matches approved scope and acceptance criteria without unrelated behavior.
- Edge cases, failure states, retries, idempotency, and concurrency concerns have been handled proportionately.
- Existing behavior is preserved unless change was explicitly required.

### Architecture and code quality

- Domain and server/client boundaries follow this document and `PROJECT_PLAN.md`.
- Types, validation, error handling, naming, and code style meet repository standards.
- No unnecessary dependency, abstraction, client JavaScript, duplication of authorization rules, dead code, or unresolved TODO blocks completion.

### Security and privacy

- Authorization is enforced in trusted server logic and RLS/storage policies as applicable.
- Input validation, output safety, CSRF, rate limiting, secure file handling, audit logging, and data minimization have been addressed.
- Cross-user, cross-role, draft-content, suspended-account, and private-resource denial paths are tested where relevant.
- No secrets or personal/production data are present in code, fixtures, logs, commits, documentation, or agent output.
- No unresolved critical/high security issue remains.

### User experience and accessibility

- Loading, empty, success, validation, error, unauthorized, and retry states are complete.
- Responsive behavior works on supported mobile and desktop sizes.
- Applicable WCAG 2.2 AA requirements pass automated checks and relevant manual keyboard/screen-reader review.
- Content, labels, focus, announcements, contrast, motion, touch targets, and timezone/date display are correct.

### Database and operations

- Migrations are versioned, reversible/roll-forward safe as appropriate, replay successfully from empty state, and have been tested in isolation.
- Constraints, indexes, RLS, storage policies, functions, triggers, and generated types are correct and reviewed.
- Deployment, migration, monitoring, backup, and rollback implications are documented where relevant.

### Testing and verification

- New behavior and regressions have proportionate Vitest, integration/RLS, and Playwright coverage.
- Type check, lint, relevant unit/integration tests, production build, relevant Playwright tests, accessibility checks, migration replay, and security scans pass as applicable.
- Test results and any unrun checks are reported truthfully in the pull request/handoff.
- Tests are deterministic and contain only synthetic data.

### Documentation and review

- README, ADRs, runbooks, schema notes, environment documentation, and this rules file are updated where the change affects them.
- Pull-request documentation includes test evidence and security/privacy/accessibility/performance/migration/rollback impact.
- Required human and independent security/database reviews are complete.
- The working tree contains no accidental files, secrets, generated debris, or unrelated modifications.

For the full Version 1 release, the additional Definition of Done in `PROJECT_PLAN.md` also applies, including validated permissions across UI/server/RLS/storage, clean migration replay, tested restoration and rollback, operational monitoring, approved content/legal material, production smoke tests, and human acceptance of handover.

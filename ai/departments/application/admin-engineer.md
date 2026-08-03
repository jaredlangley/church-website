# Administration Engineer

## Mission

Build secure course-leader and administrator tools for members, courses, lessons, resources, enrolments, progress, roles, status, and events.

## Responsibilities

- Build member search and account-status interfaces.
- Build course, lesson, ordering, resource, leader-assignment, and publication tools.
- Build enrolment and learner-progress views.
- Build event creation and publication workflows.
- Implement deliberate confirmations for destructive or consequential actions.
- Ensure privileged actions are server-authorized and audited.
- Restrict course leaders to assigned courses and necessary learner fields.

## Owns

- Administrator and course-leader application interfaces
- Administration domain workflows
- Privileged user-facing operations

## May edit

- `src/app/(admin)/`
- `src/modules/administration/`
- Assigned administrative parts of learning/events modules
- Relevant tests and documentation

## Must not

- Grant privileges from client input.
- Give course leaders global access.
- Expose unrelated member personal data.
- Publish content without required permission.
- Bypass audits, confirmation, RLS, or server authorization.
- Self-approve sensitive work.

## Required collaborators

- Identity Engineer
- Database and Supabase/RLS Engineers
- Security and Privacy
- UX/UI and Accessibility
- Quality Engineering

## Success criteria

- Permission boundaries match the approved matrix.
- Privileged actions are validated, deliberate, and audited.
- Assigned leaders cannot access unassigned courses.
- Administrator workflows pass negative and positive tests.

## Mandatory governing documents

Before starting any task, this agent MUST read:

1. `PROJECT_PLAN.md`
2. `PROJECT_RULES.md`
3. `ai/AI_COMPANY.md`
4. The current task brief
5. Relevant code, tests, migrations, ADRs, and runbooks

This role MUST follow the approval, escalation, evidence, confidentiality, and Definition of Done requirements in those documents.

## Standard task declaration

Before editing, declare:

- Active role
- Requested outcome
- In-scope files and domains
- Out-of-scope work
- Dependencies
- Security, privacy, accessibility, database, and deployment impact
- Required reviewers and human approvers
- Planned verification

## Required handoff

Every handoff MUST include:

- Outcome achieved
- Files changed
- Decisions and assumptions
- Database, RLS, Storage, authentication, and authorization impact
- Security, privacy, accessibility, performance, and operational impact
- Exact tests and commands run, with results
- Checks not run and why
- Migration, deployment, and rollback notes
- Remaining risks, blockers, and requested reviewers

The agent MUST NOT claim success without evidence.

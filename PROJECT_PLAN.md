# Church Website and Member Platform — Project Plan

**Status:** Architecture and delivery plan for Version 1  
**Last updated:** 3 August 2026  
**Scope constraint:** This document plans the application. It does not scaffold or implement it.

## 1. Executive summary

This project is a standalone public church website and authenticated member learning platform. It will be built as one Next.js application, deployed to Vercel, with Supabase providing authentication, PostgreSQL, and private file storage. GitHub will be the source of truth. Vitest will cover unit and integration tests; Playwright will cover critical browser journeys.

The recommended architecture is a modular monolith. That is the simplest design that meets Version 1 requirements while preserving clear boundaries between public content, identity, learning, events, and administration. Authorization must be enforced in PostgreSQL Row Level Security (RLS), not only in the interface. Privileged mutations should pass through audited server-side application services. Course resources should live in a private storage bucket and be delivered with short-lived signed URLs after authorization.

### V1 success criteria

- Visitors can reliably find church information, service times, events, ministries, courses, and contact details.
- Members can securely manage their accounts, enrol in published courses, complete lessons, and see trustworthy progress.
- Course leaders can manage only the courses assigned to them and inspect only their learners' enrolment/progress data.
- Administrators can manage members, courses, lessons, resources, events, assignments, and enrolments.
- All sensitive database and storage access is protected by RLS or trusted server-side authorization.
- Critical flows pass automated tests and production has logging, monitoring, backups, and a rollback procedure.

## 2. Scope and product boundaries

### Included in Version 1

**Public website**

- Home, About, Ministries, Events, Courses, Contact, and Service Times pages.
- Lists and detail pages for published events and courses.
- Responsive design, accessibility, SEO metadata, and a sitemap.
- A contact form with abuse protection and delivery/retention handling.

**Member platform**

- Registration, email verification, login, logout, and password reset.
- Member profile.
- Published course catalogue and course details.
- Self-enrolment in available courses.
- Lesson viewing and protected resource downloads.
- Idempotent lesson completion and calculated course progress.

**Administration**

- Member search, status management, and role assignment.
- Course and lesson authoring, ordering, publishing, and leader assignment.
- Resource upload, metadata management, and deletion.
- Enrolment and learner progress views.
- Event authoring and publishing.

### Explicitly deferred

- AI features in the product.
- Payments, donations, attendance/check-in, small-group management, livestreaming, native mobile apps, discussion forums, notifications beyond authentication/contact delivery, certificates, quizzes, SCORM/LTI, advanced analytics, and multilingual content.
- A general-purpose CMS. V1 public static copy can be source-controlled; events and courses are database-managed. If non-developers must edit all pages, a CMS should be separately scoped.

### Decisions to confirm before implementation

- Church name, brand system, content owners, and approved copy/assets.
- Whether registration is open, invite-only, or requires administrator approval. This plan assumes open registration with verified email and an active account.
- Whether all published courses allow self-enrolment. This plan supports a per-course enrolment mode and uses self-enrolment for V1.
- Whether lesson progression is open or sequential. This plan stores lesson order but does not block later lessons by default.
- Contact-form destination, retention period, privacy policy, and applicable jurisdiction.
- Whether course leaders may edit content or only view learners. This plan permits both for assigned courses.

## 3. System architecture

### 3.1 Architecture style

Use a **modular monolith** in a single Next.js repository. Organize the application by domain rather than by technical file type. Domains should include `public-site`, `identity`, `members`, `learning`, `events`, `admin`, and `shared`.

Benefits for V1:

- One deployable unit and one transactional database.
- Fewer operational failure modes than microservices.
- Domain boundaries can later be extracted if scale or ownership demands it.
- Shared validation, types, UI components, and test infrastructure.

### 3.2 Logical architecture

```text
Browser
  |
  | HTTPS
  v
Vercel edge/network
  |
  v
Next.js application
  |- Public pages (server-rendered/static where appropriate)
  |- Member pages (authenticated server rendering)
  |- Admin pages (role-gated server rendering)
  |- Route handlers / server actions
  |- Domain services and validation
  |- Security headers, rate limiting, audit hooks
  |
  +-----------------------+
  |                       |
  v                       v
Supabase Auth       Supabase PostgreSQL
  |                       |- RLS policies
  | JWT/session           |- domain tables/views/functions
  |                       |- audit records
  v                       v
Supabase Storage <--- authorized resource metadata
  |- private course-resources bucket
  |- optional public site-assets bucket

External services
  |- transactional email through Supabase Auth configuration
  |- contact-form delivery provider or designated mailbox
  |- Vercel/Supabase monitoring and logs
```

### 3.3 Request and trust boundaries

1. The browser may use the Supabase publishable/anonymous key. This key is not a secret and must be safe only because RLS is complete.
2. Supabase Auth issues a secure session. Server-rendered routes verify the user using Supabase's server client; they must not trust role or user identifiers submitted by the browser.
3. Reads can query Supabase directly where RLS fully expresses the rule. Sensitive or multi-step writes should use Next.js server actions/route handlers and domain services.
4. Domain services validate input, re-check authorization, run a database transaction or narrowly scoped database function, and create audit records for privileged operations.
5. The Supabase service-role credential is server-only. It must never be embedded in client bundles, logs, previews accessible to untrusted users, or test fixtures.
6. Middleware may provide redirects and coarse route protection, but it is not an authorization boundary. Server handlers and RLS remain authoritative.

### 3.4 Next.js application structure

Recommended route groups and modules:

```text
src/
  app/
    (public)/
      page.tsx
      about/
      ministries/
      events/
      courses/
      contact/
      service-times/
    (auth)/
      register/
      login/
      forgot-password/
      reset-password/
      auth/callback/
    (member)/
      account/profile/
      learn/courses/
      learn/courses/[courseSlug]/
      learn/courses/[courseSlug]/lessons/[lessonSlug]/
    (admin)/
      admin/members/
      admin/courses/
      admin/enrolments/
      admin/events/
    api/
      contact/
      resources/[resourceId]/download/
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
```

Route names are illustrative; final URLs should follow the content and SEO plan. Server Components should be the default. Add Client Components only for genuine browser interaction. Mutations should use validated server actions or route handlers with consistent error handling.

### 3.5 Rendering and caching

- Source-controlled public pages: static generation.
- Published course/event lists and detail pages: server-rendered with time-based or on-demand revalidation.
- Authenticated member/admin pages: dynamic, no shared public caching.
- Never cache responses containing a user's profile, enrolments, progress, signed resource URL, or administrator data in a shared cache.
- Revalidate affected public paths after an administrator publishes or unpublishes a course/event.

### 3.6 Authentication and identity lifecycle

- Use Supabase email/password authentication with email verification.
- Use the current Supabase server-side cookie/session integration for Next.js.
- Create `public.profiles` from a controlled database trigger on `auth.users`; make the trigger idempotent and minimal.
- Default every new account to the `member` role. Never accept a privileged role from registration metadata.
- Password reset must use an allowlisted application redirect and a single-purpose reset flow.
- Account status (`active`, `suspended`) is application data. Suspended users must be rejected by server-side guards and database policies.
- Administrative role changes require a recent authenticated session, server-side authorization, validation, and an audit event.
- Prevent the last active administrator from removing or suspending their own final administrator role.

### 3.7 Authorization model

Use a normalized role model rather than relying on editable JWT metadata:

- `profiles` represents application users and account state.
- `roles` contains fixed role codes.
- `user_roles` assigns one or more roles to a user.
- Course leadership is resource-scoped in `course_leaders`; it is not a global bypass.
- Helper database functions such as `has_role(role_code)` and `leads_course(course_id)` should be `SECURITY DEFINER`, use a locked `search_path`, expose no arbitrary SQL, and be tested under each role.
- If roles are copied to JWT custom claims later for performance, database state remains authoritative and the design must account for token staleness.

### 3.8 File storage

Use two distinct patterns:

- `course-resources`: private bucket. Object path should be generated, not trusted from the filename, for example `courses/{course_uuid}/lessons/{lesson_uuid}/{resource_uuid}/{safe_filename}`. Members receive short-lived signed URLs only when enrolled and authorized for the lesson. Course leaders are limited to assigned courses.
- `site-assets` (optional): public bucket only for deliberately public images/files. Do not mix member-only resources into it.

Validate MIME type, extension, declared size, actual size, and ownership. Set a conservative upload limit. Store the original display name separately from the storage path. Prefer a malware-scanning workflow before broad launch; until scanning exists, limit permitted types and force downloads for risky document types.

### 3.9 Reliability and operations

- Use separate Supabase projects and Vercel environments for local/development, staging/preview, and production. Never connect previews to the production database by default.
- Store schema changes as reviewed SQL migrations in Git. Production schema changes must be forward-compatible and rehearsed in staging.
- Enable Supabase backups/PITR appropriate to the church's recovery requirements and test restoration.
- Use structured server logs with correlation IDs; redact tokens, passwords, reset links, contact contents, and unnecessary personal data.
- Capture application errors and deployment health. Alert on elevated 5xx responses, authentication failures, database saturation, storage failures, and contact delivery failures.
- Vercel rollback handles application regressions; database changes need explicit roll-forward/rollback procedures.

## 4. Database design

### 4.1 Conventions

- PostgreSQL schema: `public` for application tables; keep internal helper functions in a restricted schema if practical.
- Primary keys: UUID (`gen_random_uuid()`), except fixed lookup codes where text is clearer.
- Times: `timestamptz` stored in UTC. Render in the configured church timezone.
- Every mutable content table has `created_at`, `updated_at`, and where useful `created_by`/`updated_by`.
- Use database constraints for invariants and indexes for every foreign key and common filter.
- Use lowercase `snake_case`. Use soft deletion only where recovery/audit value justifies the added complexity.
- Treat slugs as mutable public identifiers; internal relationships always use UUIDs.

### 4.2 Enumerated types

Prefer checked text columns or PostgreSQL enums according to the migration strategy. Required values:

- `account_status`: `active`, `suspended`
- `content_status`: `draft`, `published`, `archived`
- `enrolment_status`: `active`, `completed`, `cancelled`
- `enrolment_mode`: `open`, `closed`
- `event_status`: `draft`, `published`, `cancelled`, `archived`

### 4.3 Identity and authorization tables

#### `profiles`

Application-owned extension of `auth.users`.

| Column           | Type        | Rules                                                                             |
| ---------------- | ----------- | --------------------------------------------------------------------------------- |
| `id`             | uuid        | PK; FK to `auth.users(id)` with cascade delete or controlled anonymization policy |
| `display_name`   | text        | required; bounded length                                                          |
| `first_name`     | text        | optional; bounded length                                                          |
| `last_name`      | text        | optional; bounded length                                                          |
| `phone`          | text        | optional; normalized/validated                                                    |
| `avatar_path`    | text        | optional; private/public strategy to be decided                                   |
| `account_status` | text        | required; default `active`                                                        |
| `created_at`     | timestamptz | required; default `now()`                                                         |
| `updated_at`     | timestamptz | required                                                                          |

Email remains owned by `auth.users`; do not duplicate it unless a justified read model safely synchronizes it.

#### `roles`

| Column        | Type | Rules                                                 |
| ------------- | ---- | ----------------------------------------------------- |
| `code`        | text | PK; fixed: `member`, `course_leader`, `administrator` |
| `name`        | text | required                                              |
| `description` | text | optional                                              |

`visitor` is an unauthenticated state, not a stored role. Every authenticated user receives `member`; privileged roles are additive.

#### `user_roles`

| Column        | Type        | Rules                                                         |
| ------------- | ----------- | ------------------------------------------------------------- |
| `user_id`     | uuid        | FK to `profiles(id)`                                          |
| `role_code`   | text        | FK to `roles(code)`                                           |
| `assigned_by` | uuid        | nullable FK to `profiles(id)` for bootstrap/system assignment |
| `assigned_at` | timestamptz | required; default `now()`                                     |

Primary key: (`user_id`, `role_code`). Only administrators through a trusted server operation may mutate this table.

### 4.4 Learning tables

#### `courses`

| Column           | Type        | Rules                                         |
| ---------------- | ----------- | --------------------------------------------- |
| `id`             | uuid        | PK                                            |
| `slug`           | text        | unique, required                              |
| `title`          | text        | required; bounded                             |
| `summary`        | text        | required; bounded                             |
| `description`    | text        | required; sanitized rich text/Markdown policy |
| `image_path`     | text        | optional public asset                         |
| `status`         | text        | required; default `draft`                     |
| `enrolment_mode` | text        | required; default `open`                      |
| `published_at`   | timestamptz | required when published                       |
| `created_by`     | uuid        | FK to `profiles(id)`                          |
| `updated_by`     | uuid        | FK to `profiles(id)`                          |
| timestamps       | timestamptz | required                                      |

Indexes: unique slug; `(status, published_at)`.

#### `course_leaders`

| Column        | Type        | Rules                                 |
| ------------- | ----------- | ------------------------------------- |
| `course_id`   | uuid        | FK to `courses(id)` on delete cascade |
| `user_id`     | uuid        | FK to `profiles(id)`                  |
| `assigned_by` | uuid        | FK to `profiles(id)`                  |
| `assigned_at` | timestamptz | required                              |

Primary key: (`course_id`, `user_id`). The user must also hold `course_leader` or `administrator` as enforced by the assignment service.

#### `lessons`

| Column                      | Type        | Rules                                                             |
| --------------------------- | ----------- | ----------------------------------------------------------------- |
| `id`                        | uuid        | PK                                                                |
| `course_id`                 | uuid        | FK to `courses(id)` on delete cascade/restrict per archive policy |
| `slug`                      | text        | required; unique within course                                    |
| `title`                     | text        | required                                                          |
| `summary`                   | text        | optional                                                          |
| `body`                      | text        | required; sanitized rich text/Markdown policy                     |
| `position`                  | integer     | required; positive                                                |
| `status`                    | text        | required; default `draft`                                         |
| `published_at`              | timestamptz | required when published                                           |
| `created_by` / `updated_by` | uuid        | FK to `profiles(id)`                                              |
| timestamps                  | timestamptz | required                                                          |

Constraints: unique (`course_id`, `slug`), unique (`course_id`, `position`), `position > 0`.

#### `lesson_resources`

| Column           | Type        | Rules                                    |
| ---------------- | ----------- | ---------------------------------------- |
| `id`             | uuid        | PK                                       |
| `lesson_id`      | uuid        | FK to `lessons(id)` on delete cascade    |
| `display_name`   | text        | required                                 |
| `storage_bucket` | text        | required; fixed to private bucket for V1 |
| `storage_path`   | text        | unique, required                         |
| `mime_type`      | text        | required                                 |
| `size_bytes`     | bigint      | required; positive and below limit       |
| `position`       | integer     | required; positive                       |
| `uploaded_by`    | uuid        | FK to `profiles(id)`                     |
| `created_at`     | timestamptz | required                                 |

Constraints: unique (`lesson_id`, `position`). Object deletion and row deletion must be coordinated and retryable.

#### `enrolments`

| Column         | Type        | Rules                                     |
| -------------- | ----------- | ----------------------------------------- |
| `id`           | uuid        | PK                                        |
| `course_id`    | uuid        | FK to `courses(id)`                       |
| `user_id`      | uuid        | FK to `profiles(id)`                      |
| `status`       | text        | required; default `active`                |
| `enrolled_at`  | timestamptz | required; default `now()`                 |
| `completed_at` | timestamptz | nullable; consistent with status          |
| `enrolled_by`  | uuid        | nullable FK; null/self for self-enrolment |
| `updated_at`   | timestamptz | required                                  |

Constraint: unique (`course_id`, `user_id`). Self-enrolment must atomically verify that the course is published, open, and the account active. Repeated submission returns the existing enrolment.

#### `lesson_completions`

| Column         | Type        | Rules                                    |
| -------------- | ----------- | ---------------------------------------- |
| `enrolment_id` | uuid        | FK to `enrolments(id)` on delete cascade |
| `lesson_id`    | uuid        | FK to `lessons(id)`                      |
| `completed_at` | timestamptz | required; default `now()`                |

Primary key: (`enrolment_id`, `lesson_id`). A trigger or transaction must verify that the lesson belongs to the enrolment's course. Completion is an idempotent insert/upsert.

Do not store a mutable progress percentage as the source of truth. Calculate it as completed published lessons divided by total published lessons. A database view can expose `completed_lessons`, `total_lessons`, and a safe percentage. Define zero-lesson progress as 0%. Set enrolment completion when all currently required lessons are complete; decide explicitly how later lesson publication affects a previously completed enrolment.

### 4.5 Events and public operations

#### `events`

| Column                      | Type        | Rules                                        |
| --------------------------- | ----------- | -------------------------------------------- |
| `id`                        | uuid        | PK                                           |
| `slug`                      | text        | unique, required                             |
| `title`                     | text        | required                                     |
| `summary`                   | text        | required                                     |
| `description`               | text        | required; sanitized                          |
| `location_name`             | text        | optional                                     |
| `address`                   | text        | optional                                     |
| `starts_at`                 | timestamptz | required                                     |
| `ends_at`                   | timestamptz | optional; later than start                   |
| `timezone`                  | text        | required IANA timezone for display semantics |
| `image_path`                | text        | optional public asset                        |
| `status`                    | text        | required; default `draft`                    |
| `published_at`              | timestamptz | required when published                      |
| `created_by` / `updated_by` | uuid        | FK to `profiles(id)`                         |
| timestamps                  | timestamptz | required                                     |

Indexes: unique slug; `(status, starts_at)`. Recurring events are deferred; V1 instances are entered individually.

#### `contact_submissions`

Retain only if operationally required; otherwise deliver and discard. If retained:

| Column                      | Type           | Rules                    |
| --------------------------- | -------------- | ------------------------ |
| `id`                        | uuid           | PK                       |
| `name`                      | text           | required; bounded        |
| `email`                     | text           | required; normalized     |
| `phone`                     | text           | optional                 |
| `subject`                   | text           | required; bounded        |
| `message`                   | text           | required; bounded        |
| `status`                    | text           | `new`, `handled`, `spam` |
| `created_at`                | timestamptz    | required                 |
| `handled_at` / `handled_by` | timestamp/uuid | optional                 |
| `retention_until`           | timestamptz    | required                 |

No public SELECT policy. Submission should go through a rate-limited server endpoint; do not permit anonymous direct inserts.

#### `service_times`

For V1, keep service times in source-controlled configuration if changes are infrequent. If administrator editing is a requirement, add a table with `name`, `day_of_week`, local `start_time`, timezone, location fields, `display_order`, and `is_active`; grant public read only for active rows and administrator-only writes.

### 4.6 Audit table

#### `audit_events`

| Column          | Type        | Rules                                  |
| --------------- | ----------- | -------------------------------------- |
| `id`            | uuid        | PK                                     |
| `actor_user_id` | uuid        | nullable for system activity           |
| `action`        | text        | required; stable action code           |
| `entity_type`   | text        | required                               |
| `entity_id`     | uuid        | optional                               |
| `metadata`      | jsonb       | redacted, minimal before/after details |
| `request_id`    | text        | optional correlation identifier        |
| `created_at`    | timestamptz | required; append-only                  |

Audit role changes, member suspension/reactivation, leader assignment, course/event publication, administrator-created/cancelled enrolments, resource deletion, and other privileged changes. Do not record secrets or full sensitive content.

### 4.7 Relationship summary

```text
auth.users 1--1 profiles
profiles   *--* roles             through user_roles
profiles   *--* courses           through course_leaders
courses    1--* lessons
lessons    1--* lesson_resources
profiles   *--* courses           through enrolments
enrolments 1--* lesson_completions *--1 lessons
profiles   1--* audit_events      as actor
profiles   1--* courses/events    as author/editor
```

### 4.8 Migration and seed strategy

- Keep numbered migrations in `supabase/migrations` and review generated SQL.
- Seed fixed roles and deterministic development fixtures. Production content seeding must be explicit and environment-safe.
- Run schema linting, migration replay on an empty database, and RLS tests in CI.
- Generate TypeScript database types from the migrated schema and fail CI on uncommitted drift.
- Never edit production tables manually as the normal workflow.

## 5. Role permissions

### 5.1 Permission principles

- Deny by default; enable RLS on every exposed application table and storage object table.
- A role grants capabilities; ownership/assignment narrows their scope.
- UI visibility is convenience, not security.
- Administrator operations use server-side services. A service-role client must not turn user-controlled requests into unrestricted database access.
- Public reads require `status = 'published'` and appropriate publication timing.
- Suspended accounts receive no member/course access even if their auth session still exists.

### 5.2 Capability matrix

| Capability                             |           Visitor |                Member |                                     Course leader |                                                 Administrator |
| -------------------------------------- | ----------------: | --------------------: | ------------------------------------------------: | ------------------------------------------------------------: |
| View public pages/service times        |               Yes |                   Yes |                                               Yes |                                                           Yes |
| View published event/course catalogue  |               Yes |                   Yes |                                               Yes |                                                           Yes |
| Submit contact form                    | Yes, rate-limited |     Yes, rate-limited |                                 Yes, rate-limited |                                             Yes, rate-limited |
| Register/reset own password            |               Yes |           Own account |                                       Own account |                                                   Own account |
| View/update profile                    |                No |                   Own |                                               Own |              Own; view/manage permitted member fields for all |
| View another member's profile          |                No |                    No | Limited identity for learners in assigned courses |                      Yes, only data needed for administration |
| Enrol in an open published course      |                No |                  Self |                                              Self |                                        Self or another member |
| View enrolled lesson content/resources |                No | Own active enrolments |      Own enrolments; plus assigned course content |                                                           All |
| Mark lesson complete                   |                No |         Own enrolment |                                     Own enrolment | Own; administrative correction via audited action if required |
| View course progress                   |                No |                   Own |                          Assigned-course learners |                                                           All |
| Create/edit courses and lessons        |                No |                    No |                             Assigned courses only |                                                           All |
| Publish/archive courses                |                No |         No by default |                                     No by default |                                                           Yes |
| Upload/delete lesson resources         |                No |                    No |                             Assigned courses only |                                                           All |
| Assign course leaders                  |                No |                    No |                                                No |                                                           Yes |
| View enrolments                        |                No |                   Own |                                  Assigned courses |                                                           All |
| Create/cancel enrolments               |                No |       Self-enrol only |                                     No by default |                                                           Yes |
| Create/edit/publish events             |                No |                    No |                                                No |                                                           Yes |
| Assign roles/suspend members           |                No |                    No |                                                No |                                          Yes, with safeguards |
| View audit events                      |                No |                    No |                                                No |                                                           Yes |

Administrators should not be able to read passwords, authentication tokens, or raw secrets; Supabase Auth never exposes passwords.

### 5.3 Table-level RLS intent

| Table                 | SELECT                                                                              | INSERT                                           | UPDATE                                               | DELETE                                                                   |
| --------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------ |
| `profiles`            | own; leader gets minimal learner projection via controlled view/function; admin all | controlled signup trigger                        | own safe fields; admin account operations via server | no direct user delete                                                    |
| `roles`               | authenticated read if needed                                                        | admin/server only                                | admin/server only                                    | never in normal operation                                                |
| `user_roles`          | own roles; admin all                                                                | admin/server only                                | none; replace through audited operations             | admin/server only                                                        |
| `courses`             | published to all; assigned drafts to leaders; admin all                             | leader/admin, with assignment semantics          | assigned leader or admin; publish fields admin-only  | archive preferred; admin only                                            |
| `course_leaders`      | own assignments; admin all; limited assigned-course visibility                      | admin/server only                                | admin/server only                                    | admin/server only                                                        |
| `lessons`             | published lessons for enrolled members; assigned leaders; admin                     | assigned leader/admin                            | assigned leader/admin; publication admin-only        | assigned leader/admin subject to policy; archive preferred               |
| `lesson_resources`    | metadata for authorized learners, assigned leaders, admin                           | assigned leader/admin                            | assigned leader/admin                                | assigned leader/admin plus storage cleanup                               |
| `enrolments`          | own; assigned-course leader; admin                                                  | atomic self-enrol function or admin              | admin; completion status via controlled logic        | no hard delete; cancel instead                                           |
| `lesson_completions`  | own; assigned-course leader; admin                                                  | own active enrolment through validated operation | no normal update                                     | own reversal only if product permits; otherwise admin audited correction |
| `events`              | published to all; admin all                                                         | admin                                            | admin                                                | archive/cancel preferred; admin                                          |
| `contact_submissions` | admin via server only                                                               | server endpoint only                             | admin via server only                                | retention job/server only                                                |
| `audit_events`        | admin via restricted server path                                                    | trusted server/function only                     | never                                                | retention policy only                                                    |

Use restricted views/functions for course leaders so they see learner display name and necessary progress, not phone numbers or unrelated profile data.

### 5.4 Storage policy intent

- Public assets: anonymous read, administrator write. Validate folder conventions and metadata.
- Course resources: no anonymous read. Members may read only resources belonging to published lessons in their active enrolments. Assigned leaders may manage objects within their assigned courses. Administrators may manage all.
- Prefer issuing signed URLs from a server endpoint after a fresh database authorization check. Keep expiry short and avoid logging the URL.
- Storage deletion must verify the database record and course scope before deleting the object.

## 6. Key workflows

### Registration

1. Validate name, email, password policy, consent, and bot challenge server-side.
2. Create Supabase account with a fixed safe redirect allowlist.
3. Verification email is sent; the callback exchanges the code for a session.
4. The profile trigger creates an active profile and the base `member` role only.
5. The member is sent to profile completion or the member course catalogue.

### Course self-enrolment

1. Authenticated active member requests enrolment; client-supplied user ID is ignored.
2. A transaction/database function verifies the course is published and open.
3. Insert enrolment with a uniqueness constraint; repeated requests return the same record.
4. Record an audit/analytics event as appropriate and redirect to the course.

### Lesson completion and progress

1. Confirm the authenticated user owns an active enrolment and the lesson belongs to its published course.
2. Upsert `lesson_completions` using the composite key.
3. Calculate progress from published lessons in a view/query.
4. If all required lessons are complete, atomically set enrolment status and `completed_at`.

### Resource download

1. Browser requests download by resource UUID, not arbitrary path.
2. Server loads resource, lesson, course, account status, and enrolment/leader permission.
3. If authorized, server creates a short-lived signed URL or streams the file with safe headers.
4. Denials return a non-revealing response; access can be logged without storing the signed URL.

### Course/event publishing

1. Administrator submits validated content.
2. Server checks required fields, slug uniqueness, temporal rules, and resource readiness.
3. Transaction sets status and publication timestamp and appends an audit event.
4. Public list/detail paths are revalidated.

## 7. Development phases

Each phase ends with code review, passing tests, security checks, an updated decision log, and deployable staging software. Estimates should be produced only after design/content decisions and team capacity are known.

### Phase 0 — Discovery and decisions

- Confirm the open questions in this plan.
- Define personas, user journeys, acceptance criteria, information architecture, content inventory, branding, accessibility target (WCAG 2.2 AA), privacy/retention requirements, and operational owners.
- Create threat model, data classification, recovery objectives, environment strategy, and architectural decision records.

**Exit:** signed-off scope, content ownership, workflows, wireframes, and security/privacy decisions.

### Phase 1 — Engineering foundation

- Initialize Next.js, TypeScript strict mode, Tailwind, linting/formatting, environment validation, and domain structure.
- Configure GitHub branch protection, pull-request template, CODEOWNERS as appropriate, dependency updates, secret scanning, and CI.
- Configure isolated Supabase development/staging projects and Vercel preview/production environments.
- Add Vitest, Playwright, accessibility checks, migration replay, and typed database generation.
- Establish error handling, structured logging, security headers, rate-limiting abstraction, and design tokens/components.

**Exit:** a minimal non-feature deployment passes CI in staging; no production data is used.

### Phase 2 — Database, authentication, and authorization

- Implement migrations for profiles, roles, assignments, courses, lessons, enrolments, completion, events, resources, and audit events.
- Implement registration, verification, login/logout, reset, session refresh, account status, profile, and bootstrap administrator runbook.
- Implement and test all RLS/storage policies and authorization helpers using distinct test identities.

**Exit:** identity lifecycle and role isolation pass integration and browser tests; RLS test suite proves deny-by-default behavior.

### Phase 3 — Public website

- Build navigation, footer, Home, About, Ministries, Service Times, published Events/Courses lists and details, and Contact.
- Add SEO metadata, sitemap, robots rules, social cards, accessible forms, spam protection, responsive images, performance budgets, and content validation.

**Exit:** approved responsive public site meets accessibility, SEO, performance, and contact delivery acceptance criteria.

### Phase 4 — Member learning experience

- Build profile management, course browsing, idempotent enrolment, member course dashboard, lesson viewer, signed resource access, completion, and progress display.
- Cover empty, loading, expired-session, suspended-account, archived-course, and failed-download states.

**Exit:** registration-to-course-completion journey passes on desktop/mobile viewport; cross-user data access tests fail safely.

### Phase 5 — Course leader and administrator tools

- Build member search/status/role management with last-admin safeguards.
- Build course, lesson, order, resource, leader assignment, enrolment/progress, and event management.
- Add draft/publish/archive flows, validation, confirmation patterns, audit logging, and accessible tables/forms.

**Exit:** permissions matrix is demonstrated by automated tests and stakeholder acceptance; privileged actions are audited.

### Phase 6 — Hardening and launch readiness

- Perform threat-model review, dependency and secret scans, authorization/RLS review, upload abuse testing, rate-limit testing, and OWASP-focused manual checks.
- Test migrations, backup restore, rollback, browser compatibility, accessibility, performance/load targets, email deliverability, data retention, and operational alerts.
- Prepare production configuration, DNS, custom domains, support process, privacy/terms pages, runbooks, and administrator training.

**Exit:** launch checklist signed off, restore drill passed, no unresolved critical/high security issues, production smoke tests ready.

### Phase 7 — Launch and stabilization

- Deploy migrations through the approved pipeline, deploy application, run smoke tests, verify telemetry/email/storage, and monitor closely.
- Triage defects against defined severity/SLA, capture feedback, and document V1.1 candidates.

**Exit:** stable production service, ownership handed to maintainers, post-launch review completed.

## 8. Test strategy

### Vitest

- Validation schemas, authorization decisions, progress calculation, slug/date utilities, state transitions, and formatting.
- Server actions/domain services with mocked external boundaries where appropriate.
- Database integration tests against a local/ephemeral Supabase instance for constraints, functions, and transactions.
- RLS matrix tests: unauthenticated, member A, member B, assigned leader, unassigned leader, administrator, and suspended account.

### Playwright

Critical flows:

- Register, verify in a controlled test setup, login, logout, and reset password.
- View/edit own profile; inability to see another member's profile.
- Browse, enrol, view lesson/resource, mark complete, and see progress.
- Assigned leader manages own course and views its learners; cannot access another course.
- Administrator manages member role/status, course/lesson/resource, enrolment, and event.
- Public visitor sees only published content; drafts and private files remain inaccessible.
- Contact success, validation, rate-limit/spam behavior, and failure recovery.

### Quality gates

- Type check, lint, unit tests, database/RLS integration tests, production build, Playwright smoke suite, accessibility checks, migration replay, and dependency/security scanning in CI.
- No flaky test is silently retried into acceptance; quarantine requires an owner and expiry.
- Test factories create isolated users and content. Never use production credentials or personal data.

## 9. Security and privacy risks

| Risk                                                                                | Impact   | Required mitigation                                                                                                                                       |
| ----------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Missing/incorrect RLS causes cross-user or public data exposure                     | Critical | RLS on every exposed table/bucket; deny-by-default; role-matrix integration tests; independent policy review                                              |
| Service-role key leaks into browser, logs, or CI output                             | Critical | Server-only env validation; secret scanning; log redaction; separate keys/projects; rotate immediately on exposure                                        |
| Privilege escalation through registration metadata or role endpoint                 | Critical | Always assign `member` server-side; never trust client role fields; administrator-only audited role mutations; last-admin safeguard                       |
| Broken object-level authorization (IDOR) on lessons, enrolments, profiles, or files | High     | Resolve ownership/assignment from authenticated user and database; use opaque IDs plus authorization; negative cross-user tests                           |
| Private file exposure through public buckets or long-lived URLs                     | High     | Dedicated private bucket; fresh authorization; short-lived signed URLs; avoid URL logging; storage policy tests                                           |
| Malicious uploads or stored XSS in course/event content                             | High     | File allowlist/size limits/scanning; random paths; safe content disposition; sanitize rich content on trusted boundary; CSP                               |
| Auth callback/open redirect or account takeover                                     | High     | Exact redirect allowlist; PKCE/current Supabase SSR pattern; secure cookies; strong reset flow; optional MFA for privileged users                         |
| CSRF on state-changing actions                                                      | High     | Same-site secure cookies, origin checks, framework-safe server actions, POST-only mutations, reauthentication for sensitive changes                       |
| Brute force, credential stuffing, registration/contact spam                         | High     | Supabase protections, rate limiting by multiple signals, bot challenge, generic auth errors, monitoring; never reveal account existence                   |
| Injection and unsafe query construction                                             | High     | Parameterized Supabase queries/functions; schema validation; no dynamic SQL from user input; locked function `search_path`                                |
| Oversharing personal/member data to leaders/admin UI or logs                        | High     | Data minimization; restricted projections; log redaction; retention schedule; access review; privacy notice                                               |
| Stale permissions in JWT/caches after role removal or suspension                    | High     | Database-authoritative checks for sensitive actions; short session/token strategy; forced sign-out/revocation process; no shared caching                  |
| Race conditions/duplicate enrolments or inconsistent completion                     | Medium   | Unique constraints; transactions; idempotent operations; invariant triggers/functions; concurrency tests                                                  |
| Supply-chain or compromised deployment                                              | High     | Lockfile, automated dependency review, branch protection, least-privilege GitHub/Vercel access, protected environments, provenance where available        |
| Misconfigured preview environment uses production data                              | High     | Separate projects and env scopes; deployment checks; synthetic preview data; restrict preview access                                                      |
| Data loss or harmful migration                                                      | High     | Reviewed migrations; staging rehearsal; backups/PITR; restore drills; forward-compatible changes and rollback plan                                        |
| Contact form leaks sensitive pastoral information                                   | High     | Warn users not to submit emergencies/sensitive details; minimal fields; encrypted transit/storage; restricted access; short retention; emergency guidance |
| Availability/cost abuse through endpoints or large files                            | Medium   | Rate/size limits, pagination, query indexes/timeouts, quotas/alerts, caching of public content, graceful degradation                                      |
| Accessibility/security regressions from administrator-authored content              | Medium   | Constrained editor, semantic components, validation, preview, accessibility guidance and automated/manual checks                                          |

### Additional security requirements

- Target OWASP ASVS Level 2 practices proportionate to the application.
- Require MFA for administrators if supported by the chosen Supabase plan/workflow; strongly recommend it for course leaders.
- Use a strong Content Security Policy, HSTS, `X-Content-Type-Options`, restrictive referrer and permissions policies, and frame protection.
- Return generic errors to users while preserving redacted diagnostic context server-side.
- Document incident response: containment, key rotation, user communication, evidence preservation, and recovery.
- Define account deletion/anonymization and legal retention before collecting member/contact data.

## 10. Recommended AI coding-agent roles

Agents are development tools only and are not product features. Each task should have one accountable human owner. Agents should work through small, reviewable branches/PRs with explicit scope, acceptance criteria, and prohibited files/actions.

### 1. Architecture and integration agent

- Owns architectural decision records, module boundaries, shared contracts, environment design, and cross-domain integration.
- Reviews migrations and interfaces for unnecessary coupling.
- Should not unilaterally broaden product scope.

### 2. Database and Supabase security agent

- Designs migrations, constraints, indexes, functions, RLS, storage policies, seeds, and generated types.
- Produces permission-matrix tests and explains the threat each policy addresses.
- Requires independent human/security review for privileged functions and policies.

### 3. Identity and application-security agent

- Implements auth lifecycle, server-side guards, role/status management, headers, validation, rate limiting, audit logging, and threat-model checks.
- Performs adversarial review for IDOR, escalation, CSRF, XSS, upload, and secret-handling risks.
- Must not use or expose production secrets.

### 4. Public web and design-system agent

- Builds accessible responsive components and public pages from approved designs/content.
- Owns semantic HTML, SEO, metadata, responsive images, and performance budgets.

### 5. Member-learning agent

- Implements enrolment, lesson viewing, resource access, completion, and progress experiences.
- Works against established authorization services; does not duplicate permission logic in the UI.

### 6. Administration agent

- Implements member, course, lesson, resource, leader, enrolment, progress, and event administration.
- Ensures destructive/publishing actions are deliberate and audited.

### 7. Test and quality agent

- Builds Vitest, database/RLS integration, Playwright, accessibility, and regression coverage.
- Owns test data factories, CI quality gates, and flaky-test reporting.
- Should test from externally observable behavior and not merely mirror implementation.

### 8. DevOps and release agent

- Configures CI/CD, environment validation, Vercel/Supabase separation, migration deployment, monitoring, backups, restore/rollback runbooks, and launch checks.
- Production deploys remain human-approved.

### Agent operating rules

- Give each agent least-privilege credentials and isolated non-production environments.
- Never paste production data, member records, secrets, or private pastoral messages into agent context.
- Require human review for authentication, authorization, RLS, migrations, dependencies, destructive operations, and production configuration.
- Have the test/security role review work from implementation roles; do not let one agent be the only author and approver of a sensitive change.
- Pin tools/dependencies where practical and inspect generated migrations, scripts, and workflow files.
- Record meaningful decisions in the repository rather than relying on chat history.

## 11. Repository and delivery governance

Recommended top-level artifacts once implementation begins:

```text
.github/workflows/
docs/adr/
docs/runbooks/
src/
supabase/migrations/
supabase/seed.sql
tests/e2e/
.env.example
README.md
PROJECT_PLAN.md
SECURITY.md
```

- Protect the default branch; require passing checks and review.
- Use short-lived feature branches and conventional, meaningful commits.
- Pull requests include scope, screenshots where relevant, migration/RLS impact, test evidence, security/privacy impact, rollback notes, and linked acceptance criteria.
- Maintain a decision log and update this plan when approved scope or architecture changes.
- Tag releases and maintain a lightweight changelog.

## 12. Definition of done for Version 1

Version 1 is done only when:

- Every included page and workflow meets approved acceptance criteria on supported mobile and desktop browsers.
- The permissions matrix is enforced in UI, server operations, database RLS, and storage policies, with negative automated tests.
- Authentication lifecycle, account suspension, resource access, progress calculation, and administrator workflows pass end-to-end tests.
- Accessibility review meets the agreed WCAG 2.2 AA target; critical performance budgets are met.
- Security review finds no unresolved critical/high issues, secrets are correctly scoped, and production headers/rate limits are verified.
- Migrations replay cleanly; backup restoration and application/database rollback procedures have been exercised.
- Monitoring, alerts, support ownership, privacy/retention procedures, incident response, and administrator documentation are operational.
- Approved public content, service times, events, courses, legal notices, contact destination, and SEO assets are present.
- A production smoke test succeeds after launch and responsible humans accept the handover.

## 13. Recommended immediate next steps

1. Resolve the product decisions listed in Section 2, especially registration approval, course enrolment/publishing rules, leader powers, content ownership, and privacy retention.
2. Convert the permission matrix and key workflows into explicit acceptance criteria and abuse cases.
3. Produce information architecture, wireframes, content inventory, and design tokens.
4. Approve the database model and RLS policy specification before UI implementation.
5. Create the repository foundation and isolated environments only after those decisions are signed off.

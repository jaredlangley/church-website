# Feature 1 — Authentication Module Implementation Plan

**Status:** Approved with amendments — implementation authorized  
**Prepared by:** AI Delivery Director  
**Governing documents:** `PROJECT_PLAN.md`, `PROJECT_RULES.md`, `AI_COMPANY.md`  
**Feature classification:** Level C — Sensitive  
**Implementation authorization:** Not granted by this document  
**Last updated:** 3 August 2026

## 0. Delivery brief and decision gates

### Task

Plan Version 1 authentication, identity, session, profile, role, protected-route, suspension, server-authorization, Supabase Auth, and Row Level Security behavior. No application or database code is authorized in this planning task.

### In scope

- Email/password registration with email verification.
- Login and logout.
- Password-reset request and password update.
- Supabase SSR session creation, refresh, and termination.
- Profile creation and member-owned profile updates.
- Visitor, Member, Course Leader, and Administrator semantics.
- Protected-route policy and reusable server-side authorization.
- Account suspension and reactivation behavior.
- Identity-related database tables, functions, triggers, grants, RLS plans, and tests.
- Administrator-only role and account-status operations required by the identity domain.
- Auditing of privileged identity operations.

### Out of scope

- OAuth/social login, passwordless login, anonymous Supabase users, phone authentication, and custom authentication providers.
- Course leader assignment to a particular course; that remains the future `course_leaders` relationship in the learning domain.
- Full member-management or administrator UI beyond any minimal identity control required to prove authorization.
- Course, lesson, enrolment, event, resource, contact, payment, notification, or CMS functionality.
- Product AI features.

### Approved governing decisions

1. Registration is open to the public, requires email verification, and creates an active Member account.
2. Email/password is the only Version 1 sign-in method.
3. `visitor` is an unauthenticated state and is never stored in `user_roles`.
4. Every authenticated application user holds `member`; `course_leader` and `administrator` are additive roles.
5. Account suspension is application-owned in `profiles.account_status`. Database and server checks deny access immediately even if a previously issued JWT remains cryptographically valid.
6. Course-leader role assignment is global eligibility; actual access to course data will additionally require a future `course_leaders` course assignment.
7. Registration collects only first name, last name, email address, password, and password confirmation.
8. Initial display name is generated from the normalized first name plus last name. A member may change it later from the authenticated Profile page.
9. Phone number is not collected at registration. It remains optional and may be added or edited only from the authenticated Profile page.
10. MFA is not implemented in Version 1. Architecture must remain compatible with a separately planned Version 2 MFA capability.
11. Avatar upload is deferred until the Storage/privacy strategy is approved.
12. No service-role client is required for ordinary registration, login, profile, role lookup, or protected-route authorization. Any proposed service-role use requires a separate Level C review.

### Required approvals before implementation

- Product Owner: confirms the assumptions above and all user-facing acceptance criteria.
- Human Technical Approver: approves schema, trigger, session, route, and server-authorization design.
- Human Security & Privacy Approver: approves authentication, RLS, suspension, role-management, logging, rate-limit, and personal-data controls.
- Independent AI reviews: Database/Supabase, Identity, Application Security, Privacy, Accessibility, and Quality.

## 1. Business objective

Provide a secure and accessible identity foundation that allows a person to register, verify ownership of an email address, authenticate, maintain a server-rendered session, manage a minimal profile, recover access, and sign out. The same foundation must reliably distinguish unauthenticated visitors, members, course leaders, administrators, and suspended accounts for all subsequent features.

The outcome is successful when:

- Legitimate users can complete the identity lifecycle without staff intervention.
- Privileged roles can never be self-selected or inferred from client-controlled metadata.
- Suspended users cannot access protected routes or application data, including through an old session.
- Every sensitive request is authorized close to the data source.
- RLS remains the final database boundary if a browser or server route is called directly.
- Future learning and administration features can consume one documented authorization service instead of reimplementing role logic.

### Business measures

- Registration-to-verification completion can be measured without recording passwords, tokens, or email-link contents.
- Authentication errors remain low and operationally diagnosable through redacted structured logs.
- No cross-user profile access, role escalation, suspended-user access, or draft/private data access is possible in the authorization test matrix.
- Password reset, verification, and session refresh work in local, preview/staging, and production redirect configurations.

## 2. Database tables and identity model

Supabase owns `auth.users`, identities, refresh tokens, password hashes, and authentication sessions. Application code must not query the Auth schema through the public Data API or duplicate passwords, session tokens, or email-verification state.

### 2.1 `auth.users` — Supabase-owned

Purpose: canonical authentication identity and verified email state.

Application rules:

- Reference only `auth.users.id`, its primary key.
- Do not alter Supabase-owned columns, constraints, or token/session tables.
- Do not duplicate email in `public.profiles` for Feature 1.
- Treat `raw_user_meta_data` as user-controlled. It may carry validated, non-privileged profile seed fields but must never determine role, account status, or authorization.
- Never read or expose password hashes, refresh tokens, recovery tokens, or confirmation tokens.

### 2.2 `public.profiles`

Purpose: application-owned member identity and account state.

| Column           | Type                             | Nullability/default        | Constraint and use                                                                                        |
| ---------------- | -------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------- |
| `id`             | uuid                             | required                   | PK and FK to `auth.users(id)`; approved delete/anonymization behavior must be confirmed before production |
| `display_name`   | text                             | required                   | trimmed; bounded; safe display text                                                                       |
| `first_name`     | text                             | nullable                   | trimmed and bounded                                                                                       |
| `last_name`      | text                             | nullable                   | trimmed and bounded                                                                                       |
| `phone`          | text                             | nullable                   | normalized/validated; private by default                                                                  |
| `account_status` | `account_status` or checked text | required, default `active` | only `active` or `suspended`; members cannot modify                                                       |
| `created_at`     | timestamptz                      | required, default `now()`  | UTC audit timestamp                                                                                       |
| `updated_at`     | timestamptz                      | required                   | maintained by approved trigger/service                                                                    |

Indexes:

- Primary key on `id` is sufficient for own-profile and authorization lookup.
- An administrator member-search index may be added later from demonstrated query needs; do not pre-index personal fields without need.

Column privileges:

- Authenticated users may select their own allowed profile projection.
- Members may update only `display_name`, `first_name`, `last_name`, and `phone` on their own row.
- Members must not directly update `id`, `account_status`, or timestamps.
- Administrator status changes use a controlled, audited server operation/database function rather than broad client update privileges.

### 2.3 `public.roles`

Purpose: fixed application-role catalogue.

| Column        | Type | Rules                                                       |
| ------------- | ---- | ----------------------------------------------------------- |
| `code`        | text | PK; fixed values `member`, `course_leader`, `administrator` |
| `name`        | text | required human-readable name                                |
| `description` | text | optional bounded explanation                                |

Seed requirements:

- Migration inserts all three roles deterministically.
- `visitor` is not inserted.
- Ordinary authenticated users may read fixed role definitions only if required by UI; otherwise role descriptions remain server-read.
- No ordinary user may insert, update, or delete role definitions.

### 2.4 `public.user_roles`

Purpose: normalized additive role assignments.

| Column        | Type        | Rules                                                                            |
| ------------- | ----------- | -------------------------------------------------------------------------------- |
| `user_id`     | uuid        | FK to `profiles(id)`                                                             |
| `role_code`   | text        | FK to `roles(code)`                                                              |
| `assigned_by` | uuid        | nullable FK to `profiles(id)`; null only for system bootstrap/default assignment |
| `assigned_at` | timestamptz | required, default `now()`                                                        |

Constraints and behavior:

- Composite primary key (`user_id`, `role_code`) makes assignment idempotent.
- New accounts receive only `member` through the controlled new-user trigger.
- `course_leader` and `administrator` are added or removed only by a current active administrator using an audited operation.
- Removing `member` from a normal account is prohibited in Version 1.
- The last active administrator cannot remove their own administrator role, be suspended, or otherwise leave the system without an active administrator.
- Direct client mutation is denied; users may read their own effective roles, and administrators may receive only the data needed through controlled queries.

### 2.5 `public.audit_events`

Purpose: append-only record of privileged identity actions.

Feature 1 requires the project-plan structure:

| Column          | Type        | Use                                                                                                                                  |
| --------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `id`            | uuid        | PK                                                                                                                                   |
| `actor_user_id` | uuid        | nullable only for approved system operations                                                                                         |
| `action`        | text        | stable codes such as `identity.role_assigned`, `identity.role_removed`, `identity.account_suspended`, `identity.account_reactivated` |
| `entity_type`   | text        | `profile` or `user_role`                                                                                                             |
| `entity_id`     | uuid        | affected user/profile identifier                                                                                                     |
| `metadata`      | jsonb       | minimal redacted context; no email, token, password, or full profile dump                                                            |
| `request_id`    | text        | optional correlation identifier                                                                                                      |
| `created_at`    | timestamptz | append timestamp                                                                                                                     |

Only trusted functions/server operations append identity audit events. Ordinary members cannot select them. Administrator access must use the restricted path established by the administration feature.

### 2.6 Private authorization schema/functions

Place RLS helper functions in an unexposed schema such as `private`, not in a Data API exposed schema.

Planned helpers:

- `private.is_active_user(user_id default auth.uid()) -> boolean`
  - Returns true only when the supplied/current user has a profile with `account_status = 'active'`.
  - Not directly executable by arbitrary callers except as required by policies.
- `private.has_role(required_role, user_id default auth.uid()) -> boolean`
  - Requires an active account and an exact `user_roles` assignment.
  - `administrator` does not silently imply unrelated course assignment; resource-scoped policies remain additional checks.
- `private.is_last_active_administrator(user_id) -> boolean`
  - Used only inside privileged role/status functions to enforce the final-administrator invariant.

Any `SECURITY DEFINER` function must:

- Set an empty/locked `search_path` and fully qualify all objects.
- Have minimal execution grants.
- Avoid dynamic SQL and user-controlled object names.
- Be reviewed independently and tested for every role and suspended state.

### 2.7 New-user trigger

One minimal, idempotent `AFTER INSERT ON auth.users` trigger will:

1. Insert `profiles` using the new Auth user UUID and only approved bounded profile metadata.
2. Insert the base `member` role with a system/null assigner.
3. Return the Auth row.

Requirements:

- The trigger must never read a role or account status from user metadata.
- Profile and member-role creation occur in the same transaction as Auth user creation.
- Duplicate-safe logic is permitted only if it does not conceal inconsistent state.
- Trigger errors block signup; local integration tests must cover success, invalid metadata, and failure recovery.
- A reconciliation query/runbook must identify Auth users missing a profile or base role after operational incidents.

### 2.8 RLS planning matrix

RLS is enabled before any application table is exposed or seeded with user data.

| Object                | Visitor/anon    | Active Member                                               | Active Course Leader                       | Active Administrator                                          | Suspended authenticated user |
| --------------------- | --------------- | ----------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------- | ---------------------------- |
| `profiles` SELECT     | none            | own safe row                                                | own; future learner projection is separate | all necessary member fields through approved path             | none                         |
| `profiles` INSERT     | none            | none; trigger only                                          | none                                       | none; trigger/invited Auth flow only                          | none                         |
| `profiles` UPDATE     | none            | own safe columns only                                       | own safe columns only                      | own safe columns; account operations through audited function | none                         |
| `profiles` DELETE     | none            | none                                                        | none                                       | none in normal operation                                      | none                         |
| `roles` SELECT        | none by default | own effective role presentation through server/relationship | same                                       | all as needed                                                 | none                         |
| `roles` mutation      | none            | none                                                        | none                                       | controlled migration only                                     | none                         |
| `user_roles` SELECT   | none            | own rows                                                    | own rows                                   | all necessary rows through approved path                      | none                         |
| `user_roles` mutation | none            | none                                                        | none                                       | audited privileged function only                              | none                         |
| `audit_events` SELECT | none            | none                                                        | none                                       | restricted administrative path                                | none                         |
| `audit_events` INSERT | none            | none                                                        | none                                       | trusted privileged function only                              | none                         |
| private helpers       | none directly   | policy use only                                             | policy use only                            | policy/trusted operation use                                  | returns false for access     |

Every future authenticated-domain policy must include active-account enforcement, either directly or through the approved helper. A valid JWT alone must never grant application data access.

### 2.9 Migration units

Prepare small reviewed migrations in this order:

1. Create private schema, account-status type/check, roles, profiles, user_roles, and audit_events with constraints/indexes.
2. Seed fixed roles and establish grants/revocations.
3. Create authorization helpers and RLS policies.
4. Create/test the new-user trigger.
5. Create privileged role/status functions and last-administrator safeguards.
6. Regenerate `database.types.ts` from the migrated local schema.

Each migration must replay from an empty local database and have a roll-forward/rollback plan. No dashboard-only schema edits are allowed.

## 3. Supabase Auth setup

### 3.1 Environment isolation

- Local/development, Vercel Preview/staging, and Production use separate Supabase projects and data.
- Preview must never connect to Production by default.
- Required public variables remain `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- No service-role variable is added unless a separately reviewed need is approved.
- Real credentials never enter Git, tests, screenshots, logs, plans, or AI context.

### 3.2 Provider configuration

- Enable email/password authentication.
- Require email confirmation before normal member access.
- Disable anonymous sign-ins and unused providers.
- Configure an approved password minimum and compromised-password protection if supported by the selected plan.
- Configure Supabase authentication rate limits and bot protection appropriate to registration, login, resend, and recovery traffic.
- Production uses an approved custom SMTP sender/domain with SPF, DKIM, DMARC, delivery monitoring, and non-sensitive templates.
- Authentication responses must not reveal whether an email is registered.

### 3.3 URL and redirect configuration

For each environment, configure:

- One exact Site URL.
- Exact allowlisted callback URLs for local, approved Preview/staging hosts, and Production.
- Confirmation email links to the approved confirmation handler.
- Password-recovery links to the single-purpose reset flow.

Do not accept arbitrary `next`, `redirectTo`, host, scheme, or callback values from request input. If a post-auth return path is supported, it must be an internal relative path selected from an allowlist and normalized server-side.

### 3.4 Email templates

Templates required:

- Confirm registration/email ownership.
- Reset password/recover account.
- Optional resend-verification variant if Supabase uses the same confirmation template.

Templates must:

- Clearly identify the church and purpose after branding/content approval.
- Avoid passwords, internal IDs, roles, or unnecessary personal data.
- State expiry and what to do if the recipient did not request the action.
- Link only to allowlisted application handlers over HTTPS in deployed environments.
- Be tested in local mail capture and staging before production.

### 3.5 SSR clients and session refresh

- Retain distinct browser and server client factories using `@supabase/ssr`.
- Add a Next.js `proxy.ts` using the current Supabase SSR cookie pattern to refresh sessions and copy all response cookies/headers correctly.
- Proxy performs only optimistic route classification and redirects; it must not perform database role checks or serve as the authorization boundary.
- Authenticated pages, Server Actions, and Route Handlers must be dynamic and non-cacheable where session refresh or personal data is involved.
- Never cache a response containing `Set-Cookie`, user/profile/role data, or authentication errors in a shared cache.

### 3.6 Session validation policy

- Proxy may use locally validated claims/session state only for refresh and optimistic routing.
- Sensitive server operations must validate the user with the current supported Supabase server method and then query authoritative profile/account/role state.
- `getClaims()` alone is insufficient for sensitive authorization because it validates token signature/expiry but does not prove the session has not been revoked server-side.
- Central authorization helpers return minimal typed identity context, for example user UUID, account status, and effective role codes—never raw tokens.
- Per-render memoization may prevent duplicate checks, but authorization data must not be cached across users or requests.
- Logout clears the current session cookies; redirect occurs only after Supabase sign-out succeeds or a safe local cleanup path is applied.

### 3.7 Account suspension behavior

Suspension is enforced in this order:

1. An active administrator performs an audited status operation.
2. Database transaction verifies actor authorization and last-administrator invariant.
3. `profiles.account_status` becomes `suspended` and an audit event is appended atomically.
4. Every RLS policy and secure server authorization helper denies the suspended account immediately.
5. On the next protected request, the application clears the local session where possible and redirects to `/account/suspended` or login with a non-revealing status message.
6. Login may authenticate at Supabase, but the application status check immediately signs out/denies the suspended account.

Do not claim that changing application status cryptographically revokes every already-issued JWT. The security guarantee comes from server and RLS checks. If immediate global Supabase-session revocation is later required, plan and approve a narrowly scoped Auth Admin operation separately.

### 3.8 Bootstrap administrator

- Do not seed a production administrator email or password.
- Provide an operator runbook that promotes a known verified Member UUID through a reviewed, one-time controlled database operation.
- Record actor/system context and verify that at least one active administrator exists.
- Remove or disable any one-time bootstrap path after use.
- Never expose bootstrap capability through a public route.

## 4. User flow diagrams

### 4.1 Registration and verification

```text
Visitor opens /register
  -> enters display name, email, password, confirmation, consent
  -> client provides usability validation only
  -> register Server Action validates all fields and abuse controls
  -> Supabase Auth creates unverified auth.users record
  -> database trigger creates active profile + member role atomically
  -> Supabase sends confirmation email
  -> application returns generic "check your email" state
  -> user follows allowlisted confirmation link
  -> /auth/confirm validates token hash/type with Supabase
      -> success: establish/refresh session, verify active profile + member role
          -> redirect to /account/profile or approved internal destination
      -> expired/invalid: show accessible failure and resend option
```

### 4.2 Login

```text
Visitor opens /login
  -> submits email and password
  -> login Server Action validates bounded input and rate limit
  -> Supabase verifies credentials
      -> invalid/unverified: generic safe error; no account enumeration
      -> valid: secure server authorization loads profile + roles
          -> active: session retained; redirect to approved internal route
          -> suspended: sign out/clear local session; show suspension message
```

### 4.3 Session refresh and protected request

```text
Browser requests protected route
  -> Next.js Proxy refreshes Supabase cookie session if needed
  -> optimistic check
      -> no valid session: redirect to /login with safe relative return path
      -> session present: route continues
  -> protected page/DAL performs secure authorization
      -> validates current user/session server-side
      -> queries profiles + user_roles under RLS
      -> missing/inactive/unauthorized: deny or redirect without revealing data
      -> active and authorized: return minimal DTO; render dynamic private page
```

### 4.4 Logout

```text
Authenticated user activates Logout
  -> POST/Server Action with origin/session protections
  -> Supabase signs out current session and clears cookies
  -> private cached state is not reused
  -> redirect to public home or /login with confirmation status
  -> back/forward navigation cannot reveal server-protected content
```

### 4.5 Password reset

```text
Visitor opens /forgot-password
  -> submits email
  -> server validates and applies abuse controls
  -> Supabase sends recovery email when eligible
  -> always return same generic response
  -> user follows exact allowlisted recovery link
  -> /auth/confirm verifies recovery token and establishes recovery session
  -> redirect to /reset-password (single-purpose, no shared caching)
  -> user enters and confirms new password
  -> updatePassword Server Action validates recovery session + password policy
      -> success: update password, clear/re-establish session per policy, confirm
      -> expired/invalid: safe error and new-request option
```

### 4.6 Profile update

```text
Active Member opens /account/profile
  -> server authorization returns own minimal profile DTO
  -> member submits allowed profile fields
  -> updateProfile Server Action revalidates current user + active status
  -> runtime schema validates/normalizes fields
  -> RLS + column grants restrict update to own safe fields
  -> success or accessible field/global error is returned
```

### 4.7 Role assignment/removal

```text
Active Administrator requests role change for target UUID
  -> server validates actor through authoritative database state
  -> validates target, role code, and allowed transition
  -> transaction checks last-active-administrator invariant
  -> idempotently inserts/deletes user_roles row
  -> appends redacted audit event
  -> returns minimal result
  -> target's next sensitive request reads current database roles
```

### 4.8 Suspension/reactivation

```text
Active Administrator requests target status change
  -> authoritative administrator check
  -> transaction validates target and last-admin invariant
  -> updates profile status + writes audit event
  -> all RLS/server checks deny suspended target immediately
  -> target's next protected request clears session and redirects safely

Administrator reactivates target
  -> same audited checks
  -> status becomes active
  -> user may log in again; existing stale client state is not trusted
```

## 5. Route structure

Routes use App Router groups without changing public URLs.

```text
src/app/
  (auth)/
    register/page.tsx
    login/page.tsx
    verify-email/page.tsx
    forgot-password/page.tsx
    reset-password/page.tsx
  (member)/
    account/
      layout.tsx
      profile/page.tsx
  (public)/
    account/
      suspended/page.tsx
  auth/
    confirm/route.ts
  proxy.ts                         # actual Next.js location to follow framework convention
```

Route behavior:

| Route                | Audience                     | Behavior                                                                               |
| -------------------- | ---------------------------- | -------------------------------------------------------------------------------------- |
| `/register`          | visitor                      | Registration form; authenticated active users redirect to profile/member landing       |
| `/login`             | visitor                      | Login form; active authenticated users redirect; suspended users are signed out/denied |
| `/verify-email`      | visitor/unverified           | Generic check-email, resend, expired-link guidance                                     |
| `/forgot-password`   | visitor                      | Generic recovery request                                                               |
| `/reset-password`    | valid recovery session       | Single-purpose password update; otherwise deny and offer restart                       |
| `/auth/confirm`      | token callback               | Route Handler validates only approved token types and redirects safely                 |
| `/account/profile`   | active authenticated member+ | Dynamic own-profile read/update                                                        |
| `/account/suspended` | public status page           | Non-sensitive explanation/support path; no private account data                        |

Protected-route categories:

- Public: normal public pages and `/account/suspended`.
- Auth-only: registration, login, verification, recovery.
- Active authenticated: `/account/**`, future `/learn/**`.
- Course leader: future assigned-course routes require both role and resource assignment.
- Administrator: future `/admin/**` requires active administrator role on every page/action/handler.

Proxy matcher exclusions must cover immutable framework assets and deliberate public files, but not provide a bypass to protected Route Handlers. Server authorization is repeated at every protected entry point.

## 6. Folder structure

```text
src/
  app/
    (auth)/...                     # auth pages and route-local UI only
    (member)/account/...           # protected profile page composition
    (public)/account/suspended/... # public suspension guidance
    auth/confirm/route.ts           # verification/recovery callback boundary
  modules/
    identity/
      actions/
        register.ts
        login.ts
        logout.ts
        resend-verification.ts
        request-password-reset.ts
        update-password.ts
        update-profile.ts
        manage-account-status.ts
        manage-user-role.ts
      components/
      schemas/
      server/
        authorization.ts
        identity-service.ts
        profile-repository.ts
        role-repository.ts
        auth-errors.ts
      types/
      index.ts                      # deliberate public module API
  lib/
    supabase/
      browser.ts
      server.ts
      proxy.ts                      # cookie refresh helper consumed by root proxy
      database.types.ts             # generated only
    security/
      safe-redirect.ts
      rate-limit.ts                 # approved adapter/abstraction
      request-context.ts
    validation/
  test/
    factories/
      identity.ts
supabase/
  migrations/
  seed.sql
tests/
  e2e/
    authentication.spec.ts
    authorization.spec.ts
```

Structure rules:

- Route files orchestrate; they do not contain reusable domain business logic.
- Identity server code is marked server-only and is not exported to Client Components.
- The identity module exposes a small public API; deep cross-module imports are prohibited.
- Database types are generated after migrations and never manually maintained.
- Test factories use synthetic identities only.

## 7. Components

Components are accessible, server-first, and domain-specific unless genuinely reusable.

| Component                | Type                           | Responsibility                                                                                    |
| ------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `RegistrationForm`       | Client leaf inside Server page | Display fields, pending state, field/global errors, password guidance; invoke registration action |
| `LoginForm`              | Client leaf                    | Email/password submission, pending/error state, recovery link                                     |
| `VerificationNotice`     | Server or minimal Client       | Generic check-email guidance and safe resend entry point                                          |
| `ResendVerificationForm` | Client leaf                    | Resend request with cooldown feedback and generic response                                        |
| `ForgotPasswordForm`     | Client leaf                    | Recovery request and non-enumerating success state                                                |
| `ResetPasswordForm`      | Client leaf                    | New/confirm password, policy guidance, expired recovery handling                                  |
| `LogoutButton`           | Client/form leaf               | POST/Server Action logout with pending state; no GET logout                                       |
| `ProfileForm`            | Client leaf                    | Edit only approved own-profile fields with accessible validation                                  |
| `AuthStatusMessage`      | Shared identity component      | Consistent success/error/advisory presentation with appropriate live-region behavior              |
| `PasswordRequirements`   | Presentational                 | Human-readable policy; not the only validation mechanism                                          |
| `SuspendedAccountNotice` | Server component               | Non-sensitive status and approved contact/support guidance                                        |
| `RoleBadgeList`          | Server/presentational          | Display effective roles only where needed; never an authorization control                         |

Admin role/status controls should be planned as identity-domain components but integrated into the later member-management administration screen. Feature 1 must implement and test the secure underlying operations before any administrative UI consumes them.

No global client authentication provider is required for server-rendered authorization. Client session state must never be treated as authoritative.

## 8. Server Actions and Route Handlers

All Server Actions are public-facing mutation endpoints: validate input, verify origin/session as applicable, normalize errors, avoid logging secrets, and return typed safe states.

### 8.1 `register`

- Input: first name, last name, email, password, and password confirmation only. An infrastructure-level bot token may accompany the request without becoming a visible registration profile field.
- Validate bounded fields, email normalization, password policy, matching confirmation, abuse controls.
- Call Supabase sign-up with an exact confirmation redirect.
- Generate initial display name from normalized first name plus last name and send only those non-privileged validated profile fields as metadata.
- Return a generic check-email result; do not reveal existing-account state.
- Never accept role, account status, user ID, redirect host, or owner fields.

### 8.2 `login`

- Input: email, password, optional safe internal return path.
- Validate input and rate limit before Supabase credential verification.
- On success, perform authoritative profile/status/role lookup.
- Suspended or inconsistent accounts are signed out and denied.
- Return generic credentials/verification errors and safe redirect instructions.

### 8.3 `logout`

- Requires a state-changing POST/Server Action invocation.
- Sign out the current session and clear cookies using the supported SSR flow.
- Redirect only to an approved public path.
- Never place access/refresh tokens in response bodies, URLs, or logs.

### 8.4 `resendVerification`

- Accept and normalize email without revealing registration state.
- Apply strict cooldown/rate limits and bot protection as approved.
- Use exact allowlisted confirmation redirect.
- Return the same user-facing response whether or not delivery occurs.

### 8.5 `requestPasswordReset`

- Accept normalized email and apply rate limits/bot protection.
- Use exact reset callback URL.
- Always return a generic response.
- Never log the reset URL or token.

### 8.6 `updatePassword`

- Require a valid current recovery/authenticated session appropriate to the reset flow.
- Validate new password and confirmation on server.
- Update through Supabase Auth.
- Define and test post-reset session behavior; recommended default is sign out other sessions if supported/approved and require a fresh normal login after confirmation.
- Return safe success/failure states without token detail.

### 8.7 `updateProfile`

- Revalidate current user and active account through the central authorization service.
- Accept only approved safe profile fields.
- Normalize/validate values and update through RLS/column privileges.
- Ignore/reject submitted `id`, email, role, account status, and timestamps.
- Return a minimal profile DTO.

### 8.8 `setAccountStatus`

- Administrator-only trusted operation; no direct client table update.
- Input: target UUID, `active` or `suspended`, optional bounded reason code if approved.
- Validate current active administrator, target existence, transition, self/last-admin safeguard.
- Update and audit in one transaction.
- Return minimal status result; do not expose Auth internals.

### 8.9 `assignUserRole` / `removeUserRole`

- Administrator-only trusted operations.
- Validate target UUID and fixed role code; reject `visitor` and unknown values.
- Preserve base Member role and last-active-administrator invariant.
- Make duplicate assignment/removal idempotent where safe.
- Write a minimal audit event atomically.
- Never grant course data access without future course assignment policy.

### 8.10 `/auth/confirm` Route Handler

- Accept only the exact Supabase token-hash and approved confirmation/recovery types.
- Verify/exchange with Supabase using the current SSR flow.
- Reject missing, expired, replayed, malformed, or unexpected token types safely.
- Normalize the destination against an internal allowlist.
- Never log or persist token/hash query values.
- Set private/no-store cache controls.

### 8.11 Central authorization API

Planned server-only functions:

- `getOptionalIdentity()` — minimal identity or null for public rendering.
- `requireActiveMember()` — authenticated, verified, profile exists, active, Member role.
- `requireRole(roleCode)` — active user plus authoritative exact role.
- `requireAdministrator()` — active administrator for privileged operations.
- `getOwnProfile()` — minimal own-profile DTO after authorization.

Every protected page, action, and handler calls the appropriate function close to its data operation. Layout checks are usability only and do not replace leaf/action authorization.

## 9. Security considerations

### 9.1 Threat controls

| Threat                            | Required control                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Privileged role self-assignment   | Never accept role metadata; fixed member assignment in trigger; administrator-only audited functions                           |
| Broken object-level authorization | Derive actor UUID from verified session; own-row RLS; negative cross-user tests                                                |
| Suspended JWT remains valid       | Active-status check in secure server authorization and every authenticated-domain RLS policy                                   |
| Account enumeration               | Generic registration/login/recovery/resend messages and comparable response behavior                                           |
| Credential stuffing/brute force   | Supabase limits, application rate limiting, bot protection, monitoring, optional breached-password checks                      |
| Open redirect                     | Exact environment allowlists; normalized internal relative return paths only                                                   |
| CSRF                              | SameSite secure cookies, origin validation where needed, POST/Server Actions for mutations, no GET logout                      |
| Session leakage through caching   | Dynamic/no-store authenticated routes; correctly propagate refresh response headers/cookies; never cache `Set-Cookie` publicly |
| Token/secret leakage              | No tokens in logs, analytics, errors, screenshots, test fixtures, or persistent application tables                             |
| Stored/reflected XSS              | React escaping, bounded plain-text profile fields, no raw HTML rendering, CSP review                                           |
| Trigger blocks all signups        | Minimal transaction, locked search path, constraints, local integration/failure tests, reconciliation runbook                  |
| RLS recursion/performance         | Private security-definer helpers, locked search path, minimal grants, query-plan tests                                         |
| Stale database roles              | Read authoritative roles for sensitive requests; JWT role claims are not the source of truth                                   |
| Last administrator removed        | Transactional invariant covering role removal and suspension                                                                   |
| Recovery-link replay/expiry       | Supabase token verification, single-purpose flow, safe failure, no token logging                                               |
| Service-role misuse               | Do not add it for ordinary identity flows; separate approval and server-only wrapper if ever required                          |

### 9.2 Password and email rules

- Passwords are accepted only by Supabase Auth operations and are never stored, echoed, or logged by application code.
- Do not trim or transform passwords silently.
- Server validation mirrors the approved Supabase password policy and provides usable guidance without weakening it.
- Email is normalized only in a way compatible with Supabase; do not invent provider-specific canonicalization.
- Authentication errors preserve privacy and do not expose whether the address exists or is suspended.

### 9.3 Cookies and sessions

- Use only the supported `@supabase/ssr` cookie integration and PKCE/auth-code flow.
- Deployed cookies use secure transport and appropriate SameSite settings through the supported library behavior.
- Session-bearing responses are private/no-store and never ISR/shared-CDN cached.
- Proxy must preserve Supabase-provided cache headers when refreshed tokens set cookies.
- Back/forward navigation must cause the server to reauthorize protected content.

### 9.4 Logging, monitoring, and audit

Log only stable event codes, request/correlation ID, safe outcome category, route/action, duration, and environment. Do not log email by default; if operational correlation requires an identifier, use a reviewed pseudonymous value.

Monitor:

- Elevated registration/login/reset/resend failures.
- Rate-limit/bot-challenge triggers.
- Trigger/profile-creation failures.
- Repeated unauthorized/forbidden protected-route access.
- Privileged role/status operations.
- SMTP delivery/bounce failures without exposing email content.

### 9.5 Security review gates

Implementation cannot merge until:

- Independent RLS and Auth review is complete.
- Threat/abuse tests pass.
- No critical/high finding remains.
- Human Technical and Security & Privacy Approvers approve the exact migration/action/session design.

## 10. Accessibility considerations

Target WCAG 2.2 AA.

- Every auth form has a programmatic heading, visible labels, correct input type, `autocomplete` tokens, and clear required/optional indication.
- Recommended autocomplete values include `name`, `email`, `current-password`, and `new-password` as appropriate.
- Password managers and paste must work; do not block paste or impose unnecessary composition rules.
- Show/hide password controls must be keyboard operable, announce state, preserve focus, and have an accessible name.
- Validation runs on the server and may be mirrored client-side for usability. Errors are associated with fields and summarized at the top when multiple fields fail.
- On submit failure, focus moves predictably to the error summary or first invalid field without losing entered non-password values. Password retention behavior must be security-reviewed.
- Pending states are announced, prevent accidental duplicates, and do not create indefinite disabled controls.
- Generic account-enumeration messages remain understandable; explain the next safe action without confirming account existence.
- Success, verification, reset, suspension, and session-expired states use appropriate live regions without excessive interruption.
- All flows work with keyboard only, screen reader, touch, 200% zoom, text spacing changes, high contrast, and reduced motion.
- Focus indicators and controls meet contrast and target-size requirements.
- Time-limited email/recovery steps explain expiry and provide an accessible resend/restart path.
- Bot protection must have an accessible alternative and must not rely solely on a cognitive puzzle.
- Authentication must not require a cognitive-function test without an accessible alternative under WCAG 2.2.
- Automated checks are supplemented by manual keyboard and representative screen-reader testing.

## 11. Testing strategy

### 11.1 Vitest unit tests

- Registration, login, recovery, password, profile, role, and account-status validation schemas.
- Safe internal redirect normalization and hostile redirect rejection.
- Supabase error-to-safe-UI error mapping without enumeration.
- Authorization-decision functions for active/suspended and each role.
- State-transition rules, including prohibited Member removal and final-administrator safeguards.
- Server Action behavior with Supabase/network boundaries mocked only at the external boundary.
- Accessible form states and component interactions using Testing Library.

### 11.2 Local Supabase integration tests

Run against a clean local/ephemeral Supabase instance:

- Migration replay and schema lint.
- Fixed-role seed idempotency.
- New Auth user creates exactly one profile and one Member assignment.
- Trigger rejects/handles invalid or oversized metadata as designed.
- Constraints prevent unknown/duplicate roles and invalid account statuses.
- RLS matrix for visitor, Member A, Member B, Course Leader, Administrator, and suspended user.
- Member A cannot read/update Member B.
- Members cannot update account status or any roles, including by direct REST/RPC calls.
- Course Leader receives no global member/admin access from role alone.
- Administrator status/role operations succeed only when active and authorized.
- Last-active-administrator role removal/suspension is rejected under concurrency.
- Suspended user is denied even with an otherwise valid authenticated JWT.
- Security-definer helpers have locked search path, minimal grants, and no direct unintended access.
- Audit event is atomic with every successful privileged identity transition and absent for failed operations.
- Generated database types match committed schema.

### 11.3 Playwright end-to-end tests

Use synthetic accounts and local/staging mail capture:

1. Register → see generic verification notice → follow captured confirmation link → reach profile.
2. Invalid/expired/replayed verification link → safe recovery/resend path.
3. Login success, invalid credentials, unverified account, and non-enumerating error behavior.
4. Logout → protected route redirects → browser back does not reveal protected server content.
5. Forgot-password request returns same response for registered/unregistered email.
6. Recovery link → new password validation → successful login with new password; old password fails.
7. Session refresh across page navigation and expiry boundary.
8. Unauthenticated access to protected member/admin routes is denied with safe return path.
9. Member cannot access administrator route or invoke administrator action directly.
10. Course Leader cannot access unassigned/future administrator resources merely from global role.
11. Suspended active session loses access immediately; suspended login is denied safely; reactivated user can log in.
12. Own profile update succeeds; cross-user update/read attempts fail.
13. Malicious `next`/callback values cannot redirect off-site.
14. Mobile and desktop viewport coverage for all identity forms.
15. Keyboard-only and automated accessibility assertions for critical flows.

### 11.4 Security and abuse tests

- Direct calls that bypass UI for every Server Action, Route Handler, RPC, and table.
- CSRF/origin mismatch, GET mutation, duplicate submission, replay, and concurrent role/status requests.
- Stored/reflected XSS payloads in display/profile fields.
- SQL/filter/path injection strings in every accepted field.
- Rate-limit behavior for registration, login, resend, and recovery without locking out legitimate navigation.
- Header/cookie/cache inspection to prove protected responses are not publicly cacheable.
- Logs inspected to prove absence of password, token, reset URL, cookie, email content, and raw personal data.

### 11.5 CI quality gates

- Formatting, zero-warning lint, strict type check.
- Vitest unit/component suite.
- Clean Supabase start, migration replay, schema lint, RLS/trigger integration suite, generated-type drift check.
- Production Next.js build using safe placeholder non-production configuration.
- Playwright authentication/authorization smoke suite on Chromium for every pull request; broader browser/mobile matrix on protected branch or scheduled workflow.
- Accessibility checks, dependency audit, and secret scanning.

No flaky test is retried into acceptance. Quarantine requires an owner, reason, and expiry.

## 12. Risks

| Risk                                                                    | Impact   |      Likelihood | Mitigation / owner                                                                                                   |
| ----------------------------------------------------------------------- | -------- | --------------: | -------------------------------------------------------------------------------------------------------------------- |
| New-user trigger failure blocks registration                            | High     |          Medium | Keep trigger minimal; exhaustive local tests; reconciliation runbook — Database/Supabase                             |
| RLS policy omission exposes identity data                               | Critical |          Medium | Deny-by-default migrations; negative matrix; independent review — Supabase/Security                                  |
| Suspended user retains usable JWT                                       | High     |  High by design | Enforce active status in every secure server and RLS path; session clearing is secondary — Identity/Security         |
| Role escalation through metadata/action input                           | Critical |          Medium | Ignore all client role/status values except validated admin operations; fixed trigger assignment — Identity/Security |
| Final administrator is removed/suspended                                | High     |             Low | Transactional invariant and concurrency tests — Database/Identity                                                    |
| Auth callback creates open redirect                                     | High     |          Medium | Exact allowlists and relative-path normalization — Platform/Security                                                 |
| Authentication response reveals account existence                       | High     |          Medium | Generic messages and comparable flows; security review — Identity/Product                                            |
| Email delivery or templates fail                                        | Medium   |          Medium | Approved SMTP, SPF/DKIM/DMARC, local/staging tests, delivery monitoring — Operations                                 |
| Preview points to production Auth/database                              | Critical |      Low/Medium | Environment isolation, deployment checks, protected configuration — Operations/Security                              |
| Session refresh response is cached publicly                             | Critical |             Low | Current SSR pattern, propagated headers, no-store private routes, cache tests — Platform/Security                    |
| Password reset token leaks into logs/analytics                          | High     |          Medium | Redaction, no URL query logging, no third-party analytics on auth callbacks — Security/Operations                    |
| Rate limiting harms legitimate users or fails against distributed abuse | Medium   |          Medium | Layer Supabase/app controls; accessible recovery; observe/tune — Security/Product                                    |
| MFA is deferred to Version 2                                            | Medium   | Accepted for V1 | Preserve clean authorization/session boundaries; do not add MFA functionality in Feature 1 — Architecture/Security   |
| Personal-data retention/deletion remains undecided                      | High     |          Medium | Product Owner and Privacy Approver decide before production collection; document runbook — Privacy/Product           |
| Auth API/library changes during implementation                          | Medium   |          Medium | Pin reviewed versions, follow current official SSR guidance, test upgrades — Platform/Operations                     |
| Course-leader role mistaken for course access                           | High     |          Medium | Document additive global eligibility; future policies require `course_leaders` assignment — Architecture/Data        |

### Release blockers

- Any unresolved critical/high security finding.
- Missing negative RLS tests.
- Unresolved retention/deletion, SMTP, or redirect decisions.
- Failure to prove suspended-session denial.
- Failure to protect the final active administrator.
- Preview/production environment isolation not verified.
- Migration replay, generated-type check, authentication E2E, or accessibility gate failure.

## 13. Acceptance criteria

### Registration and verification

- [ ] A visitor can register using only first name, last name, email address, password, and confirm password.
- [ ] Initial display name is generated as normalized first name plus last name and can later be changed from Profile.
- [ ] Phone number is not requested or accepted during registration and is editable only from Profile.
- [ ] Server validation rejects malformed, missing, oversized, or prohibited input without exposing internals.
- [ ] Registration responses do not confirm whether an email is already registered.
- [ ] A successful signup creates exactly one `profiles` row and one `member` role assignment in the controlled transaction.
- [ ] No registration input or user metadata can grant `course_leader`, `administrator`, or change account status.
- [ ] Unverified users cannot access active-member routes/data.
- [ ] A valid confirmation link verifies the email and leads to the approved internal destination.
- [ ] Invalid, expired, or replayed confirmation links show an accessible safe recovery path.
- [ ] Verification can be resent subject to generic response and abuse controls.

### Login, logout, and sessions

- [ ] A verified active Member can log in with correct credentials.
- [ ] Invalid, unverified, unknown, and suspended login outcomes do not enable account enumeration.
- [ ] Supabase SSR cookies are refreshed using the current supported Proxy pattern.
- [ ] Authenticated/private pages are dynamic and not shared-cacheable.
- [ ] Secure server authorization validates current identity and authoritative database status/roles.
- [ ] Proxy/layout/UI checks are never the sole protection for a page, action, handler, RPC, or row.
- [ ] Logout is a state-changing action, clears the session, and prevents protected content from reappearing through navigation.
- [ ] Session expiry and refresh failures return users to a safe login/session-expired state without data disclosure.

### Password recovery

- [ ] A visitor can request password recovery and always receives a generic response.
- [ ] Recovery links use exact allowlisted application URLs and tokens are never logged.
- [ ] Only a valid recovery session can update a password.
- [ ] New password/confirmation and approved password policy are enforced server-side.
- [ ] Expired, invalid, and replayed recovery attempts fail safely and offer a restart path.
- [ ] Post-reset session behavior is documented, approved, and tested.

### Profiles

- [ ] An active user can view and update only their own approved profile fields.
- [ ] Members cannot directly change UUID, email, account status, roles, or audit fields.
- [ ] Cross-user profile reads/updates fail at server and RLS boundaries.
- [ ] Phone and other private fields are not exposed to visitors, unrelated members, or course leaders.

### Roles and authorization

- [ ] `visitor` is treated only as an unauthenticated state.
- [ ] All authenticated application users hold `member`; privileged roles are additive.
- [ ] Only an active Administrator can assign/remove `course_leader` or `administrator`.
- [ ] Base Member role removal and unknown role assignment are rejected.
- [ ] The last active Administrator cannot lose the role or be suspended, including under concurrent requests.
- [ ] Every privileged role/status change is atomic and writes a minimal redacted audit event.
- [ ] Course Leader role alone grants no global member, administrator, or future course access.
- [ ] Sensitive authorization reads database-authoritative status/roles rather than trusting client state or JWT role metadata.

### Suspension

- [ ] An active Administrator can suspend/reactivate an eligible account through the controlled audited operation.
- [ ] A suspended account is denied by protected server authorization and RLS immediately, even with a previously valid JWT.
- [ ] Suspended users cannot view/update their profile or invoke protected actions directly.
- [ ] The application clears the suspended user's local session where possible and displays a non-sensitive accessible notice.
- [ ] Reactivation permits a fresh successful login without restoring unauthorized stale state.

### Security, accessibility, and operations

- [ ] RLS is enabled on every identity application table before exposure, with explicit grants and deny-by-default policies.
- [ ] The complete role/suspension RLS matrix passes positive and negative integration tests.
- [ ] Security-definer helpers use an unexposed schema, locked search path, minimal grants, and independent review.
- [ ] No password, token, cookie, reset/verification link, secret, or unnecessary personal data appears in logs, tests, documentation, or client responses.
- [ ] Registration, login, resend, and recovery have approved rate limiting/bot protection and accessible alternatives.
- [ ] Authentication forms and status flows pass agreed WCAG 2.2 AA automated and manual checks.
- [ ] Local/development, Preview/staging, and Production Auth projects, URLs, credentials, and data are isolated.
- [ ] Production SMTP, email templates, redirect allowlists, privacy/retention decision, monitoring, and recovery runbooks are approved before launch; MFA remains explicitly deferred to Version 2.
- [ ] Migration replay, schema lint, generated types, Vitest, RLS integration tests, Playwright flows, accessibility checks, production build, dependency audit, and secret scan all pass.
- [ ] Human Technical and Security & Privacy Approvers approve the exact implementation and no critical/high finding remains.

## 14. Proposed implementation sequence and ownership

No implementation begins until this plan is approved.

| Work package                                       | Accountable AI role                            | Required independent review                                       |
| -------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------- |
| Confirm product/auth/email/privacy decisions       | Product Analyst / Delivery Director            | Product Owner, Privacy Approver                                   |
| Schema, constraints, grants, trigger, migrations   | Database Engineer                              | Supabase/RLS, Security, Human Technical Approver                  |
| RLS helpers/policies and privileged operations     | Supabase/RLS Engineer                          | Database, Security, Quality, Human Technical + Security Approvers |
| Supabase provider/email/redirect environment setup | Identity Engineer + Operations                 | Security, Product, Human Technical Approver                       |
| SSR session refresh and authorization DAL          | Identity Engineer + Next.js Platform Engineer  | Architecture, Security, Quality                                   |
| Auth/profile pages, actions, components            | Identity/Application Engineer                  | Product/UX, Accessibility, Security, Quality                      |
| Unit and database/RLS test suites                  | Unit/Integration Test Engineer                 | Identity, Database, Security                                      |
| Playwright and accessibility journeys              | Playwright Engineer + Accessibility Specialist | Product, Security, Quality                                        |
| Runbooks, ADR, release evidence                    | Documentation Lead + Release Engineer          | All affected owners and human approvers                           |

### Approval checkpoint

The plan was approved with the amendments recorded above. Implementation may proceed through the required phased verification and Level C review gates. Production release remains separately human-approved.

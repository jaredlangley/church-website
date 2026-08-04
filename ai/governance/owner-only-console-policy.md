# Owner-Only AI Company Console Policy

## Purpose

The AI Company Console is a private software-development control surface. It is separate from the normal church website administration area.

Only the designated Human Owner may access the AI Company Console.

## Access roles

### Owner

May:

- Access the AI Company Console.
- Submit development requests.
- View agent activity and reports.
- Approve agent execution stages.
- Review proposed code changes.
- Approve merges and releases where other required safeguards are satisfied.
- Manage which humans can update ordinary website content.

### Website Administrator

May:

- Manage approved website content.
- Manage sermons, events, ministries, service times, courses, and public information according to assigned permissions.

Must not:

- Access the AI Company Console.
- Submit AI development tasks.
- View agent logs or internal code-review records.
- Approve code changes or deployments.
- Change system architecture or database schema.

### Content Editor

May create or edit assigned content, subject to publication workflow.

Must not access the AI Company Console.

### Course Leader

May manage assigned courses only.

Must not access the AI Company Console.

### Member

Has normal member access only.

## Mandatory technical controls

The future AI Company Console MUST use all of the following:

- A dedicated `owner` authorization capability.
- Server-side authorization on every console page, action, and API route.
- Database-authoritative role checks.
- Row Level Security where console records are stored.
- No access based only on a hidden URL.
- No public navigation link.
- Audit logging for task submission, approval, cancellation, merge, and release actions.
- Secure session validation.
- Reauthentication for consequential actions.
- MFA for the Owner before production use.
- Rate limits and CSRF protections for state-changing actions.
- No AI/API secrets exposed to the browser.
- No production execution without explicit Owner approval.

## Separation rule

The AI Company Console and Website Management Dashboard MUST be separate modules, routes, permissions, and navigation experiences.

Suggested routes:

- `/company` — Owner-only AI Company Console.
- `/admin` — Website administration for authorized staff.
- `/account` — Normal authenticated member area.

Being an Administrator MUST NOT automatically grant access to `/company`.

The Owner capability must be checked independently.

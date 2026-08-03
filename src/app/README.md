# Application routes

Route groups reserve the approved public, authentication, member, and administration boundaries. Product routes are intentionally absent from the foundation scaffold.

- `(public)` — public website routes.
- `(auth)` — registration and authentication routes.
- `(member)` — authenticated profile and learning routes.
- `(admin)` — role-gated course-leader and administrator routes.
- `api` — deliberate HTTP boundaries such as contact submission and protected resource downloads.

Route composition belongs here; reusable domain behavior belongs in `src/modules`.

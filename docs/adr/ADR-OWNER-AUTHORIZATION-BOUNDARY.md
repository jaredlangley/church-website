# ADR: Owner Authorization Boundary

**Status:** Draft — blocked by Authentication and RLS

Only the authenticated Owner may access or act on real orchestration requests, changes, approvals, usage and audit evidence. UI visibility, route secrecy and middleware are not authorization boundaries. Every read and mutation requires server-side identity and authorization; persistent records require deny-by-default RLS.

Approval records bind to the exact task, revision, plan ID and plan version. Gate 1 approves a plan, Gate 2 approves sensitive execution, Gate 3 approves merge and Gate 4 separately approves production release. Silence and earlier approvals never satisfy a later gate.

Unresolved: Owner identity source, break-glass procedure, recent-authentication requirement, delegation, session lifetime and audit retention. No Owner-secure claim can be made until Authentication and RLS are verified.

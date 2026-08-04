# Stage B Readiness Checklist

**Status:** Not ready. This checklist does not authorize integration or deployment.

## Blocked prerequisites

- [ ] Docker available and trusted locally.
- [ ] Supabase stack starts and migrations replay cleanly.
- [ ] Authentication flows verified without modifying paused work prematurely.
- [ ] Owner identity and server authorization approved.
- [ ] Deny-by-default RLS and negative cross-role tests pass.
- [ ] Secret store, rotation and environment separation approved.
- [ ] Agent provider, model allowlist and data-handling terms approved.
- [ ] GitHub App permissions and protected-branch rules approved.
- [ ] Workspace/command sandbox containment verified.
- [ ] Durable repository, queue, leases and idempotency verified.
- [ ] Cancellation, timeout and recovery exercises pass.
- [ ] Usage metering, hard budgets and kill switch verified.
- [ ] Append-only redacted audit evidence verified.
- [ ] Three-attempt repair cap and invariant checks verified.
- [ ] Gate 1–4 authorization and merge/publish separation verified.
- [ ] Accessibility and browser journeys pass.
- [ ] Human security, technical and release approvals recorded.

## Readiness sequence after Docker works

1. Start local Supabase only with explicit approval.
2. Replay migrations and verify generated types.
3. Verify Authentication and Owner-only authorization.
4. Implement and negatively test RLS for orchestration records.
5. Add one provider adapter behind the existing interfaces in a feature branch.
6. Prove budgets, audit, cancellation and sandbox denial before any real run.

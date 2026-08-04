# AI Company Threat Model

**Status:** Draft — review required before Stage B activation

## Assets

Owner approvals, source code, credentials, member data, Git history, provider usage, budgets, audit evidence, previews and production environments.

## Trust boundaries

Browser to server; server to Supabase; orchestration runtime to agent provider; runtime to workspace/command sandbox; runtime to GitHub; preview provider; logs and audit storage.

## Principal threats and required mitigations

- **Authorization bypass:** server authorization plus deny-by-default RLS; exact task/revision/plan approval binding.
- **Prompt or tool injection:** treat all content and provider output as untrusted; tool allowlists and workspace containment.
- **Secret leakage:** server-only secret store, redaction before prompts/logs, no secrets in browser or Git diffs.
- **Cross-task corruption:** isolated worktrees, execution leases, SHA checks and idempotent writes.
- **Unsafe commands or path traversal:** allowlisted commands, resolved-path containment, bounded output/time and no broad destructive targets.
- **Approval confusion:** four explicit gates; merge never implies publish; silence never approves.
- **Runaway cost:** per-task hard budgets, model allowlists, usage reconciliation, alerts and kill switch.
- **Infinite repair loops:** maximum three attempts per failure signature; no weakening tests or safeguards.
- **Audit tampering:** append-only, access-controlled events with actor, target, revision, decision and outcome.
- **Preview abuse:** allowlisted preview origins, sandboxing, expiry and exclusion of `/company` routes.
- **Cancellation race:** durable cancellation state checked before scheduling, tools, writes, merge and release.

## Explicitly unverified

Authentication, Owner authorization, RLS, provider security, GitHub permissions, sandbox escape resistance, incident response, retention and recovery. These are release blockers, not accepted risks.

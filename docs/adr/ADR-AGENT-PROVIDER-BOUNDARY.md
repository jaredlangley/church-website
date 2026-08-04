# ADR: Agent Provider Boundary

**Status:** Draft — provider selection unresolved

`AgentProvider` is an internal port expressed only in project domain values. OpenAI, Codex or another provider may later implement it, but provider run objects, credentials and errors must not leak into console or domain contracts.

Required future controls include server-only authentication, model allowlists, per-task budgets, redaction, bounded tools, cancellation, timeouts, usage reconciliation and append-only audit evidence. Provider output is untrusted input and requires validation.

Unresolved decisions: provider and model selection, regional/privacy requirements, retention, rate limits, streaming protocol, fallback policy and cost ownership. No provider adapter is currently authorized or implemented.

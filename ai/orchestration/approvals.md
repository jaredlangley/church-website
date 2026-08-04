# Owner Approval Gates

## Gate 1 — Plan approval

Required before implementation for non-trivial work.

## Gate 2 — Sensitive-change approval

Required before implementing or merging:

- Authentication
- Authorization
- RLS
- Database migrations
- Secrets
- Infrastructure
- Destructive actions
- Production configuration

## Gate 3 — Merge approval

The Owner reviews the final report, test evidence, and diff summary.

## Gate 4 — Production release approval

Always explicit. Never inferred from a prior approval.

## Approval outcomes

- Approve
- Approve with conditions
- Request changes
- Reject
- Cancel

Silence is not approval.

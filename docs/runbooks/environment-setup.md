# Environment setup runbook

**Status:** Foundation configuration; human ownership and live identifiers remain to be assigned.

## Environment separation

Maintain separate Supabase projects and Vercel environment scopes for:

| Application environment  | Supabase data                                  | Purpose                                   |
| ------------------------ | ---------------------------------------------- | ----------------------------------------- |
| Local development        | Local Supabase or approved development project | Developer and automated integration work  |
| Vercel Preview / staging | Dedicated non-production Supabase project      | Pull-request and stakeholder verification |
| Vercel Production        | Dedicated production Supabase project          | Live church service only                  |

Preview deployments must never use production Supabase credentials or data by default.

## Required Vercel variables

Configure these separately in Preview and Production:

- `NEXT_PUBLIC_SUPABASE_URL` — public URL for that environment's Supabase project.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — public publishable key for that environment.

Do not configure a service-role key until an approved server-only use case exists. If one is later required, it must not use a `NEXT_PUBLIC_` prefix and requires Security and Human Technical review.

## GitHub setup

Before accepting contributions:

1. Replace the comment-only `.github/CODEOWNERS` file with verified GitHub users or teams mapped to `AI_COMPANY.md` ownership.
2. Protect `main` and require pull requests, required reviews, resolved conversations, and passing CI/security checks.
3. Restrict workflow permissions and production environment access to least privilege.
4. Enable GitHub secret scanning, dependency review/Dependabot, and protected production environments where available.

## Vercel setup

1. Import the GitHub repository as a Next.js project.
2. Keep automatic Preview deployments enabled for pull requests.
3. Protect Production and require the Human Release Approver's go/no-go decision.
4. Configure environment variables only in their matching scopes.
5. Record the project ID, owners, domain, alert destinations, and rollback procedure in an approved private operations record; do not commit secrets here.

## Verification

Before first release, confirm that a Preview deployment uses only synthetic data, production variables are unavailable to Preview, security headers are present, and the release/rollback runbook has been rehearsed.

<<<<<<< HEAD
# Church Website and Member Platform

This repository contains the standalone church website and authenticated member learning platform described in `PROJECT_PLAN.md`.

The repository currently contains the Phase 1 engineering foundation only. Product features, authentication flows, domain tables, RLS policies, Storage policies, and public/member/admin pages have not been implemented.

## Governing documents

Every contributor and AI coding agent must read these before changing the repository:

1. `PROJECT_PLAN.md` — approved product scope and architecture.
2. `PROJECT_RULES.md` — mandatory engineering and security rules.
3. `AI_COMPANY.md` — ownership, workflow, review, approval, and escalation.

## Requirements

- Node.js 24.x
- npm 11.x
- Docker-compatible runtime for local Supabase
- Supabase CLI, installed as a project development dependency

## Local setup

1. Run `npm ci`.
2. Copy `.env.example` to `.env.local` and replace placeholders with credentials for an approved non-production Supabase project.
3. Run `npm run dev`.

Never use production credentials or personal data locally. Environment files other than `.env.example` are ignored by Git.

## Commands

| Command                 | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `npm run dev`           | Start the Next.js development server         |
| `npm run build`         | Create a production build                    |
| `npm run lint`          | Run ESLint with zero warnings allowed        |
| `npm run format:check`  | Verify Prettier formatting                   |
| `npm run typecheck`     | Run strict TypeScript checking               |
| `npm run test`          | Run Vitest                                   |
| `npm run test:coverage` | Run Vitest with coverage                     |
| `npm run test:e2e`      | Run Playwright tests                         |
| `npm run db:start`      | Start local Supabase                         |
| `npm run db:stop`       | Stop local Supabase                          |
| `npm run db:reset`      | Replay migrations and seed locally           |
| `npm run db:lint`       | Lint the local PostgreSQL schema             |
| `npm run db:types`      | Regenerate TypeScript database types locally |
| `npm run verify`        | Run the primary local quality checks         |

## Architecture

The project is a modular monolith. Route composition belongs in `src/app`; domain behavior belongs in `src/modules`; shared domain-neutral UI belongs in `src/components`; shared infrastructure belongs in `src/lib`; database changes belong in `supabase/migrations`; browser journeys belong in `tests/e2e`.

Server Components are the default. Authorization must ultimately be enforced by trusted server logic and PostgreSQL Row Level Security. Middleware or UI visibility is never an authorization boundary.

## Supabase

The scaffold includes browser and server client factories and an empty generated-type boundary. Authentication proxy/session refresh, domain schema, RLS, Storage buckets/policies, and service-role access are intentionally deferred to their approved implementation phases.

Schema changes must be reviewed migrations. After a migration, run the local reset/lint commands, regenerate database types, and commit the resulting migration and generated types together.

## Testing and delivery

Vitest provides unit/integration infrastructure. Playwright is configured for desktop and mobile browser projects. CI currently permits empty suites because no features exist; feature work must add proportionate tests and may tighten that setting once the first tests land.

Playwright starts the development server automatically. When a server is already running, set `PLAYWRIGHT_EXTERNAL_SERVER=true` and optionally set `PLAYWRIGHT_BASE_URL` before running the test command.

Pull requests must follow `.github/pull_request_template.md`. Sensitive files require independent and human review as described by `AI_COMPANY.md`. Production deployment is always human-approved.
=======
# church-website
>>>>>>> 9508812f1bb986746edc22d0b783537187fd0a4a

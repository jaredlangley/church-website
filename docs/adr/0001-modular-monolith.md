# ADR 0001: Use a modular monolith

- **Status:** Accepted by the governing project plan
- **Date:** 3 August 2026
- **Human approver:** To be recorded before implementation begins

## Context

Version 1 combines a public website, member learning, and administration with one transactional data store.

## Decision

Use one Next.js App Router application organized into domain modules, backed by Supabase PostgreSQL, Auth, and Storage, and deployed to Vercel.

## Alternatives considered

- Multiple frontends or microservices.
- A separate general-purpose CMS.

## Consequences

Delivery and operations remain simple. Domain boundaries and deliberate module APIs are required so future extraction remains possible. New services require a separate approved ADR.

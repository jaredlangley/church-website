# ADR: Stage B Orchestration Runtime

**Status:** Draft — prerequisites blocked; human approval required  
**Date:** 4 August 2026

## Context

Stage A is a browser-only simulation. Stage B will eventually coordinate durable requests, plans, employee runs, approvals, tests, repairs and changes. Docker, local Supabase, verified Authentication, Owner authorization and RLS are unavailable.

## Proposed direction

Use a provider-neutral orchestration domain with an explicit lifecycle state machine. Domain contracts must not import React or provider SDK types. Durable writes, leases and audit events will enter through narrow interfaces. Silence never approves a gate. Repairs stop after three attempts. Merge and production release remain separate.

## Not decided

- Durable queue/runtime product and deployment topology.
- Transaction and concurrency strategy after PostgreSQL is available.
- Streaming transport and retention limits.
- Recovery objectives, timeout defaults and operational ownership.

## Blockers

No runtime may be activated until Owner authorization, Supabase RLS, secrets, audit storage, cancellation, budgets and sandbox controls are independently verified.

## Current consequence

Only pure domain code and deterministic in-memory fakes are approved. No real run can begin.

# ⛪ Church Website & AI Company

> **An enterprise-grade Church Management Platform built with Next.js, Supabase, and an AI-powered Software Company Console.**

---

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Local-success?logo=supabase)
![Authentication](https://img.shields.io/badge/Authentication-Completed-brightgreen)
![AI Company](https://img.shields.io/badge/AI%20Company-Stage%20A-orange)
![Stage B](https://img.shields.io/badge/Stage%20B-Foundation%20Ready-blue)

---

# Overview

This repository contains the complete development platform for a modern church website together with an AI-powered software company that will eventually design, build, review and maintain the application.

The project consists of four major systems:

- 🌐 Public Church Website
- 🔐 Secure Authentication Platform
- 🏢 AI Company Console
- 🤖 Stage B AI Orchestration Foundation

The AI Company currently operates as a **simulation prototype** and **does not execute real AI agents**.

---

# Current Project Status

| Feature | Status |
|---------|--------|
| Public Website | ✅ Complete |
| Authentication | ✅ Complete |
| Local Supabase | ✅ Verified |
| Database Security | ✅ Verified |
| Stage A AI Company | ✅ Complete |
| View Changes Review Centre | ✅ Complete |
| Stage B Foundation | ✅ Complete |

## Currently In Progress

- ⏳ Owner Authentication
- ⏳ Persistent Company Memory
- ⏳ Real AI Orchestration
- ⏳ GitHub Execution
- ⏳ Production Deployment

---

# Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- App Router

## Backend

- Supabase
- PostgreSQL
- Row Level Security (RLS)

## Development

- ESLint
- Vitest
- Playwright
- Docker Desktop
- Supabase CLI

---

# Repository Structure

```text
src/
    app/
    components/
    modules/
    lib/

ai/
    AI_COMPANY.md
    executives/
    departments/

supabase/
    migrations/
    tests/

docs/
    adr/
    runbooks/
    security/
```

---

# AI Company

The AI Company is the heart of this repository.

It simulates a complete software company including:

- CEO
- Delivery Director
- Chief Architect
- Product Team
- Platform Team
- Security
- QA
- DevOps

The Owner interacts with the company through:

```
/company
```

Current capabilities:

- Dashboard
- Employee Pages
- Activity Feed
- Conversations
- View Changes
- Review Centre
- Company Statistics
- Simulated Workflow

Everything is currently simulated.

No real AI agents execute work.

---

# AI Company Roadmap

## Stage A

✅ Company Dashboard

✅ Employee Pages

✅ Simulated Workflow

✅ View Changes

✅ Review Centre

---

## Stage B

⬜ Owner Authentication

⬜ Persistent Storage

⬜ Real AI Orchestration

⬜ GitHub Integration

⬜ Real View Changes

⬜ Company Memory

⬜ Audit History

⬜ Cost Tracking

---

# Authentication

Feature 1 Authentication is fully implemented.

Included:

- Registration
- Login
- Logout
- Email Verification
- Password Reset
- Session Refresh
- Protected Routes
- Profile Management
- Account Suspension
- Role Authorization

Roles:

- Member
- Course Leader
- Administrator

Owner MFA remains a production requirement before the AI Company may execute privileged operations.

---

# Local Development

Install dependencies

```bash
npm install
```

Start development

```bash
npm run dev
```

The application is available at:

```
http://localhost:3000
```

AI Company Console

```
http://localhost:3000/company
```

---

# Local Supabase

Start Supabase

```bash
npm run db:start
```

Reset database

```bash
npm run db:reset
```

Schema lint

```bash
npm run db:lint
```

Generate database types

```bash
npm run db:types
```

Database security tests

```bash
npm run db:test
```

Supabase Studio

```
http://127.0.0.1:54323
```

---

# Testing

Run Vitest

```bash
npm test
```

Run ESLint

```bash
npm run lint
```

Production Build

```bash
npm run build
```

The project also includes:

- Database Tests
- Authentication Tests
- Playwright Tests

---

# Security

Security principles include:

- Server-side authorization
- Row Level Security
- Role-based authorization
- Audit logging
- Protected Administrator operations
- Last Administrator protection
- Safe redirects
- Session validation

---

# AI Company Principles

The AI Company follows these rules:

- No silent approvals
- No direct production publishing
- Merge and Publish are separate
- Maximum three repair attempts
- Human approval gates
- Append-only audit evidence
- Provider-neutral architecture

---

# Development Workflow

```text
Owner

↓

CEO

↓

Delivery Director

↓

Architecture Review

↓

Engineering

↓

Security

↓

QA

↓

View Changes

↓

Owner Approval

↓

Merge

↓

Publish
```

---

# Current Limitations

The following features are intentionally **not implemented** yet:

- OpenAI integration
- GitHub execution
- Persistent orchestration
- Owner MFA
- Production deployment
- Real AI agents

The AI Company remains a local simulation until Stage B is completed.

---

# Important Documents

Every contributor (human or AI) must read:

```
PROJECT_PLAN.md
PROJECT_RULES.md
AI_COMPANY.md
```

before making changes.

---

# Deployment

Production deployment has **not yet been approved**.

Before deployment:

- Owner MFA
- Authentication verification
- Stage B completion
- Security review
- Production secrets
- Domain configuration

must all be completed.

---

# Future Vision

The long-term vision is to create a complete AI-powered software company capable of:

- Planning projects
- Building features
- Running tests
- Reviewing changes
- Creating pull requests
- Maintaining architecture
- Learning from previous projects

The Church Website is the company's first project.

Future projects will reuse the same AI Company.

---

# License

This project is currently private.

A production license will be added before public release.

---

© 2026 Church Website & AI Company Project
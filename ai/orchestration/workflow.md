# AI Company Orchestration Workflow

## Goal

Turn one human development request into a visible, auditable sequence of specialist work.

## Standard flow

1. Owner submits a request.
2. CEO classifies the request and checks scope.
3. AI Delivery Director creates the task plan.
4. Required specialists are activated.
5. Specialists produce bounded outputs.
6. Independent reviewers inspect the work.
7. QA runs required checks.
8. CEO prepares the executive report.
9. Owner approves, rejects, or requests changes.
10. Only approved automation may create a pull request or perform later release steps.

## Required visible statuses

- Queued
- Planning
- Awaiting owner approval
- In progress
- Blocked
- Under review
- Testing
- Ready for owner review
- Approved
- Rejected
- Cancelled
- Completed

## Safety

- No agent may silently broaden scope.
- No agent may deploy to production.
- No agent may bypass failed tests.
- No agent may delete tests to obtain a pass.
- Automatic repair attempts are limited to three per failure before escalation.
- Authentication, database, RLS, secrets, deployments, and destructive changes always require explicit review.

# Security policy

## Reporting

Do not open a public issue for suspected vulnerabilities, exposed credentials, or personal-data incidents. Notify the designated Human Security & Privacy Approver through the church's approved private reporting channel. That channel must be recorded here before launch.

## Required response

Preserve evidence, avoid further disclosure, and follow the incident-response runbook. AI agents may perform safe read-only investigation but may not change production, rotate live credentials, delete evidence, or accept risk without explicit human authorization.

## Baseline

All changes must comply with `PROJECT_PLAN.md`, `PROJECT_RULES.md`, and `AI_COMPANY.md`. Critical and high findings block release until remediated or formally accepted by the authorized human.

The scaffold supplies baseline security headers. Before feature launch, the Security Department must review and tighten the Content Security Policy using a nonce or hash strategy compatible with the final application and approved external services.

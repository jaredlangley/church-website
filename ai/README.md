# AI Company Role Pack

This folder contains the AI organizational charter and individual role manuals for the Church Website and Member Platform.

## Installation

1. Extract this ZIP.
2. Copy the entire `ai` folder into the root of the project repository.
3. Keep `PROJECT_PLAN.md` and `PROJECT_RULES.md` in the repository root.
4. Before assigning a task, tell Codex which role it is acting as and point it to that role file.

## Example task prompt

```text
Act as the AI Delivery Director defined in:
- ai/executives/delivery-director.md

Read:
- PROJECT_PLAN.md
- PROJECT_RULES.md
- ai/AI_COMPANY.md

Feature request:
[PASTE THE REQUEST HERE]

Do not implement code yet.

Create a task brief, identify the required roles, dependencies, approval level,
acceptance criteria, tests, risks, file ownership, and implementation sequence.
Stop for human review before implementation.
```

## Important

These files define responsibilities and workflow. They do not automatically create independent running agents. Codex must be instructed to use the appropriate role file for each task, or later connected to an orchestration system that assigns the roles automatically.


## Entry Point

Start every major request by instructing Codex to act as `ai/CEO.md`. The CEO will delegate work through the AI Delivery Director rather than performing specialist work directly.

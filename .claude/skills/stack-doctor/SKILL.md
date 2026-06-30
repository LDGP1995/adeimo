---
name: stack-doctor
description: "Lint the agent-stack setup: CLAUDE.md token budget, SKILL.md description/body limits, hook conflicts, frontmatter validity, and adapter availability. Use when something feels off, before committing config changes, or to confirm a healthy setup. Wraps `agent-stack doctor`."
---

# stack-doctor

Lint the optimization layer and report problems.

## Checks
- CLAUDE.md ≤ 800 tokens.
- Each SKILL.md description ≤ 1024 chars; body ≤ 500 lines.
- Zero hook conflicts in settings.json.
- Every adapter binary callable (or clearly flagged config-only).

## What to do
Run `npx @drmahdikazempour/agent-stack doctor`. Surface failures with the exact file and limit. Offer `agent-stack optimize` for auto-fixable issues.
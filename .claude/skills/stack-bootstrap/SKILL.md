---
name: stack-bootstrap
description: Set up or re-sync the agent-stack optimization layer (CLAUDE.md, skills, hooks, graph, compression) for this repo. Use when onboarding a repo, after cloning, or when the agent context feels unoptimized. Runs `agent-stack init` under the hood and reports what changed.
---

# stack-bootstrap

Bootstrap or re-sync this repo's optimization layer.

## When to use
- First time working in a repo that has agent-stack configured.
- After pulling changes that touched `.claude/` or `integrations/`.

## What to do
1. Run `npx @drmahdikazempour/agent-stack doctor` to see current state.
2. If unconfigured or drifted, run `npx @drmahdikazempour/agent-stack init` (it backs up, merges, and verifies).
3. Report the chosen profile, wired hooks, and baseline token count.

Skills decide *when*; the CLI decides *how*. Always shell out to the CLI for file writes.
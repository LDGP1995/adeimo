---
name: stack-graph-profile
description: Inspect or switch the code-graph backend and profile for this repo (code/review/multimodal/spec). Use when the repo's focus changes (e.g. heavy PR review, adding media) or graph queries feel wrong. Wraps `agent-stack graph use` and `agent-stack profile use`.
---

# stack-graph-profile

Manage the graph backend and profile.

## When to use
- Repo focus shifted (more PR review, added PDFs/video, spec-driven work).
- Graph queries are returning poor context.

## What to do
- Show current profile: read `.agent-stack/installed.json`.
- Switch profile: `npx @drmahdikazempour/agent-stack profile use <code|review|multimodal|spec>`.
- Switch only the graph: `npx @drmahdikazempour/agent-stack graph use <name>`.
Both regenerate affected files and re-verify.
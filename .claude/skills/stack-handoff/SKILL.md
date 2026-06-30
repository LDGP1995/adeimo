---
name: stack-handoff
description: "Write or resume a continuity handoff so work survives across sessions or teammates: current task, decisions, open threads, next steps. Use when ending a session, switching context, or picking up someone else's work. Wraps `agent-stack handoff write|resume`."
---

# stack-handoff

Persist and resume working state across sessions.

## Write a handoff
`npx @drmahdikazempour/agent-stack handoff write` — captures git state, the current task, decisions made, and next steps into `.agent-stack/handoff.md`.

## Resume
`npx @drmahdikazempour/agent-stack handoff resume` — prints the latest handoff so you can continue exactly where the last session stopped.

Use at the end of any session and at the start of any resumed one.
---
name: stack-measure
description: "Measure token usage and savings via ccusage: establish a baseline and compare before/after. Use after init (baseline) and again after a week to quantify the input-token reduction. Wraps `agent-stack measure`."
---

# stack-measure

Quantify token usage with the neutral `ccusage` tool.

## What to do
- Baseline: `npx @drmahdikazempour/agent-stack measure` (init already stored one in `.agent-stack/baseline.json`).
- Compare: `npx @drmahdikazempour/agent-stack measure --since 7d` — reports baseline vs recent average and the % input-token reduction.

Never report vendor self-claimed savings; always use ccusage's local JSONL.
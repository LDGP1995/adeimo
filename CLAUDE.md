# C:\Users\LuisGomezDomiNET\Documents\ADEIMO 1

> Optimized by [agent-stack](https://github.com/drmahdikazempour/agent-stack) · profile: `max`

## Stack
- Language: unknown
- Framework: none detected
- Package manager: npm

## Tool coordinator (route each job to the right tool)

The full stack is active. Reach for the right tool first; the built-ins below are the fallback when a tool isn't installed.

- **rtk** — Route heavy shell commands (git, npm, build, test, grep) through `rtk` — it proxies them and cuts 60-90% of the output tokens before they hit context.
- **code-review-graph** — Primary code map. To find where a symbol lives, what depends on it, or a review's impact radius, query the `code-review-graph` MCP server instead of reading whole files.
- **graphify** — Knowledge graph for whole-repo questions spanning code + docs + schemas. Use the `graphify` skill to build/query a queryable graph when a question crosses many files or file types.
- **caveman** — Terse-output mode. When the user wants minimum token cost, follow caveman conventions to compress your own prose.
- **claude-handoff** — Session continuity. At session end or when switching context, run `/handoff:create`; when resuming, `/handoff:resume`.
- **gbrain** — Persistent memory across sessions. Store durable decisions/context in gbrain and search it before re-deriving prior work.

### Built-in fallbacks (used only when the matching tool above is absent)
- **Code map** — `.agent-stack/graph.md` (grep before reading) backs up code-review-graph / graphify.
- **Compression** — `npx -y @drmahdikazempour/agent-stack compress` backs up rtk for piped output.
- **Measurement** — `ccusage` logs token usage per turn to `.agent-stack/usage.jsonl`.

## How to work here
- Find code via the code map / graph and do targeted reads instead of loading whole directories.
- Compress large command output before letting it into context.
- Output style: TERSE. Answer in the fewest words; no preamble, no recap, no restating the question.
- Skills: `/stack-bootstrap`, `/stack-doctor`, `/stack-graph-profile`, `/stack-handoff`, `/stack-measure`.
- See `ARCHITECTURE_MAP.md` for structure and `COMMON_MISTAKES.md` for known traps.

## Conventions
- Match existing code style; do not reformat unrelated code.
- Run the project's own test/lint commands before claiming done.

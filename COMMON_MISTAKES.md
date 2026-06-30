# Common Mistakes

_Things that have bitten contributors here. Add to this list whenever a non-obvious bug is fixed._

- Don't load entire directories — grep `.agent-stack/graph.md` first.
- Don't paste raw, uncompressed command output; pipe it through `npx -y @drmahdikazempour/agent-stack compress`.
- Don't edit `.claude/settings.json` hooks by hand — run `npx @drmahdikazempour/agent-stack` commands so the hook merger stays the sole writer.

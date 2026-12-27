# Changelog

## [1.1.0] - 2026-12-28

The skills no longer depend on Claude Code, so other agents that read Agent Skills can use them.

- Each skill's folder now holds the scripts it uses. `check-config.mjs` moved to `skills/check-mcp-config/scripts`, and `scan-server.mjs` to `skills/review-mcp-server/scripts`.
- New skill names that say what they are about: `new-mcp-server`, `review-mcp-server`, `debug-mcp-server` and `check-mcp-config`. The old Claude Code commands still work.
- Claude Code now asks before it runs a bundled script. The rule that skipped the question needed a path that only Claude Code understands.

## [1.0.0] - 2026-12-27

First release.

- Skills: `new-server`, `review-server`, `debug-server` and `check-config`.
- A tested TypeScript server template for the 2026-07-28 protocol.
- `scan-server.mjs` and `check-config.mjs`, which also run without Claude.

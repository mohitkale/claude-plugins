# MCP DevKit for AI coding agents

Build, review and debug [Model Context Protocol](https://modelcontextprotocol.io) servers for the current 2026-07-28 protocol. That revision removed the connection handshake and sessions, so many older tutorials and examples are out of date.

## Install

```
/plugin marketplace add mohitkale/claude-plugins
/plugin install mcp-devkit@mohitkale-plugins
/reload-plugins
```

**Codex, Cursor and other agents:** the skills use the open [Agent Skills](https://agentskills.io) format. Copy the folders you want from [`skills`](skills) into your project's `.agents/skills` folder. They have been tested on their own outside the plugin, but not inside Codex or Cursor yet.

You need [Node.js](https://nodejs.org) 22.18 or later.

## What you can ask

| You want to | Run in Claude Code |
| --- | --- |
| Create an MCP server | `/mcp-devkit:new-mcp-server search our product catalogue` |
| Find security problems and outdated code | `/mcp-devkit:review-mcp-server ./my-server` |
| Find out why a server won't connect | `/mcp-devkit:debug-mcp-server my-server` |
| Check a config for secrets and unpinned servers | `/mcp-devkit:check-mcp-config` |

Or ask in plain words, such as "why does my MCP server show no tools?"

## Examples

These outputs come from the test fixtures in this repository.

**Check a config.** It prints names, never the secret itself:

```
high    inline-secret: env.API_TOKEN holds a secret in plain text
        Fix: Use "${API_TOKEN}" and set it outside the file. If the file was ever committed, replace the secret.
medium  latest: @example/mcp@latest is not pinned to an exact version, so any new release runs automatically
        Fix: Add the exact version you have reviewed.
```

**Scan a server.** The agent then reads each line to confirm it:

```
high   src/index.ts:14  [stdout-log] writes to stdout, which carries the protocol on stdio. Use console.error.
medium src/index.ts:12  [sessions] relies on protocol sessions, removed in 2026-07-28.
```

**Create a server.** The template has two example tools, strict TypeScript, and tests that call the server through a real MCP client without opening a port.

## Use the checks without an agent

Both scripts run on their own with no dependencies, so they also work in CI:

```sh
node skills/check-mcp-config/scripts/check-config.mjs .mcp.json
node skills/review-mcp-server/scripts/scan-server.mjs ./my-server
```

They exit with 0 when nothing is found, 1 for findings and 2 when they couldn't check.

## Limits

- The scanner matches text patterns in TypeScript, JavaScript and Python. It can miss problems and flag safe code.
- The config check doesn't look at what a server's code does.
- The template is TypeScript only.

## Privacy and licence

The scripts run on your machine and send nothing anywhere. See [PRIVACY.md](PRIVACY.md). [MIT licensed](LICENSE). This is an independent project, not affiliated with the Model Context Protocol project.

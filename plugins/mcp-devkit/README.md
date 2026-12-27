# MCP DevKit for Claude Code

Build, review and debug [Model Context Protocol](https://modelcontextprotocol.io) servers for the current 2026-07-28 protocol. That revision removed the connection handshake and sessions, so many older tutorials and examples are out of date.

## Install

```
/plugin marketplace add mohitkale/claude-plugins
/plugin install mcp-devkit@mohitkale-plugins
/reload-plugins
```

You need [Node.js](https://nodejs.org) 22.18 or later.

## What you can ask

| You want to | Run |
| --- | --- |
| Create an MCP server | `/mcp-devkit:new-server search our product catalogue` |
| Find security problems and outdated code | `/mcp-devkit:review-server ./my-server` |
| Find out why a server won't connect | `/mcp-devkit:debug-server my-server` |
| Check a config for secrets and unpinned servers | `/mcp-devkit:check-config` |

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

**Scan a server.** Claude then reads each line to confirm it:

```
high   src/index.ts:14  [stdout-log] writes to stdout, which carries the protocol on stdio. Use console.error.
medium src/index.ts:12  [sessions] relies on protocol sessions, removed in 2026-07-28.
```

**Create a server.** The template has two example tools, strict TypeScript, and tests that call the server through a real MCP client without opening a port.

## Use the checks without Claude

Both scripts run on their own with no dependencies, so they also work in CI:

```sh
node scripts/check-config.mjs .mcp.json
node scripts/scan-server.mjs ./my-server
```

They exit with 0 when nothing is found, 1 for findings and 2 when they couldn't check.

## Limits

- The scanner matches text patterns in TypeScript, JavaScript and Python. It can miss problems and flag safe code.
- The config check doesn't look at what a server's code does.
- The template is TypeScript only.

## Privacy and licence

The scripts run on your machine and send nothing anywhere. See [PRIVACY.md](PRIVACY.md). [MIT licensed](LICENSE). This is an independent project, not affiliated with the Model Context Protocol project.

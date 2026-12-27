---
name: debug-mcp-server
description: Find out why an MCP server fails to connect, shows no tools, times out or returns errors, using the official MCP Inspector from the command line. Use when an MCP server is failing, disconnected, missing its tools or misbehaving in Claude Code or another client.
license: MIT
---

# Debug an MCP server

Test the server without the client first. That tells you which side the problem is on.

## Steps

1. **Get the exact start command or address.** In Claude Code, `claude mcp get <name>` shows it. That output can contain secrets, so don't repeat environment values or headers in your reply.

2. **Tell the user what will run.** Starting a stdio server runs its code on their machine. Listing tools is safe for a server they trust. Calling a tool may change real data, so get a yes for anything that isn't clearly read-only.

3. **List its tools with the Inspector:**

   ```bash
   # A local server
   npx @modelcontextprotocol/inspector --cli node dist/index.js --method tools/list

   # A remote server
   npx @modelcontextprotocol/inspector --cli https://example.com/mcp --transport http --method tools/list
   ```

4. **Read the exit code** with `echo $?`:

   | Code | Meaning | Look at |
   | --- | --- | --- |
   | 0 | The server works | The client's config: path, environment, scope |
   | 1 | The command is wrong, or something unexpected broke | The message on stderr |
   | 3 | Sign-in failed or is needed | Token, scopes, expiry |
   | 4 | Can't be reached | Address, port, firewall, whether it is running |
   | 5 | The server returned an error | The tool's own error message |
   | 11 | Too many requests | The `retryAfter` value |
   | 14 | The process never started | Its stderr, printed above the error |

   The [Inspector docs](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli) list the rest.

5. **Call the failing tool** the same way, with `--method tools/call --tool-name <name> --tool-arg key=value`.

## Common causes

- **Works in a terminal but not in the client:** the client starts it with a different folder and fewer environment variables. Use absolute paths and set `env` in the config.
- **Connects, then drops:** something writes to stdout. Search the source for `console.log`, `process.stdout.write` and Python's `print(` without `file=sys.stderr`, and send those lines to stderr.
- **Connected but no tools:** tools are registered after the server starts, or on a different instance.
- **Works with one client only:** they use different protocol versions. Try `--protocol-era modern` and `--protocol-era legacy`.
- **403 from a local HTTP server:** its Host or Origin check is refusing the request. Fix the allowed list. Don't remove the check.

## Finish

Give the cause, the evidence for it, one fix, and the command that proves the fix worked. If the evidence fits two causes, say so and give the check that separates them.

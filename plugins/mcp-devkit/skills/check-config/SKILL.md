---
name: check-config
description: Check MCP client config such as .mcp.json for secrets in plain text, servers that update themselves without review, unencrypted addresses and access to the whole home folder. Use when the user asks if their MCP setup is safe, before committing .mcp.json, or after adding a server.
argument-hint: "[config file ...]"
allowed-tools: Bash(node ${CLAUDE_PLUGIN_ROOT}/scripts/check-config.mjs) Bash(node ${CLAUDE_PLUGIN_ROOT}/scripts/check-config.mjs .mcp.json)
---

# Check an MCP config

The script reads the file and prints names only, never a secret's value. **Use it instead of opening the file yourself**, so that secrets stay out of the conversation.

## Steps

1. Check the project's config:

   ```bash
   node ${CLAUDE_PLUGIN_ROOT}/scripts/check-config.mjs .mcp.json
   ```

2. Check a personal config only if the user asks. Claude Code keeps those servers in `~/.claude.json`. Claude Desktop on macOS uses `~/Library/Application Support/Claude/claude_desktop_config.json`.

3. Explain each finding in one sentence, most serious first.

   - A secret that was ever committed must be replaced, not only removed. It is still in the Git history.
   - Claude Code replaces `${NAME}` in `.mcp.json` with an environment variable. Other clients may not, so check their docs before suggesting it.
   - To pin a package, use the version the user runs and trusts now. Don't pick the newest one for them.

4. Offer the fixes. Change the config only after a yes, and never ask the user to paste a secret into the chat.

## Limits

Exit code 0 means none of these patterns matched. It doesn't mean that the servers are trustworthy: the script never looks at their code. For that, use `/mcp-devkit:review-server` on the source, and read the [local server security guide](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security).

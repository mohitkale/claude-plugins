---
name: new-server
description: Create a new MCP server in TypeScript from a tested template, using the current SDK and the 2026-07-28 protocol. Use when the user wants to build an MCP server, expose an API, database or script to Claude as tools, or start an MCP project.
argument-hint: "[what the server should do]"
---

# Create an MCP server

Build a small server that works, then grow it. The template in `${CLAUDE_PLUGIN_ROOT}/skills/new-server/template` has two example tools, a stdio entry point and tests that call the server through a real client.

## Before you write anything

1. Work out from `$ARGUMENTS` which system the server talks to and which tasks the user wants done. Ask only if you can't tell.
2. Propose the tools, at most five to start with. For each one give the name, what it does, its inputs and whether it changes anything. Let the user correct the list.
3. Choose the transport. Use stdio for a server that runs on the user's machine. Use Streamable HTTP for one that several people connect to, and read [the HTTP guide](https://ts.sdk.modelcontextprotocol.io/v2/serving/http) first: the handler checks no Host, Origin or token by itself.
4. For Python, don't adapt this template. Follow the [official Python SDK](https://github.com/modelcontextprotocol/python-sdk) and apply the tool rules below.

## Steps

1. Pick an empty or new folder. If it has files, stop and ask.
2. Copy the template there, including `tsconfig.build.json`, and rename `gitignore` to `.gitignore`.
3. Replace `my-mcp-server` everywhere with the new name.
4. Check `npm view @modelcontextprotocol/server version`. If the major version is no longer 2, read the SDK's migration guide before going on.
5. Replace the example tools with the agreed ones, and the example tests with tests for them. Test one success and one failure for each tool.
6. Run `npm install`, `npm run typecheck`, `npm test` and `npm run build`. Tell the user before installing.
7. Call one tool through the official Inspector:

   ```bash
   npx @modelcontextprotocol/inspector --cli node dist/index.js --method tools/list
   ```

8. Show the command that adds it to Claude Code, and let the user run it:

   ```bash
   claude mcp add my-server -- node /absolute/path/to/dist/index.js
   ```

## Tool rules

- **Write the description for the model.** Say what the tool does, when to use it and what comes back. Describe every input.
- **One tool per task,** not one per API endpoint. Three calls the model must always make together should be one tool.
- **Limit the output.** Page or cap long lists, and say when results were cut.
- **Make errors useful.** Return `isError: true` with a message that says how to recover.
- **Label the effects.** Set `readOnlyHint`, `destructiveHint` and `idempotentHint` truthfully. They are hints to the client, not protection.
- **Read credentials from environment variables.** Never take them as tool arguments, log them or return them.
- **Log to stderr.** On stdio, one `console.log` breaks the connection.

## Finish

Report the tools, the test results, anything you didn't test (such as the real API), and the command to connect the server.

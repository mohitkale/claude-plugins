# Privacy

MCP DevKit has no server, analytics or telemetry.

- **The scripts** in `scripts/` read the files you point them at and print to your terminal. They make no network requests. The config check prints server and setting names, never secret values.
- **Claude Code** sees the script output and any files it reads for you. [Anthropic's privacy policy](https://www.anthropic.com/legal/privacy) covers that.
- **npm** receives download requests when you install the server template's packages or run the MCP Inspector.

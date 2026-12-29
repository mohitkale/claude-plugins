# Contributing to the plugin marketplace

Thank you for helping. Bug reports, small fixes and clearer texts are all welcome.

- **Found a problem?** Open an [issue](https://github.com/mohitkale/claude-plugins/issues) with what you did, what you expected and what happened.
- **A larger change?** Open an issue first, so that nobody does work that does not fit.
- **A security problem?** Read [SECURITY.md](SECURITY.md) first.

## Run the tests

You need Node.js 22 or later.

```bash
node scripts/check-marketplace.mjs                    # the plugin list
node --test plugins/mcp-devkit/tests/plugin.test.mjs  # mcp-devkit, the plugin that lives here
```

GitHub runs the checks again on every pull request.

## Rules

- Only mcp-devkit lives here. For a problem in another plugin, open an issue in its own repository. The [plugin list](README.md#all-plugins) has the links.
- This list holds only plugins that are maintained here, so it does not take plugins from others.
- Say in the pull request what you tested, and what you did not test.

By contributing, you agree that your work is published under the [MIT license](LICENSE).

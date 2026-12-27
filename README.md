# Plugins and skills for Claude Code and other AI coding agents

[![Check marketplace](https://github.com/mohitkale/claude-plugins/actions/workflows/check.yml/badge.svg)](https://github.com/mohitkale/claude-plugins/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Eleven free, open source plugins. Check an AI-built app before launch, make your plan's limits last longer, turn a sentence into a video, or get practical help with Docker, Kubernetes, AWS, Google Cloud, Azure, MCP servers, web performance, WordPress and Shopify. Install only what you need.

They install as plugins in [Claude Code](https://code.claude.com/docs/en/overview), and their skills follow the open [Agent Skills](https://agentskills.io) format for [Codex, Cursor and other agents](#other-agents).

## Which plugin do I need?

| Your situation | Plugin | Try this first |
| --- | --- | --- |
| You built an app with AI and want to know if real people can use it yet | [vibeproof](https://github.com/mohitkale/vibeproof) | `/vibeproof:launch-review` |
| Your Claude or Codex limits run out too fast | [token-stretch](https://github.com/mohitkale/token-stretch) | `/token-stretch:find-token-waste` |
| You want a faceless or stickman video from one sentence | [Reel Studio](https://github.com/mohitkale/reel-studio) | `/reel-studio:make-faceless-video` |
| Your image is too big, a pod keeps crashing, or you need a Dockerfile, Compose file or manifest | [Docker & Kubernetes](https://github.com/mohitkale/docker-kubernetes) | `/docker-kubernetes:k8s-debug` |
| Your bill is higher than it should be, a Cloud Run service is failing, or you need an IAM review | [Google Cloud](https://github.com/mohitkale/gcp-devkit) | `/gcp-devkit:gcp-iam-audit` |
| You want to know whether an IAM role or S3 bucket is too open, or why a Lambda, ECS or EKS workload fails | [AWS](https://github.com/mohitkale/aws-devkit) | `/aws-devkit:aws-iam-audit` |
| You are deploying to App Service, AKS or Functions, writing Bicep, or checking who has access | [Azure](https://github.com/mohitkale/azure-devkit) | `/azure-devkit:bicep-template` |
| You are building an MCP server, one will not connect, or you want to check your MCP config for secrets | [MCP](plugins/mcp-devkit) | `/mcp-devkit:check-mcp-config` |
| Your site is slow, or its Lighthouse or Core Web Vitals scores dropped | [Web Vitals](https://github.com/mohitkale/web-vitals-auditor) | `/web-vitals-auditor:lighthouse-audit` |
| You are building a plugin, theme or block, or a site shows a fatal error | [WordPress](https://github.com/mohitkale/wordpress-devkit) | `/wordpress-devkit:wp-debug` |
| You are building a theme, Liquid section, Function or checkout extension | [Shopify](https://github.com/mohitkale/shopify-devkit) | `/shopify-devkit:liquid-section` |

You can also describe the problem in your own words. Your agent picks the right skill from the plugins you have installed.

## Install in Claude Code

Add the marketplace once:

```
/plugin marketplace add mohitkale/claude-plugins
```

Install a plugin and load it:

```
/plugin install vibeproof@mohitkale-plugins
/reload-plugins
```

Or do the same from your terminal:

```sh
claude plugin marketplace add mohitkale/claude-plugins
claude plugin install vibeproof@mohitkale-plugins
```

Everything downloads over HTTPS, so you don't need a GitHub account or SSH key.

## Other agents

For Codex, Cursor and other agents that read skills, use the open source [`skills`](https://github.com/vercel-labs/skills) installer with the plugin's repository:

```sh
npx skills add mohitkale/vibeproof
```

It copies the skills into your project. You can also copy a folder from the repository's `skills/` into `.agents/skills/` yourself.

Two things to know:

- **Hooks are for Claude Code only.** In other agents, safety steps such as asking before a cloud change are instructions that the agent follows. Nothing enforces them. For cloud work, sign in with a read-only role.
- **Tested in Claude Code.** For other agents, the format is checked and the scripts run from a copied folder, but the skills have not been tried in each agent. Please report what doesn't work.

## All plugins

| Plugin | What it does | Install |
| --- | --- | --- |
| [vibeproof](https://github.com/mohitkale/vibeproof) | Review a project or GitHub repo for security, access, payments, AI costs, scale and SEO in one command, and get a clear verdict with the smallest fixes. | `/plugin install vibeproof@mohitkale-plugins` |
| [token-stretch](https://github.com/mohitkale/token-stretch) | See what uses up your limit, fix the biggest cause first, and shorten long test and build output without losing failures. | `/plugin install token-stretch@mohitkale-plugins` |
| [Reel Studio](https://github.com/mohitkale/reel-studio) | Turn one sentence into a finished video with a script, voices, captions, a thumbnail and the text to post it with. Needs a local copy of Reel Studio. | `/plugin install reel-studio@mohitkale-plugins` |
| [Docker & Kubernetes](https://github.com/mohitkale/docker-kubernetes) | Write and review Dockerfiles, Compose files and Kubernetes manifests, explain image size and vulnerability fixes, audit Helm and RBAC, and debug failing containers and pods. | `/plugin install docker-kubernetes@mohitkale-plugins` |
| [Google Cloud](https://github.com/mohitkale/gcp-devkit) | Find idle or oversized Google Cloud resources, review IAM, diagnose incidents, and write Terraform, Cloud Run, GKE and Firestore configuration. | `/plugin install gcp-devkit@mohitkale-plugins` |
| [AWS](https://github.com/mohitkale/aws-devkit) | Audit IAM and S3 for risky access, debug Lambda, ECS and EKS, write Terraform and CDK, and confirm the account and Region before any command changes AWS. | `/plugin install aws-devkit@mohitkale-plugins` |
| [Azure](https://github.com/mohitkale/azure-devkit) | Deploy to Azure Container Apps and App Service, write Bicep, AKS and Functions configuration, diagnose failures and review RBAC. | `/plugin install azure-devkit@mohitkale-plugins` |
| [MCP](plugins/mcp-devkit) | Build, review and debug MCP servers for the current protocol, and check your MCP config for exposed secrets and unpinned servers. | `/plugin install mcp-devkit@mohitkale-plugins` |
| [Web Vitals](https://github.com/mohitkale/web-vitals-auditor) | Run Lighthouse audits, diagnose Core Web Vitals, compare reports before and after a change, and audit bundles, images and fonts. | `/plugin install web-vitals-auditor@mohitkale-plugins` |
| [WordPress](https://github.com/mohitkale/wordpress-devkit) | Scaffold secure WordPress plugins, themes and Gutenberg blocks, diagnose fatal errors, plan migrations and check a plugin before submitting it to WordPress.org. | `/plugin install wordpress-devkit@mohitkale-plugins` |
| [Shopify](https://github.com/mohitkale/shopify-devkit) | Build Shopify themes, Liquid sections, Functions and Checkout UI extensions, write Admin GraphQL queries, find deprecated API calls and audit themes. | `/plugin install shopify-devkit@mohitkale-plugins` |

The MCP plugin lives [in this repository](plugins/mcp-devkit), and the others have their own. Each has a full guide, changelog and privacy note. None of them has a server or collects data.

**Did a command stop working?** Some skills were renamed so that agents can tell them apart, for example `iam-audit` became `gcp-iam-audit`. Each plugin's changelog lists its new names.

## Update

```
/plugin marketplace update mohitkale-plugins
```

**Did an install fail with `Permission denied (publickey)`?** Older versions of this marketplace needed a GitHub SSH key. Run the update command above, then install again.

## Is it maintained?

Every Monday, and on every pull request, [a check](.github/workflows/check.yml) installs all the plugins on a clean machine and confirms that each one loads.

## Problems or ideas

Open an issue in the repository of the plugin it concerns. For the MCP plugin or problems with installing, [open one here](https://github.com/mohitkale/claude-plugins/issues).

## License

[MIT](LICENSE). Each plugin is also MIT licensed.

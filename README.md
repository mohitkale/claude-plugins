# Claude Code plugins for cloud, containers and the web

[![Check marketplace](https://github.com/mohitkale/claude-plugins/actions/workflows/check.yml/badge.svg)](https://github.com/mohitkale/claude-plugins/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Eight free, open source plugins that teach [Claude Code](https://code.claude.com/docs/en/overview) practical workflows for Docker, Kubernetes, AWS, Google Cloud, Azure, MCP servers, web performance, WordPress and Shopify. Add this marketplace once, then install only what you need.

## Which plugin do I need?

| Your situation | Plugin | Try this first |
| --- | --- | --- |
| Your image is too big, a pod keeps crashing, or you need a Dockerfile, Compose file or manifest | [Docker & Kubernetes](https://github.com/mohitkale/docker-kubernetes) | `/docker-kubernetes:k8s-debug` |
| Your bill is higher than it should be, a Cloud Run service is failing, or you need an IAM review | [Google Cloud](https://github.com/mohitkale/gcp-devkit) | `/gcp-devkit:iam-audit` |
| You want to know whether an IAM role or S3 bucket is too open, or why a Lambda, ECS or EKS workload fails | [AWS](https://github.com/mohitkale/aws-devkit) | `/aws-devkit:iam-audit` |
| You are deploying to App Service, AKS or Functions, writing Bicep, or checking who has access | [Azure](https://github.com/mohitkale/azure-devkit) | `/azure-devkit:bicep-template` |
| You are building an MCP server, one will not connect, or you want to check your MCP config for secrets | [MCP](plugins/mcp-devkit) | `/mcp-devkit:check-config` |
| Your site is slow, or its Lighthouse or Core Web Vitals scores dropped | [Web Vitals](https://github.com/mohitkale/web-vitals-auditor) | `/web-vitals-auditor:lighthouse-audit` |
| You are building a plugin, theme or block, or a site shows a fatal error | [WordPress](https://github.com/mohitkale/wordpress-devkit) | `/wordpress-devkit:wp-debug` |
| You are building a theme, Liquid section, Function or checkout extension | [Shopify](https://github.com/mohitkale/shopify-devkit) | `/shopify-devkit:liquid-section` |

You can also describe the problem in your own words. Claude picks the right skill from the plugins you have installed.

## Install

In Claude Code, add the marketplace once:

```
/plugin marketplace add mohitkale/claude-plugins
```

Install a plugin and load it:

```
/plugin install docker-kubernetes@mohitkale-plugins
/reload-plugins
```

Or do the same from your terminal:

```sh
claude plugin marketplace add mohitkale/claude-plugins
claude plugin install docker-kubernetes@mohitkale-plugins
```

Everything downloads over HTTPS, so you don't need a GitHub account or SSH key.

## All plugins

| Plugin | What it does | Install |
| --- | --- | --- |
| [Docker & Kubernetes](https://github.com/mohitkale/docker-kubernetes) | Write and review Dockerfiles, Compose files and Kubernetes manifests, explain image size and vulnerability fixes, audit Helm and RBAC, and debug failing containers and pods. | `/plugin install docker-kubernetes@mohitkale-plugins` |
| [Google Cloud](https://github.com/mohitkale/gcp-devkit) | Find idle or oversized Google Cloud resources, review IAM, diagnose incidents, and write Terraform, Cloud Run, GKE and Firestore configuration. | `/plugin install gcp-devkit@mohitkale-plugins` |
| [AWS](https://github.com/mohitkale/aws-devkit) | Audit IAM and S3 for risky access, debug Lambda, ECS and EKS, write Terraform and CDK, and confirm the account and Region before any command changes AWS. | `/plugin install aws-devkit@mohitkale-plugins` |
| [Azure](https://github.com/mohitkale/azure-devkit) | Deploy to Azure Container Apps and App Service, write Bicep, AKS and Functions configuration, diagnose failures and review RBAC. | `/plugin install azure-devkit@mohitkale-plugins` |
| [MCP](plugins/mcp-devkit) | Build, review and debug MCP servers for the current protocol, and check your MCP config for exposed secrets and unpinned servers. | `/plugin install mcp-devkit@mohitkale-plugins` |
| [Web Vitals](https://github.com/mohitkale/web-vitals-auditor) | Run Lighthouse audits, diagnose Core Web Vitals, compare reports before and after a change, and audit bundles, images and fonts. | `/plugin install web-vitals-auditor@mohitkale-plugins` |
| [WordPress](https://github.com/mohitkale/wordpress-devkit) | Scaffold secure WordPress plugins, themes and Gutenberg blocks, diagnose fatal errors, plan migrations and check a plugin before submitting it to WordPress.org. | `/plugin install wordpress-devkit@mohitkale-plugins` |
| [Shopify](https://github.com/mohitkale/shopify-devkit) | Build Shopify themes, Liquid sections, Functions and Checkout UI extensions, write Admin GraphQL queries, find deprecated API calls and audit themes. | `/plugin install shopify-devkit@mohitkale-plugins` |

The MCP plugin lives [in this repository](plugins/mcp-devkit), and the others have their own. Each has a full guide, changelog and privacy note. None of them has a server or collects data.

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

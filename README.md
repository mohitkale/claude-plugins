# Claude Code plugins by Mohit Kale

Six free plugins that give Claude Code practical workflows for cloud, containers, web performance, WordPress and Shopify. Add this marketplace once, then install only the ones you need.

## Install

In Claude Code, add the marketplace:

```
/plugin marketplace add mohitkale/claude-plugins
```

Then install a plugin from the table, for example:

```
/plugin install docker-kubernetes@mohitkale-plugins
/reload-plugins
```

## Plugins

| Plugin | What it helps with | Install |
| --- | --- | --- |
| [Docker & Kubernetes](https://github.com/mohitkale/docker-kubernetes) | Safe Docker, Kubernetes, Helm, and RBAC workflows from local debugging to production-ready manifests. | `/plugin install docker-kubernetes@mohitkale-plugins` |
| [Google Cloud](https://github.com/mohitkale/gcp-devkit) | Practical Google Cloud guidance for Terraform, Cloud Run, GKE, Firestore, IAM reviews, and incident diagnosis. | `/plugin install gcp-devkit@mohitkale-plugins` |
| [Azure](https://github.com/mohitkale/azure-devkit) | Safer Azure workflows for Bicep, AKS, App Service, Functions, and RBAC reviews. | `/plugin install azure-devkit@mohitkale-plugins` |
| [Web Vitals](https://github.com/mohitkale/web-vitals-auditor) | Evidence-led Lighthouse, Core Web Vitals, bundle, image, and font audits. | `/plugin install web-vitals-auditor@mohitkale-plugins` |
| [WordPress](https://github.com/mohitkale/wordpress-devkit) | Secure WordPress scaffolding, debugging, Gutenberg, migration, and release workflows. | `/plugin install wordpress-devkit@mohitkale-plugins` |
| [Shopify](https://github.com/mohitkale/shopify-devkit) | Workflows for Shopify themes, Liquid, Functions, Checkout UI extensions, and Admin GraphQL. | `/plugin install shopify-devkit@mohitkale-plugins` |

Each plugin lives in its own repository, with its full guide, changelog and issue tracker. This repository only lists them.

## Update

```
/plugin marketplace update mohitkale-plugins
```

## Problems or ideas

Open an issue in the repository of the plugin it concerns.

## License

[MIT](LICENSE). Each plugin is also MIT licensed.

#!/usr/bin/env node
// Checks the marketplace the way a new user meets it: every listed plugin must
// exist, be public, install over HTTPS and match its own plugin.json.
//
// Usage: node scripts/check-marketplace.mjs [marketplace-root]
// Needs Node 22 or later and no dependencies.

import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? '.');
const problems = [];
const report = (plugin, message) => problems.push(`${plugin}: ${message}`);

const marketplace = JSON.parse(readFileSync(join(root, '.claude-plugin/marketplace.json'), 'utf8'));
const readme = readFileSync(join(root, 'README.md'), 'utf8');

/** Return the plugin's own manifest, or null after reporting why it can't be read. */
async function readManifest({ name, source }) {
  if (typeof source === 'string') {
    const path = join(root, source, '.claude-plugin/plugin.json');
    if (existsSync(path)) return JSON.parse(readFileSync(path, 'utf8'));
    report(name, `no plugin.json in ${source}`);
    return null;
  }
  if (source?.source === 'github') {
    // Claude Code can clone these over SSH, which fails without a GitHub SSH key.
    report(name, 'uses a "github" source; use "url" with an https:// address so it installs without an SSH key');
    return null;
  }
  const repo = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+?)\.git$/.exec(source?.url ?? '')?.[1];
  // "git-subdir" installs one folder of a larger repository.
  const folder = source?.source === 'git-subdir' ? source.path : '';
  if (!['url', 'git-subdir'].includes(source?.source) || repo === undefined || folder === undefined) {
    report(name, 'source must be a local path or an https://github.com/<owner>/<repo>.git address, with a "path" for git-subdir');
    return null;
  }
  const manifestPath = [folder, '.claude-plugin/plugin.json'].filter(Boolean).join('/');
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/${manifestPath}`, {
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    report(name, `could not read plugin.json from ${repo} (HTTP ${response.status})`);
    return null;
  }
  return response.json();
}

const names = marketplace.plugins.map((plugin) => plugin.name);
for (const name of new Set(names.filter((name, index) => names.indexOf(name) !== index))) {
  report(name, 'listed more than once');
}

await Promise.all(
  marketplace.plugins.map(async (plugin) => {
    const { name } = plugin;
    if (!plugin.description) report(name, 'has no description');
    if (!readme.includes(`/plugin install ${name}@${marketplace.name}`)) {
      report(name, 'README.md has no install command for it');
    }
    try {
      const manifest = await readManifest(plugin);
      if (manifest === null) return;
      if (manifest.name !== name) report(name, `plugin.json calls itself "${manifest.name}"`);
      if (!/^\d+\.\d+\.\d+/.test(manifest.version ?? '')) report(name, 'plugin.json has no valid version');
      console.log(`ok  ${name} ${manifest.version}`);
    } catch (error) {
      report(name, error instanceof Error ? error.message : String(error));
    }
  }),
);

for (const [, name] of readme.matchAll(new RegExp(`/plugin install ([\\w-]+)@${marketplace.name}`, 'g'))) {
  if (!names.includes(name)) report(name, 'README.md mentions it, but the marketplace does not list it');
}

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);
  process.exit(1);
}
console.log(`\nAll ${names.length} plugins are reachable and match the README.`);

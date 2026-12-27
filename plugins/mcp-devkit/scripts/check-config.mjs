#!/usr/bin/env node
// Checks MCP client config files for risky server entries.
// Prints server names, setting names and package names. Never prints a secret's value.
//
// Usage: node check-config.mjs [file ...]   (default: ./.mcp.json)
// Exit code: 0 clean, 1 findings, 2 could not check.

import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const files = process.argv.slice(2);
if (files.length === 0) files.push('.mcp.json');

const SECRET_NAME = /token|secret|passw|api[-_]?key|access[-_]?key|private[-_]?key|authorization|credential/i;
const SECRET_VALUE = /^(?:Bearer\s+)?(?:sk-|gh[pousr]_|github_pat_|glpat-|xox[abprs]-|AKIA|ASIA|AIza|eyJ)[\w.-]{10,}/;
const isReference = (value) => /^(?:Bearer\s+|Basic\s+)?\$\{[^}]+\}$/.test(value);
const isSecret = (name, value) =>
  typeof value === 'string' && value !== '' && !isReference(value) && (SECRET_NAME.test(name) || SECRET_VALUE.test(value));

const LAUNCHERS = { npx: 'npm', bunx: 'npm', pnpx: 'npm', uvx: 'python', pipx: 'python' };

/** The package a launcher will download, or undefined when it can't be told. */
function launchedPackage(command, args) {
  const name = command.split(/[\\/]/).pop().replace(/\.(cmd|exe)$/i, '');
  const kind = LAUNCHERS[name];
  if (kind === undefined) return undefined;
  for (let index = 0; index < args.length; index += 1) {
    const [flag, inline] = args[index].split(/=(.*)/s);
    if (['-p', '--package', '--from'].includes(flag)) return { kind, spec: inline ?? args[index + 1] };
    if (!args[index].startsWith('-') && !(name === 'pipx' && args[index] === 'run')) return { kind, spec: args[index] };
  }
  return undefined;
}

function isPinned({ kind, spec }) {
  if (/^(?:\.|\/|~|file:)/.test(spec)) return true; // a local path
  if (/^(?:git\+|https?:|github:)/.test(spec)) return /[#@][0-9a-f]{40}$/.test(spec);
  return kind === 'npm' ? /.@\d+\.\d+\.\d+[\w.+-]*$/.test(spec) : /(?:==|@)\d+(?:\.\w+)+$/.test(spec);
}

function checkServer(server) {
  const found = [];
  const add = (level, message, fix) => found.push({ level, message, fix });
  const args = (server.args ?? []).map(String);

  for (const [group, values] of [['env', server.env], ['headers', server.headers]]) {
    for (const [name, value] of Object.entries(values ?? {})) {
      if (isSecret(name, value)) {
        add('high', `${group}.${name} holds a secret in plain text`, `Use "${/^Bearer\s/i.test(value) ? 'Bearer ${MCP_TOKEN}' : `\${${name.replace(/\W/g, '_').toUpperCase()}}`}" and set it outside the file. If the file was ever committed, replace the secret.`);
      }
    }
  }
  args.forEach((arg, index) => {
    const [flag, inline] = arg.split(/=(.*)/s);
    const next = args[index + 1];
    const value = inline ?? (next?.startsWith('-') ? undefined : next);
    if ((flag.startsWith('-') && isSecret(flag, value)) || (!arg.startsWith('-') && SECRET_VALUE.test(arg) && !SECRET_NAME.test(args[index - 1] ?? ''))) {
      add('high', `argument ${index + 1} holds a secret, which other programs can read from the process list`, 'Pass it through env instead.');
    }
  });

  if (server.command !== undefined) {
    const launched = launchedPackage(server.command, args);
    if (launched?.spec !== undefined && !isPinned(launched)) {
      add('medium', `${launched.spec} is not pinned to an exact version, so any new release runs automatically`, 'Add the exact version you have reviewed.');
    }
    const broad = args.find((arg) => ['/', '~', '~/', '$HOME', '${HOME}', homedir()].includes(arg));
    if (broad !== undefined) add('high', 'can reach your whole home folder or disk', 'Give it one project folder.');
  }

  if (server.url !== undefined) {
    let url;
    try {
      url = new URL(server.url);
    } catch {
      if (!String(server.url).includes('${')) add('medium', 'url is not a valid address', 'Use a full https:// address.');
    }
    if (url !== undefined) {
      if (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
        add('high', 'uses http://, so requests and tokens travel unencrypted', 'Use https://.');
      }
      if (url.password !== '' || [...url.searchParams].some(([name, value]) => isSecret(name, value))) {
        add('high', 'url contains a secret', 'Send it in a header that reads an environment variable.');
      }
    }
    if (server.type === 'sse') add('low', 'uses the deprecated HTTP+SSE transport', 'Ask the provider for a Streamable HTTP address and set type to "http".');
  }
  return found;
}

let findings = 0;
let failed = false;
for (const file of files) {
  let config;
  try {
    config = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    // Never echo a parser message: it can quote the file's contents.
    console.error(`${file}: ${error?.code === 'ENOENT' ? 'not found' : 'could not be read as JSON'}`);
    failed = true;
    continue;
  }
  const servers = [
    ...Object.entries(config.mcpServers ?? config.servers ?? {}),
    ...Object.entries(config.projects ?? {}).flatMap(([, project]) => Object.entries(project?.mcpServers ?? {})),
  ];
  console.log(`${file}: ${servers.length} server(s)`);
  for (const [name, server] of servers) {
    const found = checkServer(server);
    findings += found.length;
    if (found.length === 0) console.log(`  ok      ${name}`);
    for (const { level, message, fix } of found) console.log(`  ${level.padEnd(7)} ${name}: ${message}\n          Fix: ${fix}`);
  }
}
process.exitCode = failed ? 2 : findings > 0 ? 1 : 0;

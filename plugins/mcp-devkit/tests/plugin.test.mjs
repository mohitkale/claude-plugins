import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = (...parts) => join(root, 'tests', 'fixtures', ...parts);
const scripts = {
  'check-config.mjs': join(root, 'skills', 'check-mcp-config', 'scripts', 'check-config.mjs'),
  'scan-server.mjs': join(root, 'skills', 'review-mcp-server', 'scripts', 'scan-server.mjs'),
};
const run = (script, ...args) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [scripts[script], ...args], { encoding: 'utf8' });
  return { status, output: stdout + stderr };
};

test('config check reports each risky server', () => {
  const { status, output } = run('check-config.mjs', fixture('configs', 'risky.json'));
  assert.equal(status, 1);
  for (const name of ['unpinned', 'latest', 'python', 'inline-secret', 'arg-secret', 'header-secret', 'url-secret', 'plain-http', 'old-transport', 'whole-disk']) {
    assert.match(output, new RegExp(`(high|medium|low) +${name}:`), name);
  }
});

test('config check never prints a secret', () => {
  for (const file of ['risky.json', 'broken.json']) assert.doesNotMatch(run('check-config.mjs', fixture('configs', file)).output, /FAKE-VALUE/);
});

test('config check accepts safe servers', () => {
  const { status, output } = run('check-config.mjs', fixture('configs', 'clean.json'));
  assert.equal(status, 0, output);
});

test('config check does not call an unreadable file clean', () => {
  assert.equal(run('check-config.mjs', fixture('configs', 'broken.json')).status, 2);
  assert.equal(run('check-config.mjs', fixture('configs', 'missing.json')).status, 2);
});

test('scanner finds outdated and unsafe code', () => {
  const { status, output } = run('scan-server.mjs', fixture('old-server'));
  assert.equal(status, 1);
  for (const id of ['stdout-log', 'shell-injection', 'all-interfaces', 'sdk-v1', 'sse-transport', 'sessions', 'deprecated-feature']) {
    assert.match(output, new RegExp(`\\[${id}\\]`), id);
  }
  assert.match(output, /tool\.py:2 .*stdout-log/);
  assert.doesNotMatch(output, /tool\.py:3|index\.ts:16/);
});

test('scanner accepts current code, including our own template', () => {
  for (const folder of [fixture('clean-server'), join(root, 'skills', 'new-mcp-server', 'template')]) {
    const { status, output } = run('scan-server.mjs', folder);
    assert.equal(status, 0, output);
  }
});

test('scanner does not call an empty or missing folder clean', () => {
  assert.equal(run('scan-server.mjs', fixture('configs')).status, 2);
  assert.equal(run('scan-server.mjs', fixture('nope')).status, 2);
});

const allowedFields = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];

test('every skill works in any agent, from its own folder', () => {
  for (const name of readdirSync(join(root, 'skills'))) {
    const folder = join(root, 'skills', name);
    const text = readFileSync(join(folder, 'SKILL.md'), 'utf8');
    assert.match(text, new RegExp(`^---\\nname: ${name}\\ndescription: .{60,1024}\\n`), name);
    const front = text.split('\n---\n')[0];
    for (const [, field] of front.matchAll(/^([\w-]+):/gm)) assert.ok(allowedFields.includes(field), `${name}: ${field}`);
    assert.doesNotMatch(text, /\$ARGUMENTS|\$\{?CLAUDE_|\/mcp-devkit:/, name);
    for (const [, path] of text.matchAll(/node (scripts\/[\w.-]+)/g)) assert.ok(existsSync(join(folder, path)), `${name}: ${path}`);
  }
});

test('old command names lead to skills that exist', () => {
  for (const file of readdirSync(join(root, 'commands'))) {
    const [, skill] = readFileSync(join(root, 'commands', file), 'utf8').match(/Use the `([\w-]+)` skill/);
    assert.ok(existsSync(join(root, 'skills', skill, 'SKILL.md')), `${file}: ${skill}`);
  }
});

test('version matches the changelog', () => {
  const { version } = JSON.parse(readFileSync(join(root, '.claude-plugin', 'plugin.json'), 'utf8'));
  assert.equal(JSON.parse(readFileSync(join(root, 'plugin.json'), 'utf8')).version, version);
  assert.match(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'), new RegExp(`^## \\[${version}\\]`, 'm'));
});

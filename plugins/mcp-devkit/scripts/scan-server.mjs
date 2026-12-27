#!/usr/bin/env node
// Scans MCP server source for outdated protocol use and common mistakes.
// These are text patterns: each match is a place to look, not proof of a bug.
//
// Usage: node scan-server.mjs [folder]
// Exit code: 0 nothing found, 1 findings, 2 could not scan.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = process.argv[2] ?? '.';
const SKIP = new Set(['node_modules', 'dist', 'build', 'coverage', 'vendor', 'venv', '__pycache__', 'test', 'tests', '__tests__']);
const JS = ['.ts', '.mts', '.cts', '.js', '.mjs', '.cjs'];
const PY = ['.py'];
const SPEC = 'https://modelcontextprotocol.io/specification/2026-07-28';

const RULES = [
  { id: 'stdout-log', level: 'high', types: JS, stdio: true, pattern: /\bconsole\.(?:log|info|debug)\(|process\.stdout\.write\(/, message: 'writes to stdout, which carries the protocol on stdio. Use console.error.' },
  { id: 'stdout-log', level: 'high', types: PY, stdio: true, pattern: /^\s*print\((?!.*file\s*=\s*sys\.stderr)/, message: 'prints to stdout, which carries the protocol on stdio. Add file=sys.stderr.' },
  { id: 'shell-injection', level: 'high', types: JS, pattern: /\bexec(?:Sync)?\(\s*(?:`[^`]*\$\{|["'][^"']*["']\s*\+)/, message: 'builds a shell command from values. Use execFile with an argument list.' },
  { id: 'shell-injection', level: 'high', types: PY, pattern: /shell\s*=\s*True|os\.system\(/, message: 'runs a shell. Pass subprocess a list and leave shell off.' },
  { id: 'all-interfaces', level: 'medium', types: [...JS, ...PY], pattern: /["']0\.0\.0\.0["']/, message: 'listens on every network interface. Use 127.0.0.1 for a local server, and check Host and Origin.' },
  { id: 'sdk-v1', level: 'medium', types: JS, pattern: /["']@modelcontextprotocol\/sdk(?:\/[^"']*)?["']/, message: 'uses the v1 SDK. Version 2 splits it into @modelcontextprotocol/server and /client: https://ts.sdk.modelcontextprotocol.io/v2/migration/upgrade-to-v2' },
  { id: 'sse-transport', level: 'medium', types: [...JS, ...PY], pattern: /\bSSEServerTransport\b|\bSseServerTransport\b|transport\s*=\s*["']sse["']/, message: `uses the deprecated HTTP+SSE transport. Use Streamable HTTP: ${SPEC}/deprecated` },
  { id: 'sessions', level: 'medium', types: [...JS, ...PY], pattern: /\bsessionIdGenerator\b|mcp-session-id/i, message: `relies on protocol sessions, removed in 2026-07-28. Pass an explicit handle as a tool argument: ${SPEC}/changelog` },
  { id: 'deprecated-feature', level: 'low', types: [...JS, ...PY], pattern: /\b(?:createMessage|create_message|listRoots|list_roots|sendLoggingMessage|send_log_message)\(/, message: `uses sampling, roots or logging, which are deprecated: ${SPEC}/deprecated` },
];

function sourceFiles(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.') || SKIP.has(entry.name) || entry.isSymbolicLink()) return [];
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return [...JS, ...PY].includes(extname(entry.name)) ? [path] : [];
  });
}

try {
  if (!statSync(root).isDirectory()) throw new Error('not a folder');
  const files = sourceFiles(root).map((path) => ({ path, text: readFileSync(path, 'utf8') }));
  const stdio = files.some(({ text }) => /serveStdio|StdioServerTransport|stdio_server|transport\s*=\s*["']stdio["']|\bmcp\.run\(\s*\)/.test(text));
  const order = { high: 0, medium: 1, low: 2 };
  const found = files
    .flatMap(({ path, text }) =>
      text.split('\n').flatMap((line, index) =>
        /^\s*(?:\/\/|\*|#)/.test(line)
          ? []
          : RULES.filter((rule) => rule.types.includes(extname(path)) && (!rule.stdio || stdio) && rule.pattern.test(line)).map((rule) => ({
              ...rule,
              where: `${relative(root, path)}:${index + 1}`,
            })),
      ),
    )
    .sort((a, b) => order[a.level] - order[b.level]);
  for (const { level, id, where, message } of found) console.log(`${level.padEnd(7)}${where}  [${id}] ${message}`);
  console.log(`${files.length} source file(s) scanned, ${found.length} finding(s).`);
  process.exitCode = files.length === 0 ? 2 : found.length > 0 ? 1 : 0;
} catch (error) {
  console.error(`Could not scan ${root}: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 2;
}

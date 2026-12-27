import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { createMcpHandler } from '@modelcontextprotocol/server';

import { createServer } from '../src/server.ts';

// A real client talks to the real server in this process. No port or mock is needed.
const handler = createMcpHandler(createServer);
const client = new Client({ name: 'tests', version: '1.0.0' }, { versionNegotiation: { mode: 'auto' } });

before(() =>
  client.connect(
    new StreamableHTTPClientTransport(new URL('http://test.local/mcp'), {
      fetch: (url, init) => handler.fetch(new Request(url, init)),
    }),
  ),
);

after(async () => {
  await client.close();
  await handler.close();
});

test('every tool explains itself to the model', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name).sort(), ['read_note', 'search_notes']);
  for (const tool of tools) assert.ok((tool.description ?? '').length > 20, `${tool.name} needs a description`);
});

test('search_notes finds a note', async () => {
  const result = await client.callTool({ name: 'search_notes', arguments: { query: 'release' } });
  assert.deepEqual(result.structuredContent, { matches: [{ id: 'n1', title: 'Release checklist' }] });
});

test('invalid arguments come back as an error the model can read', async () => {
  const result = await client.callTool({ name: 'search_notes', arguments: { query: 'a', limit: 999 } });
  assert.equal(result.isError, true);
});

test('read_note says how to recover from an unknown id', async () => {
  const result = await client.callTool({ name: 'read_note', arguments: { id: 'nope' } });
  assert.equal(result.isError, true);
  assert.match(JSON.stringify(result.content), /search_notes/);
});

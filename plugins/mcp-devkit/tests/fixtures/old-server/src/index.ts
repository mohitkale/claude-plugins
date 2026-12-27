import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { exec } from 'node:child_process';

const server = new McpServer({ name: 'old', version: '1.0.0' });
server.tool('ping_host', { host: 'string' }, async ({ host }) => {
  exec(`ping -c 1 ${host}`);
  await server.server.createMessage({ messages: [], maxTokens: 10 });
  return { content: [] };
});
export const options = { sessionIdGenerator: () => 'id' };
app.listen(3000, '0.0.0.0');
console.log('ready');
// console.log('a comment is not a finding');
await server.connect(new StdioServerTransport());

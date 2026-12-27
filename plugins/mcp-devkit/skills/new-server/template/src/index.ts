#!/usr/bin/env node
import { serveStdio } from '@modelcontextprotocol/server/stdio';

import { createServer } from './server.ts';

const handle = serveStdio(createServer);

// stdout carries the protocol, so every log line must go to stderr.
console.error('my-mcp-server is ready');

process.on('SIGINT', () => {
  void handle.close();
});

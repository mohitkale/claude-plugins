import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { execFile } from 'node:child_process';
import { createServer } from './server.ts';

serveStdio(createServer);
execFile('git', ['status']);
console.error('ready');

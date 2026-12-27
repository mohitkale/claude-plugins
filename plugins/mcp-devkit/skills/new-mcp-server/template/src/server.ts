import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';

// Example data. Replace it with your API, database or files.
const notes = [
  { id: 'n1', title: 'Release checklist', body: 'Run the tests, then tag the release.' },
  { id: 'n2', title: 'On-call notes', body: 'Check the dashboard before restarting anything.' },
];

/** Builds one server instance. The transport calls this, so keep shared state outside it. */
export function createServer(): McpServer {
  const server = new McpServer({ name: 'my-mcp-server', version: '0.1.0' });

  server.registerTool(
    'search_notes',
    {
      title: 'Search notes',
      // The model picks tools by this text. Say what it does, when to use it and what comes back.
      description: 'Search notes by title or body text. Returns matching ids and titles, best for finding an id to read.',
      inputSchema: z.object({
        query: z.string().min(1).describe('Text to look for, such as "release"'),
        limit: z.number().int().min(1).max(50).default(10).describe('Most results to return'),
      }),
      outputSchema: z.object({
        matches: z.array(z.object({ id: z.string(), title: z.string() })),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, limit }) => {
      const text = query.toLowerCase();
      const matches = notes
        .filter((note) => `${note.title} ${note.body}`.toLowerCase().includes(text))
        .slice(0, limit)
        .map(({ id, title }) => ({ id, title }));
      const output = { matches };
      return { content: [{ type: 'text', text: JSON.stringify(output) }], structuredContent: output };
    },
  );

  server.registerTool(
    'read_note',
    {
      title: 'Read a note',
      description: 'Read one note in full by its id. Use search_notes first if you do not have an id.',
      inputSchema: z.object({ id: z.string().describe('Note id from search_notes, such as "n1"') }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ id }) => {
      const note = notes.find((candidate) => candidate.id === id);
      if (note === undefined) {
        // Tell the model how to recover. It reads this message.
        return { content: [{ type: 'text', text: `No note with id "${id}". Use search_notes to find one.` }], isError: true };
      }
      return { content: [{ type: 'text', text: `# ${note.title}\n\n${note.body}` }] };
    },
  );

  return server;
}

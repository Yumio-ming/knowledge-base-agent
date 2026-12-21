import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

export const createCreatorOpsServer = () => {
  const server = new McpServer({
    name: 'Creator Ops',
    version: '1.0.0',
  });
  server.registerTool(
    'greet',
    {
      description: 'this is a tool, that say hello to people',
      inputSchema: z.object({
        name: z.string().describe('user name'),
      }),
    },
    async ({ name }) => ({
      content: [
        {
          type: 'text',
          text: `hello ${name}`,
        },
      ],
    }),
  );
  return server;
};
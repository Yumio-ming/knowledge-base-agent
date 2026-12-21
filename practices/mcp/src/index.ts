import { serveStdio } from '@modelcontextprotocol/server/stdio';
import 'dotenv/config';
import express from 'express';

import { createCreatorOpsServer } from './mcp/server';
await serveStdio(createCreatorOpsServer, {
  onerror: (error) => console.log('Error: ', error),
});

// const app = express();
// const PORT = process.env.PORT;
// app.listen(PORT, () => console.log(`MCP server is running on http://localhost:${PORT}`));
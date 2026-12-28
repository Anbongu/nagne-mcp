// Vercel AI SDK + Nagne Native Streamable-HTTP MCP (/mcp)
// Install: npm i ai @ai-sdk/mcp @ai-sdk/openai
import { experimental_createMCPClient as createMCPClient } from 'ai';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const transport = new StreamableHTTPClientTransport(
  new URL('https://nagne--b2b-buying-signals.apify.actor/mcp'),
  {
    requestInit: {
      headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}` },
    },
  }
);

const client = await createMCPClient({ transport });
const tools = await client.tools();
console.log('Loaded Nagne MCP tools:', Object.keys(tools));
await client.close();

import { NAGNE_TOOLS, TOOLS_BY_NAME } from './tools.mjs';
import { runLocalLivePreview } from './livePreview.mjs';

const SERVER_INFO = {
  name: 'nagne-korea-mcp',
  version: '3.0.0',
};
const PROTOCOL_VERSION = '2025-03-26';
const API_BASE = 'https://api.apify.com/v2';

async function callApifyActor(tool, args, token) {
  const startRes = await fetch(
    `${API_BASE}/acts/${tool.actorSlug}/runs?build=latest&memory=256&timeout=120&waitForFinish=60`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args || {}),
    }
  );
  const startJson = await startRes.json();
  if (!startRes.ok) {
    throw new Error(`Apify API error ${startRes.status}: ${startJson?.error?.message || 'request failed'}`);
  }
  let run = startJson.data;
  let polls = 0;
  while (['READY', 'RUNNING'].includes(run.status) && polls < 3) {
    polls += 1;
    const pollRes = await fetch(`${API_BASE}/actor-runs/${run.id}?waitForFinish=60`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    run = (await pollRes.json()).data;
  }
  if (run.status !== 'SUCCEEDED') {
    throw new Error(`Actor run ${run.id} ended with status ${run.status}`);
  }
  const [outRes, itemsRes] = await Promise.all([
    fetch(`${API_BASE}/key-value-stores/${run.defaultKeyValueStoreId}/records/OUTPUT`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    fetch(`${API_BASE}/datasets/${run.defaultDatasetId}/items?limit=100`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  ]);
  const meta = outRes.ok ? await outRes.json() : { runId: run.id, status: run.status };
  const items = itemsRes.ok ? await itemsRes.json() : [];
  return {
    executionMode: 'apify_cloud',
    runId: run.id,
    meta,
    items,
  };
}

export async function handleJsonRpcMessage(msg, env = process.env) {
  if (!msg || typeof msg !== 'object') {
    return {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32600, message: 'Invalid Request' },
    };
  }

  const { id, method, params } = msg;

  // Notifications have no id and require no response
  if (id === undefined || id === null) {
    if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
      return null;
    }
    return null;
  }

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: params?.protocolVersion || PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          'Nagne B2A MCP v3.0 provides 5 live public pure-HTTP tools: Global B2B Buying Signals (7 ATS + DNS + SEC Form D + GLEIF + Clearbit logo/socials), Multi-ATS Career Site Jobs (7 ATS + domain auto-discovery), Pan-Asia Crypto Arbitrage & JVCEA Radar, Olive Young + Sasa HK K-Beauty, and Weverse Shop K-Pop FX. Direct remote Streamable-HTTP endpoints are also live at https://nagne--<actor>.apify.actor/mcp. Set APIFY_TOKEN for full Apify Cloud runs; omit APIFY_TOKEN for free live preview mode.',
      },
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        tools: NAGNE_TOOLS.map(({ actorSlug: _a, actorPageUrl: _u, ...publicTool }) => publicTool),
      },
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const toolArgs = params?.arguments || {};
    const tool = TOOLS_BY_NAME.get(toolName);
    if (!tool) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Unknown tool: ${toolName}` },
      };
    }

    try {
      const token = env.APIFY_TOKEN || '';
      const payload = token
        ? await callApifyActor(tool, toolArgs, token)
        : {
            executionMode: 'local_preview_plg',
            ...(await runLocalLivePreview(tool, { ...toolArgs, mode: 'preview' })),
          };

      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify(payload, null, 2),
            },
          ],
          structuredContent: payload,
          isError: false,
        },
      };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                error: err?.message || String(err),
                tool: tool.name,
                actorUrl: tool.actorPageUrl,
              }),
            },
          ],
          isError: true,
        },
      };
    }
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}

/**
 * Dual-framing stdio MCP server loop supporting both:
 * 1. Standard MCP newline-delimited JSON-RPC
 * 2. Content-Length LSP-style JSON-RPC framing
 */
export function startStdioServer() {
  let buffer = Buffer.alloc(0);
  let useContentLength = null;

  function writeMessage(obj) {
    const json = JSON.stringify(obj);
    if (useContentLength) {
      const body = Buffer.from(json, 'utf8');
      process.stdout.write(`Content-Length: ${body.length}\r\n\r\n`);
      process.stdout.write(body);
    } else {
      process.stdout.write(`${json}\n`);
    }
  }

  async function dispatch(raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      writeMessage({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
      return;
    }
    const resp = await handleJsonRpcMessage(parsed, process.env);
    if (resp) writeMessage(resp);
  }

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);

    while (buffer.length > 0) {
      const asAscii = buffer.toString('utf8', 0, Math.min(buffer.length, 32));
      if (useContentLength === null) {
        useContentLength = /^content-length:/i.test(asAscii.trimStart());
      }

      if (useContentLength) {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) break;
        const headerText = buffer.subarray(0, headerEnd).toString('utf8');
        const m = headerText.match(/content-length:\s*(\d+)/i);
        if (!m) {
          buffer = buffer.subarray(headerEnd + 4);
          continue;
        }
        const len = Number(m[1]);
        const msgStart = headerEnd + 4;
        if (buffer.length < msgStart + len) break;
        const body = buffer.subarray(msgStart, msgStart + len).toString('utf8');
        buffer = buffer.subarray(msgStart + len);
        dispatch(body);
      } else {
        const nl = buffer.indexOf('\n');
        if (nl === -1) break;
        const line = buffer.subarray(0, nl).toString('utf8').trim();
        buffer = buffer.subarray(nl + 1);
        if (line) dispatch(line);
      }
    }
  });

  process.stdin.resume();
}

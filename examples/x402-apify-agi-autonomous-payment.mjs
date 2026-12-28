// Autonomous AI Agent x402 USDC Settlement via Apify AGI (https://agi.apify.com)
// 1. Agent exchanges x402 Base USDC payment (>= $1.00 prepaid cap) at https://agi.apify.com for a scoped token.
// 2. Pass that token directly to any Nagne Server Actor (/mcp or /run) — zero human signup required!
const X402_PREPAID_TOKEN = process.env.APIFY_AGI_X402_TOKEN || process.env.APIFY_TOKEN;

const res = await fetch('https://nagne--b2b-buying-signals.apify.actor/mcp', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${X402_PREPAID_TOKEN}`,
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  },
  body: JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/call',
    params: {
      name: 'b2b_buying_signals',
      arguments: { domains: ['stripe.com', 'clay.com'], mode: 'full' },
    },
  }),
});
console.log(JSON.stringify(await res.json(), null, 2));

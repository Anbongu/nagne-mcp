// OpenAI Responses API + Zero-Install Nagne Remote MCP (/mcp)
// Requires: OPENAI_API_KEY and APIFY_TOKEN (or x402 prepaid token from https://agi.apify.com)
const res = await fetch('https://api.openai.com/v1/responses', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'gpt-4.1',
    tools: [
      {
        type: 'mcp',
        server_label: 'nagne_b2b_signals',
        server_url: 'https://nagne--b2b-buying-signals.apify.actor/mcp',
        headers: { Authorization: `Bearer ${process.env.APIFY_TOKEN}` },
        require_approval: 'never',
      },
    ],
    input: 'Score stripe.com, linear.app, and ramp.com buying signals and summarize hiring + SaaS stack.',
  }),
});
console.log(JSON.stringify(await res.json(), null, 2));

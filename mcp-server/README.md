# `@nagne/korea-mcp` v3.0.0

Zero-dependency MCP server (`stdio` + zero-install remote Streamable-HTTP `/mcp` endpoints) connecting **Claude Desktop, Claude Code, Cursor, Windsurf, Smithery, Glama, OpenAI Responses API, LangChain, CrewAI, Clay, and n8n** to Nagne's **5 live public Pure-HTTP market APIs**.

## 5 Live Public Tools

| Tool Name | Remote Cloud MCP Endpoint | Pricing (All-In PPE) | Core Data |
| --- | --- | --- | --- |
| `b2b_buying_signals` | `https://nagne--b2b-buying-signals.apify.actor/mcp` | `$6.00/1k` hits (`$0.00` no-hit) | DNS SaaS stack, 7-ATS hiring velocity, SEC Form D, GLEIF LEI, logoUrl & socials |
| `career_site_jobs` | `https://nagne--career-site-jobs-api.apify.actor/mcp` | `$3.50/1k` jobs | 7 ATS (GH/Lever/Ashby/SR/Workable/Recruitee/Breezy) + domain auto-discovery |
| `nagne_korea_kimchi_premium` | `https://nagne--nagne-korea-kimchi-premium.apify.actor/mcp` | `$2.00/1k` coins | KRW/TWD/THB crypto spreads + Japan JVCEA Greenlist flags |
| `nagne_oliveyoung_trends` | `https://nagne--nagne-oliveyoung-trends.apify.actor/mcp` | `$3.00/1k` SKUs | Olive Young Global + Hong Kong Sasa K-Beauty USD arbitrage |
| `nagne_weverse_shop` | `https://nagne--nagne-weverse-shop.apify.actor/mcp` | `$5.00/1k` items | Weverse K-Pop merch stock, pre-orders & USD vs KRW FX |

## Quickstart 1: Zero-Install Remote Cloud MCP (Recommended)

```bash
claude mcp add --transport http nagne-b2b https://nagne--b2b-buying-signals.apify.actor/mcp \
  --header "Authorization: Bearer YOUR_APIFY_TOKEN"
```

Or connect all 5 tools via Apify MCP Hub:
```text
https://mcp.apify.com/?actors=nagne/b2b-buying-signals,nagne/career-site-jobs-api,nagne/nagne-korea-kimchi-premium,nagne/nagne-oliveyoung-trends,nagne/nagne-weverse-shop
```

## Quickstart 2: Local `stdio` (Works With or Without `APIFY_TOKEN`)

```json
{
  "mcpServers": {
    "nagne": {
      "command": "npx",
      "args": ["-y", "@nagne/korea-mcp@3.0.0"],
      "env": { "APIFY_TOKEN": "" }
    }
  }
}
```
Omit `APIFY_TOKEN` for free live preview mode (up to 3 items, `$0.00`). Add `APIFY_TOKEN` (or an x402 USDC prepaid token from `https://agi.apify.com`) for full cloud runs.

Print ready-to-paste remote config:
```bash
npx -y @nagne/korea-mcp@3.0.0 --print-remote-config
```

## Links
- Apify Storefront: https://apify.com/nagne
- License: MIT

# Nagne MCP & OpenAPI 3.1 Suite (v3.0.0)

[![Anbongu/nagne-mcp MCP server](https://glama.ai/mcp/servers/Anbongu/nagne-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Anbongu/nagne-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-anbongu-nagne-mcp-7d45b3f8/badge.svg)](https://www.tensorblock.co/mcp/servers/github-anbongu-nagne-mcp-7d45b3f8)
[![Live Scanner](https://img.shields.io/badge/Live_Scanner-No_Signup_Free-2563eb)](https://anbongu.github.io/nagne-mcp/#scanner)
[![Apify Verified](https://img.shields.io/badge/Apify_Store-Verified_5%2F5_Live-10b981)](https://apify.com/nagne)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

Free **Live Browser B2B Domain & ATS Signal Scanner**, zero-install **Remote Cloud MCP (`/mcp`)**, **OpenAPI 3.1 specs**, **5 MIT n8n workflows**, and zero-dependency `stdio` MCP server for Nagne's 5 verified Pure-HTTP market APIs.

> **Try Live Right Now:** [**Open Free Browser Domain Scanner (No Signup)**](https://anbongu.github.io/nagne-mcp/#scanner) · [**1-Click Launch B2B Signals Trial (Apify Console)**](https://console.apify.com/create-task-from-example/bAaPJFVR7IHI8lQve) · [**1-Click Launch 7-ATS Jobs Feed**](https://console.apify.com/create-task-from-example/LGDf6PQgP1Bqfjui2)

## Quick Start (1-Click Apify Console & Zero-Install MCP)

1. **1-Click Pre-Filled Free 15-Record Trial (Fastest):**
   - [Launch `b2b-buying-signals` in Apify Console](https://console.apify.com/create-task-from-example/bAaPJFVR7IHI8lQve) (Clearbit-alt `logoUrl`, GLEIF LEI, SEC Form D, DNS SaaS & 7-ATS; Free Plan: 15 records/run; Paid & x402 Base USDC unlock bulk runs up to 500)
   - [Launch `career-site-jobs-api` in Apify Console](https://console.apify.com/create-task-from-example/LGDf6PQgP1Bqfjui2) (7-ATS jobs + domain auto-discovery)
   - [Browse 5 Ready-to-Import MIT n8n Workflows](./n8n/README.md)
2. **Test Any Domain Live With Zero Signup:**
   - [https://anbongu.github.io/nagne-mcp/#scanner](https://anbongu.github.io/nagne-mcp/#scanner) (browser CORS DoH + GLEIF + 4-ATS preview in 1–2s)
3. **Connect Claude Code / Cursor Directly to Remote Cloud MCP (`/mcp`):**
```bash
claude mcp add --transport http nagne-b2b-signals \
  https://nagne--b2b-buying-signals.apify.actor/mcp \
  --header "Authorization: Bearer YOUR_APIFY_TOKEN"
```
4. **Optional Local stdio Bridge (2-record sample when `APIFY_TOKEN` is omitted):**
```bash
npx -y github:Anbongu/nagne-mcp
```

## 5 Live Public APIs & Cloud MCP Endpoints

| API | 1-Click Console Trial | Cloud MCP (`streamable-http`) | OpenAPI 3.1 | Pricing (All-In PPE) |
| --- | --- | --- | --- | --- |
| **B2B Buying Signals, Clearbit Logo & LEI** | [Launch ↗](https://console.apify.com/create-task-from-example/bAaPJFVR7IHI8lQve) | `https://nagne--b2b-buying-signals.apify.actor/mcp` | `openapi/b2b-buying-signals.openapi.json` | `$6.00/1k` hits (`$0.00` no-hit) |
| **ATS Jobs Search & Career Site API (7-ATS)** | [Launch ↗](https://console.apify.com/create-task-from-example/LGDf6PQgP1Bqfjui2) | `https://nagne--career-site-jobs-api.apify.actor/mcp` | `openapi/career-site-jobs-api.openapi.json` | `$3.50/1k` jobs |
| **Kimchi Premium & Pan-Asia Crypto Arb** | [Launch ↗](https://console.apify.com/create-task-from-example/IqUiqxC0UBqK9eKQo) | `https://nagne--nagne-korea-kimchi-premium.apify.actor/mcp` | `openapi/nagne-korea-kimchi-premium.openapi.json` | `$2.00/1k` coins |
| **Olive Young & Sasa K-Beauty Arbitrage** | [Launch ↗](https://console.apify.com/create-task-from-example/0DjxT4pScAzXrXiLR) | `https://nagne--nagne-oliveyoung-trends.apify.actor/mcp` | `openapi/nagne-oliveyoung-trends.openapi.json` | `$3.00/1k` SKUs |
| **Weverse Shop K-Pop Merch & FX API** | [Launch ↗](https://console.apify.com/create-task-from-example/buhmUFPTYyYNQsYhK) | `https://nagne--nagne-weverse-shop.apify.actor/mcp` | `openapi/nagne-weverse-shop.openapi.json` | `$5.00/1k` items |

**API-Refugee Guides:** [Clearbit Logo Alt](https://anbongu.github.io/nagne-mcp/clearbit-logo-alternative/) · [OpenCorporates GLEIF LEI Alt](https://anbongu.github.io/nagne-mcp/opencorporates-gleif-lei-alternative/) · [Crunchbase SEC Form D Alt](https://anbongu.github.io/nagne-mcp/sec-form-d-crunchbase-alternative/) · [Clay Cost Calculator](https://anbongu.github.io/nagne-mcp/clay-waterfall-enrichment-calculator/) · [7-ATS Jobs API](https://anbongu.github.io/nagne-mcp/7-ats-jobs-api-greenhouse-ashby-workable/) · [n8n Workflows](https://anbongu.github.io/nagne-mcp/n8n-b2b-enrichment-workflows/)

**Verified 200-Company Live Benchmark (0 proxies, 0 LLMs):** `200/200` hits in `81.83s` (`1,479ms` median/domain), `157/200` live 7-ATS boards (`25,344` open jobs), `199/200` DNS-verified SaaS stacks, `168/200` Clearbit-replacement logos, `135/200` GLEIF LEIs (OpenCorporates alt), `129/200` SEC Form D filings (Crunchbase Basic alt), and **88.9%–96.1% savings vs native Clay waterfalls**.

## Glama MCP Directory & Online Inspector

Before installing `Anbongu/nagne-mcp`, you can view our [Glama MCP server listing](https://glama.ai/mcp/servers/Anbongu/nagne-mcp) to:
- browse all 5 tool definitions, output schemas, and annotations (`readOnlyHint`, `idempotentHint`) and check the quality score
- test the server interactively online using [MCP Inspector](https://glama.ai/mcp/inspector)

## IP & Architecture Notice

This public distribution repository contains **only** client connectors, OpenAPI 3.1 schemas, MCP manifests (`server.json`, `smithery.yaml`, `glama.json`), n8n workflows, and verified benchmark datasets. Backend collection pipelines run privately on [Apify Cloud](https://apify.com/nagne).

## Repository Contents
- `mcp-server/` — `@nagne/korea-mcp` v3.0.0 zero-dependency npm package (`stdio` + `--print-remote-config`)
- `docs/` — GitHub Pages Live Browser Domain Scanner, 6 SEO/AEO guide pages, 200-company explorer, `llms.txt`, `llms-full.txt`, `sitemap.xml`
- `n8n/` — [`n8n/README.md`](./n8n/README.md) + 5 ready-to-import MIT n8n workflows using `$env.APIFY_TOKEN`
- `openapi/` — 5 OpenAPI 3.1.0 specs ready for ChatGPT Custom GPT Actions, Clay HTTP API, Zapier, Make, and Dify
- `examples/` — Claude/Cursor/Windsurf JSON, OpenAI Responses Remote MCP, LangChain/CrewAI Python, Vercel AI SDK, and Apify AGI x402 USDC examples
- `benchmarks/` — 200-company live benchmark (`BENCHMARK_200_COMPANIES.json`)
- `assets/icons/` — 512×512 PNG icons for all 5 public Actors
- `.github/workflows/publish-mcp.yml` — Official MCP Registry (GitHub OIDC) & npm release workflow

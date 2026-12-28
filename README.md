# Nagne MCP & OpenAPI 3.1 Suite (v3.0.0)

[![Anbongu/nagne-mcp MCP server](https://glama.ai/mcp/servers/Anbongu/nagne-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Anbongu/nagne-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-anbongu-nagne-mcp-7d45b3f8/badge.svg)](https://www.tensorblock.co/mcp/servers/github-anbongu-nagne-mcp-7d45b3f8)
[![Live Showcase](https://img.shields.io/badge/Live_Showcase-200--Company_Benchmark-2563eb)](https://anbongu.github.io/nagne-mcp/)
[![Apify Verified](https://img.shields.io/badge/Apify_Store-Verified_5%2F5_Live-10b981)](https://apify.com/nagne)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

Zero-install **Remote Cloud MCP (`/mcp`)**, **OpenAPI 3.1 specs** (ChatGPT Custom GPT Actions, Clay, Zapier, Make), **n8n Verified Creator workflows**, and zero-dependency `stdio` MCP server for Nagne's 5 verified Pure-HTTP market APIs.

> **1-Click Free 15-Record Live Trial (Apify Cloud):** [B2B Buying Signals (Clearbit / GLEIF / Form D)](https://apify.com/nagne/b2b-buying-signals) · [7-ATS Career Site Jobs Scraper API](https://apify.com/nagne/career-site-jobs-api) · [Interactive Explorer & Savings Calculator](https://anbongu.github.io/nagne-mcp/)

## Quick Start (Apify Cloud & Zero-Install MCP)

1. **Run Free 15-Record Trial on Apify Store (Recommended):**
   - [Run `b2b-buying-signals` on Apify Console](https://console.apify.com/actors/rfifkCbHIXlP0sV4j/input) (up to 15 records/run on Free Plan; Paid Plans & x402 Base USDC unlock full bulk runs up to 500 records)
   - [Run `career-site-jobs-api` on Apify Console](https://console.apify.com/actors/Pgz5YS4mCk2vXtC58/input)
2. **Connect Claude Code / Cursor Directly to Remote Cloud MCP (`/mcp`):**
```bash
claude mcp add --transport http nagne-b2b-signals \
  https://nagne--b2b-buying-signals.apify.actor/mcp \
  --header "Authorization: Bearer YOUR_APIFY_TOKEN"
```
3. **Optional Local stdio Bridge (2-record sample when `APIFY_TOKEN` is omitted):**
```bash
npx -y github:Anbongu/nagne-mcp
```

## 5 Live Public APIs & Cloud MCP Endpoints

| API | Apify Store | Cloud MCP (`streamable-http`) | OpenAPI 3.1 | Pricing (All-In PPE) |
| --- | --- | --- | --- | --- |
| **B2B Buying Signals, Clearbit Logo & LEI** | [apify.com/nagne/b2b-buying-signals](https://apify.com/nagne/b2b-buying-signals) | `https://nagne--b2b-buying-signals.apify.actor/mcp` | `openapi/b2b-buying-signals.openapi.json` | `$6.00/1k` hits (`$0.00` no-hit) |
| **ATS Jobs Search & Career Site API (7-ATS)** | [apify.com/nagne/career-site-jobs-api](https://apify.com/nagne/career-site-jobs-api) | `https://nagne--career-site-jobs-api.apify.actor/mcp` | `openapi/career-site-jobs-api.openapi.json` | `$3.50/1k` jobs |
| **Kimchi Premium & Pan-Asia Crypto Arb** | [apify.com/nagne/nagne-korea-kimchi-premium](https://apify.com/nagne/nagne-korea-kimchi-premium) | `https://nagne--nagne-korea-kimchi-premium.apify.actor/mcp` | `openapi/nagne-korea-kimchi-premium.openapi.json` | `$2.00/1k` coins |
| **Olive Young & Sasa K-Beauty Arbitrage** | [apify.com/nagne/nagne-oliveyoung-trends](https://apify.com/nagne/nagne-oliveyoung-trends) | `https://nagne--nagne-oliveyoung-trends.apify.actor/mcp` | `openapi/nagne-oliveyoung-trends.openapi.json` | `$3.00/1k` SKUs |
| **Weverse Shop K-Pop Merch & FX API** | [apify.com/nagne/nagne-weverse-shop](https://apify.com/nagne/nagne-weverse-shop) | `https://nagne--nagne-weverse-shop.apify.actor/mcp` | `openapi/nagne-weverse-shop.openapi.json` | `$5.00/1k` items |

**Verified 200-Company Live Benchmark (0 proxies, 0 LLMs):** `200/200` hits in `81.83s` (`1,479ms` median/domain), `157/200` live 7-ATS boards (`25,344` open jobs), `199/200` DNS-verified SaaS stacks, `168/200` Clearbit-replacement logos, `135/200` GLEIF LEIs (OpenCorporates alt), `129/200` SEC Form D filings (Crunchbase Basic alt), and **88.9%–96.1% savings vs native Clay waterfalls**.

## Glama MCP Directory & Online Inspector

Before installing `Anbongu/nagne-mcp`, you can view our [Glama MCP server listing](https://glama.ai/mcp/servers/Anbongu/nagne-mcp) to:
- browse all 5 tool definitions, output schemas, and annotations (`readOnlyHint`, `idempotentHint`) and check the quality score
- test the server interactively online using [MCP Inspector](https://glama.ai/mcp/inspector)

## IP & Architecture Notice

This public distribution repository contains **only** client connectors, OpenAPI 3.1 schemas, MCP manifests (`server.json`, `smithery.yaml`, `glama.json`), n8n workflows, and verified benchmark datasets. Backend collection pipelines run privately on [Apify Cloud](https://apify.com/nagne).

## Repository Contents
- `mcp-server/` — `@nagne/korea-mcp` v3.0.0 zero-dependency npm package (`stdio` + `--print-remote-config`)
- `docs/` — GitHub Pages interactive showcase, 200-company explorer, Clay savings calculator, `llms.txt`, `llms-full.txt`, `sitemap.xml`
- `openapi/` — 5 OpenAPI 3.1.0 specs ready for ChatGPT Custom GPT Actions, Clay HTTP API, Zapier, Make, and Dify
- `examples/` — Claude/Cursor/Windsurf JSON, OpenAI Responses Remote MCP, LangChain/CrewAI Python, Vercel AI SDK, and Apify AGI x402 USDC examples
- `n8n/` — 5 ready-to-import n8n workflows using `$env.APIFY_TOKEN`
- `benchmarks/` — 200-company live benchmark (`BENCHMARK_200_COMPANIES.json`)
- `assets/icons/` — 512×512 PNG icons for all 5 public Actors
- `.github/workflows/publish-mcp.yml` — Official MCP Registry (GitHub OIDC) & npm release workflow

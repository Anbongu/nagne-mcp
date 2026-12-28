# 5 Free MIT n8n Workflows (Zero Browsers, Zero Proxies, `$0.00` on Dead Domains)

Ready-to-import n8n templates powered by Pure-HTTP + DNS endpoints. Test any company domain **live with zero signup** first: **[Open Live Browser Domain & ATS Signal Scanner](https://anbongu.github.io/nagne-mcp/#scanner)**

## 30-Second Import Guide

1. Open any workflow JSON below and click **Raw** → **Save** (or copy JSON).
2. In n8n: **Workflows → Import from File** (or paste directly onto the canvas).
3. Add `APIFY_TOKEN` in **Settings → Variables** (or switch the HTTP Request node to Header Auth: `Authorization: Bearer YOUR_APIFY_TOKEN`).
4. Run a manual test! Apify Free Plan includes **15 live records/run** for evaluation (`$0.00` on dead/invalid/no-hit domains, plus built-in 24-hour `idempotencyKey` dedupe).

## Included Workflows (MIT License)

| Workflow JSON | Node Pipeline Summary | Pricing (All-In PPE) | 1-Click Apify Console Trial |
| --- | --- | --- | --- |
| [`b2b-buying-signals-clay-slack-alert.json`](./b2b-buying-signals-clay-slack-alert.json) | Schedule → DNS SaaS + 7-ATS + Logo + LEI + Form D HTTP node → IF score ≥ 60 → Slack/Clay alert | `$6.00/1k` hits (`$4.20` Gold, `$0` no-hit) | [Launch Pre-Filled Trial ↗](https://console.apify.com/create-task-from-example/bAaPJFVR7IHI8lQve) |
| [`multi-ats-ai-jobs-radar.json`](./multi-ats-ai-jobs-radar.json) | Schedule → 7-ATS auto-discovery (GH, Ashby, Lever, SR, Workable, Recruitee, BreezyHR) → Filter AI/GTM → Alert | `$3.50/1k` valid jobs (`$2.45` Gold) | [Launch Pre-Filled Trial ↗](https://console.apify.com/create-task-from-example/LGDf6PQgP1Bqfjui2) |
| [`oliveyoung-kbeauty-discount-radar.json`](./oliveyoung-kbeauty-discount-radar.json) | Schedule → Olive Young Global vs Hong Kong Sasa HK arbitrage → High-discount alert | `$3.00/1k` SKUs (`$2.10` Gold) | [Launch Pre-Filled Trial ↗](https://console.apify.com/create-task-from-example/0DjxT4pScAzXrXiLR) |
| [`pan-asia-crypto-arbitrage-radar.json`](./pan-asia-crypto-arbitrage-radar.json) | Schedule → Upbit/Bithumb KRW + Taiwan/Thailand + JVCEA vs 4 USD oracles → Spread alert | `$2.00/1k` coins (`$1.40` Gold) | [Launch Pre-Filled Trial ↗](https://console.apify.com/create-task-from-example/IqUiqxC0UBqK9eKQo) |
| [`weverse-fx-restock-alert.json`](./weverse-fx-restock-alert.json) | Schedule → Weverse K-Pop stock + USD vs KRW storefront FX comparison → Restock ping | `$5.00/1k` items (`$3.50` Gold) | [Launch Pre-Filled Trial ↗](https://console.apify.com/create-task-from-example/buhmUFPTYyYNQsYhK) |

## Cost Comparison (per 1,000 Companies Enriched)

- **Typical multi-module n8n + Apify stacks:** `$140 – $260 / 1,000`
- **Native Clay waterfall / Claygent:** `$54 – $154 / 1,000`
- **Nagne Single Pure-HTTP Call:** **`$6.00 / 1,000` Free (`$4.20 / 1,000` Gold)**, `$0.00` on dead/no-hit domains

More guides: [Live Browser Scanner](https://anbongu.github.io/nagne-mcp/#scanner) · [Clay Savings Calculator](https://anbongu.github.io/nagne-mcp/clay-waterfall-enrichment-calculator/) · [n8n Workflows Guide](https://anbongu.github.io/nagne-mcp/n8n-b2b-enrichment-workflows/)

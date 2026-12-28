const COMMON_OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    executionMode: {
      type: 'string',
      description: 'Execution backend used: apify_cloud (when APIFY_TOKEN is set) or local_preview_plg ($0 preview).',
    },
    meta: {
      type: 'object',
      description: 'Run metadata including status, queryMatchedTotal, returnedCount, chargedCostUsd, and agent_instruction.',
    },
    items: {
      type: 'array',
      description: 'Flat normalized JSON records matching the Actor dataset schema.',
      items: { type: 'object' },
    },
  },
  required: ['executionMode', 'meta', 'items'],
};

function makeAnnotations(title) {
  return {
    title,
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: true,
  };
}

export const NAGNE_TOOLS = [
  {
    name: 'b2b_buying_signals',
    actorSlug: 'nagne~b2b-buying-signals',
    actorPageUrl: 'https://apify.com/nagne/b2b-buying-signals',
    title: 'B2B Company Buying Signals — Hiring, Tech Stack & Funding API',
    description:
      "Enriches B2B company domains into flat JSON buying-intent signals combining DNS TXT/MX verified SaaS stacks, live 7-ATS hiring velocity (Greenhouse, Lever, Ashby, SmartRecruiters, Workable, Recruitee, BreezyHR) with /careers auto-discovery, SEC EDGAR Form D funding, GLEIF LEI registry status (OpenCorporates alt), Clearbit-replacement logoUrl + LinkedIn/GitHub/X links, and a 0-100 buyingSignalScore. Runs Pure HTTP + DNS in <4s median per batch with native Cloud MCP (/mcp) and OpenAPI 3.1. USE WHEN: enriching Clay tables, prioritizing outbound SDR lists, scoring ICP accounts, or replacing Clearbit/OpenCorporates/Crunchbase basics. DO NOT USE WHEN: scraping personal LinkedIn profiles or private emails. All-in Pay-Per-Event pricing is $6.00/1,000 hit companies ($0.006/hit); empty/no-hit/error = $0.00; x402 USDC ready.",
    annotations: makeAnnotations('B2B Company Buying Signals'),
    outputSchema: COMMON_OUTPUT_SCHEMA,
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['full', 'preview'], default: 'full', description: 'full (default, billed per hit company when APIFY_TOKEN is set) or preview ($0 3-company demo).' },
        domains: { type: 'array', items: { type: 'string' }, description: 'Company domains or URLs to enrich (e.g. ["stripe.com", "linear.app", "ramp.com"]).' },
        domain: { type: 'string', description: 'Single company domain for 1-row Clay lookup (e.g. "clay.com").' },
        minSignalScore: { type: 'integer', minimum: 0, maximum: 100, default: 0, description: 'Filter output to companies scoring at or above this 0-100 buyingSignalScore.' },
        includeSecSignals: { type: 'boolean', default: true, description: 'Include US SEC EDGAR ticker/CIK match and Form D funding filings (Crunchbase alt).' },
        includeGleif: { type: 'boolean', default: true, description: 'Include GLEIF LEI legal entity name, reg number, creation date, HQ, and status (OpenCorporates alt).' },
        includeWebsiteProbe: { type: 'boolean', default: true, description: 'Extract homepage logoUrl, LinkedIn/GitHub/X links, ad pixels, and /careers ATS links.' },
        maxItems: { type: 'integer', minimum: 1, maximum: 250, default: 10, description: 'Maximum number of company domains to return (1-250).' },
        idempotencyKey: { type: 'string', description: 'Optional 24-hour dedupe key preventing duplicate PPE billing on retries.' },
      },
    },
  },
  {
    name: 'career_site_jobs',
    actorSlug: 'nagne~career-site-jobs-api',
    actorPageUrl: 'https://apify.com/nagne/career-site-jobs-api',
    title: 'Career Site & Multi-ATS Job Listings API',
    description:
      "Aggregates live job listings from 7 official public ATS platforms (Greenhouse, Lever, Ashby, SmartRecruiters, Workable, Recruitee, BreezyHR) with automatic career-board discovery from raw company domains into flat normalized JSON with USD-converted salaries, remote flags, posting age, techKeywords, and direct applyUrls. Runs Pure HTTP in under 4 seconds median with native Cloud MCP (/mcp), OpenAPI 3.1, and drop-in aliases (companies, domains, boardUrls, startUrls, keywords, query, location, maxItems, resultsLimit, postedWithinDays). USE WHEN: building recruiting pipelines, monitoring competitor hiring surges, or tracking AI/remote roles with USD pay. DO NOT USE WHEN: scraping login-gated LinkedIn pages. All-in PPE pricing: $3.50/1,000 valid job records ($0.0035/job); empty/invalid = $0.00; x402 USDC ready.",
    annotations: makeAnnotations('Career Site Multi-ATS Jobs'),
    outputSchema: COMMON_OUTPUT_SCHEMA,
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['full', 'preview'], default: 'full', description: 'full (default, billed per valid job record) or preview ($0 3-job demo).' },
        companies: { type: 'array', items: { type: 'string' }, description: 'Company names, domains, or provider:slug entries across 7 ATS (e.g. ["stripe", "ashby:linear", "workable:skroutz"]).' },
        domains: { type: 'array', items: { type: 'string' }, description: 'Raw company domains for Auto-Discovery across /, /careers, /jobs and all 7 ATS APIs.' },
        domain: { type: 'string', description: 'Single company domain for 1-row Auto-Discovery lookup.' },
        boardUrls: { type: 'array', items: { type: 'string' }, description: 'Direct Greenhouse, Ashby, Lever, SmartRecruiters, Workable, Recruitee, or BreezyHR URLs.' },
        startUrls: { type: 'array', items: { type: 'string' }, description: 'Drop-in alias accepting career board URL strings.' },
        atsProviders: { type: 'array', items: { type: 'string' }, description: 'Filter to specific providers: greenhouse, ashby, lever, smartrecruiters, workable, recruitee, breezy.' },
        query: { type: 'string', description: 'Substring search across job title, department, description, and techKeywords.' },
        keywords: { type: 'array', items: { type: 'string' }, description: 'OR-matched keyword list (e.g. ["LLM", "Rust", "Clay"]).' },
        location: { type: 'string', description: 'Case-insensitive substring filter on job location.' },
        remoteOnly: { type: 'boolean', default: false, description: 'Return only remote-friendly roles.' },
        postedWithinDays: { type: 'integer', minimum: 0, maximum: 365, default: 0, description: 'Keep only roles posted within the last N days (0 disables filter).' },
        minSalaryUsd: { type: 'integer', minimum: 0, maximum: 2000000, default: 0, description: 'Minimum disclosed annual salary converted to USD.' },
        maxItems: { type: 'integer', minimum: 1, maximum: 500, default: 10, description: 'Maximum job listings returned (1-500).' },
        resultsLimit: { type: 'integer', minimum: 1, maximum: 500, description: 'Drop-in alias for maxItems.' },
        idempotencyKey: { type: 'string', description: 'Optional 24-hour dedupe key preventing duplicate PPE billing on retries.' },
      },
    },
  },
  {
    name: 'nagne_korea_kimchi_premium',
    actorSlug: 'nagne~nagne-korea-kimchi-premium',
    actorPageUrl: 'https://apify.com/nagne/nagne-korea-kimchi-premium',
    title: 'Nagne Pan-Asia Crypto Arbitrage & JVCEA Radar API',
    description:
      "Tracks live 4-country Asian crypto arbitrage across Korea (Upbit, Bithumb KRW), Taiwan (MAX, BitoPro TWD), Thailand (Bitkub THB), and Japan JVCEA Greenlist fast-track regulatory flags vs 4 global USD spot oracles (Coinbase, Kraken, OKX, KuCoin) with ticker-collision guards and bestAsianArbRoute. Runs Pure HTTP in under 4 seconds median with dual-mode Standby HTTP support and 24-hour idempotency dedupe. USE WHEN: monitoring Kimchi, Taiwan, or Thai crypto premiums, Upbit-Bithumb spreads, JVCEA greenlisted tokens, or exchange warning alerts. DO NOT USE WHEN: executing trades, accessing private exchange balances, or streaming sub-second orderbook ticks. All-in Pay-Per-Event pricing is $2.00/1,000 coins ($0.002/coin) or $0.01/market_summary (isPPEPlatformUsagePaidByUser: false); empty and invalid calls cost $0.00; MCP and x402 USDC ready.",
    annotations: makeAnnotations('Pan-Asia Crypto Arbitrage'),
    outputSchema: COMMON_OUTPUT_SCHEMA,
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['full', 'preview'], default: 'full', description: 'full (default, billed per coin) or preview ($0 3-coin demo).' },
        action: { type: 'string', enum: ['arbitrage_scan', 'market_summary'], default: 'arbitrage_scan', description: 'arbitrage_scan for per-coin spreads or market_summary for 1-row macro snapshot.' },
        symbols: { type: 'array', items: { type: 'string' }, description: 'Optional ticker symbols (e.g. ["BTC", "ETH", "XRP", "SOL"]).' },
        sortBy: { type: 'string', enum: ['volume_desc', 'kimchi_premium_desc', 'kimchi_premium_asc', 'domestic_spread_desc', 'twd_premium_desc', 'thb_premium_desc', 'asian_spread_desc', 'change_24h_desc'], default: 'volume_desc', description: 'Ranking sort order for returned coins.' },
        minKimchiPremiumPct: { type: 'number', description: 'Minimum Korean Kimchi Premium percentage filter.' },
        maxKimchiPremiumPct: { type: 'number', description: 'Maximum Korean Kimchi Premium percentage filter.' },
        minDomesticSpreadPct: { type: 'number', minimum: 0, default: 0, description: 'Minimum |Upbit - Bithumb| spread percentage.' },
        minVolumeUsd24h: { type: 'number', minimum: 0, default: 0, description: 'Minimum combined Korean 24h USD trading volume.' },
        onlyDualDomestic: { type: 'boolean', default: false, description: 'Restrict to coins listed on both Upbit and Bithumb KRW markets.' },
        onlyGlobalMatched: { type: 'boolean', default: true, description: 'Exclude KRW-only or ticker-collision mismatches.' },
        onlyWithAlerts: { type: 'boolean', default: false, description: 'Restrict to coins carrying Upbit warning/caution alerts.' },
        onlyJvceaGreenlisted: { type: 'boolean', default: false, description: 'Restrict to assets on Japan JVCEA fast-track Greenlist.' },
        onlyPanAsiaMultiListed: { type: 'boolean', default: false, description: 'Restrict to assets traded in Korea plus Taiwan or Thailand.' },
        maxItems: { type: 'integer', minimum: 1, maximum: 310, default: 10, description: 'Maximum coins returned (1-310).' },
        idempotencyKey: { type: 'string', description: 'Optional 24-hour dedupe key preventing duplicate PPE billing on retries.' },
      },
    },
  },
  {
    name: 'nagne_oliveyoung_trends',
    actorSlug: 'nagne~nagne-oliveyoung-trends',
    actorPageUrl: 'https://apify.com/nagne/nagne-oliveyoung-trends',
    title: 'Nagne Olive Young & Sasa HK K-Beauty Arbitrage API',
    description:
      "Extracts live Olive Young Global K-Beauty best-seller rankings across 15 categories in English and USD with discounts, ratings, review counts, stock quantities, and cross-border price comparison against Hong Kong Sasa Global (sasa.com) including cheaperAsianStore and crossBorderSavingsUsd. Runs Pure HTTP in under 4 seconds median with dual-mode Standby HTTP support and 24-hour idempotency dedupe. USE WHEN: sourcing K-Beauty winners for TikTok Shop or Amazon, comparing Korea vs Hong Kong beauty margins, or tracking sasa_kbeauty_deals. DO NOT USE WHEN: scraping logged-in retail accounts or private customer reviews. All-in Pay-Per-Event pricing is $3.00/1,000 products ($0.003/SKU) or $0.005/list_categories (isPPEPlatformUsagePaidByUser: false); empty and invalid calls cost $0.00; MCP and x402 USDC ready.",
    annotations: makeAnnotations('Olive Young & Sasa K-Beauty'),
    outputSchema: COMMON_OUTPUT_SCHEMA,
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['full', 'preview'], default: 'full', description: 'full (default, billed per product) or preview ($0 3-item demo).' },
        action: { type: 'string', enum: ['products', 'sasa_kbeauty_deals', 'list_categories'], default: 'products', description: 'products (Olive Young + optional Sasa HK), sasa_kbeauty_deals, or list_categories.' },
        categories: { type: 'array', items: { type: 'string' }, description: 'Olive Young category slugs (e.g. ["skincare", "suncare", "face_masks"]).' },
        category: { type: 'string', default: 'ALL', description: 'Single fallback category slug when categories is empty.' },
        includeSasaComparison: { type: 'boolean', default: true, description: 'Cross-check Olive Young SKUs against Hong Kong Sasa Global in USD.' },
        brandFilter: { type: 'string', default: '', description: 'Case-insensitive brand substring filter.' },
        keyword: { type: 'string', default: '', description: 'Case-insensitive keyword filter on product title or brand.' },
        minDiscountPct: { type: 'number', minimum: 0, maximum: 90, default: 0, description: 'Minimum discount percentage.' },
        maxPriceUsd: { type: 'number', minimum: 0, default: 0, description: 'Optional ceiling for salePriceUsd (0 disables filter).' },
        minRating: { type: 'number', minimum: 0, maximum: 5, default: 0, description: 'Minimum average rating (0-5).' },
        minReviews: { type: 'integer', minimum: 0, default: 0, description: 'Minimum review count.' },
        excludeSoldOut: { type: 'boolean', default: false, description: 'Exclude sold-out SKUs when true.' },
        maxItems: { type: 'integer', minimum: 1, maximum: 200, default: 10, description: 'Maximum products returned (1-200).' },
        idempotencyKey: { type: 'string', description: 'Optional 24-hour dedupe key preventing duplicate PPE billing on retries.' },
      },
    },
  },
  {
    name: 'nagne_weverse_shop',
    actorSlug: 'nagne~nagne-weverse-shop',
    actorPageUrl: 'https://apify.com/nagne/nagne-weverse-shop',
    title: 'Nagne Weverse Shop K-Pop Merch & FX API',
    description:
      "Extracts live Weverse Shop K-Pop merch, albums, pre-order drops, SALE/SOLD_OUT stock status, and actionable USD vs KRW storefront FX arbitrage (usdVsKrwPremiumPct, cheaperStorefront, savingsUsd) across 160+ artists including BTS, SEVENTEEN, BLACKPINK, TXT, and ENHYPEN. Runs Pure HTTP in under 5 seconds median with multi-artist batching, dual-mode Standby HTTP support, and 24-hour idempotency dedupe. USE WHEN: monitoring K-Pop merch restocks, comparing KRW vs USD checkout prices, or feeding AI shopping and reseller agents. DO NOT USE WHEN: automating checkout purchases or accessing private fan memberships. All-in Pay-Per-Event pricing is $5.00/1,000 products ($0.005/record) or $0.01/artist directory (isPPEPlatformUsagePaidByUser: false); empty and invalid calls cost $0.00; MCP and x402 USDC ready.",
    annotations: makeAnnotations('Weverse Shop K-Pop & FX'),
    outputSchema: COMMON_OUTPUT_SCHEMA,
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['full', 'preview'], default: 'full', description: 'full (default, billed per product) or preview ($0 3-item demo).' },
        action: { type: 'string', enum: ['products', 'list_artists'], default: 'products', description: 'products for merch listings or list_artists for 160+ artist directory.' },
        artists: { type: 'array', items: { type: 'string' }, description: 'Artist names or aliases (e.g. ["BTS", "SEVENTEEN", "SKZ"]).' },
        artist: { type: 'string', description: 'Single artist fallback (e.g. "BTS").' },
        currency: { type: 'string', enum: ['USD', 'KRW'], default: 'USD', description: 'Primary storefront currency.' },
        category: { type: 'string', enum: ['ALL', 'NEW', 'ALBUM', 'MERCH'], default: 'NEW', description: 'Storefront category filter.' },
        inStockOnly: { type: 'boolean', default: false, description: 'Exclude SOLD_OUT and TO_BE_SOLD items.' },
        preOrderOnly: { type: 'boolean', default: false, description: 'Return only pre-order products.' },
        keyword: { type: 'string', default: '', description: 'Substring filter on product title or artist.' },
        includeKrwComparison: { type: 'boolean', default: true, description: 'Cross-fetch KRW storefront for FX arbitrage comparison.' },
        maxItems: { type: 'integer', minimum: 1, maximum: 100, default: 10, description: 'Maximum product records returned (1-100).' },
        idempotencyKey: { type: 'string', description: 'Optional 24-hour dedupe key preventing duplicate PPE billing on retries.' },
      },
    },
  },
];

export const TOOLS_BY_NAME = new Map(NAGNE_TOOLS.map((t) => [t.name, t]));

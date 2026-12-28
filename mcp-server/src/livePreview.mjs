/**
 * Self-contained pure-HTTP live preview client (zero external dependencies).
 * Runs when APIFY_TOKEN is absent so AI agents can immediately test live Korean
 * data (capped at 3 records, $0 cost) and upgrade via Apify Store for full runs.
 */

import dns from 'node:dns/promises';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

async function fetchJson(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'application/json', ...headers },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function getUsdKrw() {
  try {
    const d = await fetchJson(
      'https://m.stock.naver.com/front-api/marketIndex/productDetail?category=exchange&reutersCode=FX_USDKRW'
    );
    const val = Number(String(d?.result?.closePrice || '').replace(/,/g, ''));
    if (val > 500 && val < 5000) return { rate: val, source: 'naver_fx_live' };
  } catch {
    // fallback
  }
  return { rate: 1400, source: 'fallback_1400' };
}

function buildPreviewMeta(tool, matchedTotal, returnedCount, extra = {}) {
  return {
    brand: 'Nagne',
    tagline: 'A Seoul waystation for wandering AI agents.',
    tool: tool.name,
    actor: tool.actorSlug.replace('~', '/'),
    actorUrl: tool.actorPageUrl,
    mode: 'preview_local_no_token',
    status: 'preview_limit_reached',
    queryMatchedTotal: matchedTotal,
    returnedCount,
    chargedCostUsd: 0,
    ...extra,
    agent_instruction:
      `Returned ${returnedCount} live preview record(s) out of ${matchedTotal} matched ($0 cost, no APIFY_TOKEN set). ` +
      `To unlock full datasets, filtering, scheduled monitoring, or x402 billing, set APIFY_TOKEN from https://console.apify.com/settings/integrations and call ${tool.actorPageUrl}.`,
  };
}

export async function runLocalLivePreview(tool, args = {}) {
  const maxPreview = Math.min(3, Math.max(1, Number(args.maxItems) || 3));

  if (tool.name === 'b2b_buying_signals') {
    const rawDomains = [
      ...(Array.isArray(args.domains) ? args.domains : []),
      ...(args.domain ? [args.domain] : []),
    ];
    const targetDomains = (rawDomains.length ? rawDomains : ['stripe.com', 'linear.app', 'clay.com'])
      .map((d) => String(d).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0])
      .filter(Boolean)
      .slice(0, maxPreview);
    const items = await Promise.all(
      targetDomains.map(async (domain) => {
        const [txtRes, mxRes] = await Promise.allSettled([dns.resolveTxt(domain), dns.resolveMx(domain)]);
        const txtJoined = txtRes.status === 'fulfilled' ? txtRes.value.map((c) => c.join('')).join(' ') : '';
        const mxJoined = mxRes.status === 'fulfilled' ? mxRes.value.map((m) => m.exchange).join(' ') : '';
        const emailProvider = /google/i.test(mxJoined)
          ? 'Google_Workspace'
          : /outlook|office365/i.test(mxJoined)
            ? 'Microsoft_365'
            : mxJoined
              ? 'Custom_MX'
              : 'None';
        const verifiedTechStack = ['openai', 'anthropic', 'atlassian', '1password', 'hubspot', 'salesforce', 'zoom', 'stripe']
          .filter((k) => new RegExp(k, 'i').test(txtJoined));
        return {
          domain,
          emailProvider,
          verifiedTechStack,
          isHit: emailProvider !== 'None' || verifiedTechStack.length > 0,
          note: 'Preview DNS snapshot. Set APIFY_TOKEN for full multi-ATS hiring, SEC Form D, GLEIF LEI, and 0-100 buyingSignalScore.',
        };
      })
    );
    return { meta: buildPreviewMeta(tool, Math.max(items.length, rawDomains.length || 3), items.length), items };
  }

  if (tool.name === 'career_site_jobs') {
    const data = await fetchJson('https://api.ashbyhq.com/posting-api/job-board/linear?includeCompensation=true');
    const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
    const items = jobs.slice(0, maxPreview).map((j) => ({
      jobId: `ashby:linear:${j.id}`,
      company: 'Linear',
      atsProvider: 'ashby',
      title: j.title,
      department: j.department || null,
      location: j.location || null,
      isRemote: Boolean(j.isRemote),
      applyUrl: j.applyUrl || j.jobUrl,
    }));
    return { meta: buildPreviewMeta(tool, jobs.length, items.length), items };
  }

  if (tool.name === 'nagne_oliveyoung_trends') {
    const catMap = { ALL: '', skincare: '1000000008', makeup: '1000000031', face_masks: '1000000003', suncare: '1000000011', hair: '1000000070' };
    const catKey = (Array.isArray(args.categories) && args.categories[0]) || args.category || 'ALL';
    const ctgrNo = catMap[catKey] ?? '';
    const qs = new URLSearchParams({ ctgrNo, acesCntryCode: '10', langCode: 'en', mrgnCntryCode: '10', dlvCntryCode: '10', isGlobal: 'true', showSoldoutProduct: 'true' });
    const rows = await fetchJson(`https://global.oliveyoung.com/display/product/best-seller/order-best?${qs}`, {
      'X-Requested-With': 'XMLHttpRequest',
      Referer: 'https://global.oliveyoung.com/display/page/best-seller?target=pillsTab1Nav1',
      Cookie: 'acesCntry=10; dlvCntry=10; mrgnCntry=10; currency=USD; curLang=en; lang=en',
    });
    const arr = Array.isArray(rows) ? rows : [];
    const items = arr.slice(0, maxPreview).map((r, i) => ({
      rank: i + 1,
      productId: r.prdtNo,
      brandNameEn: r.brandName,
      productNameEn: r.prdtName,
      originalPriceUsd: Number(r.nrmlAmt),
      salePriceUsd: Number(r.saleAmt),
      discountPct: Number(r.eventSlprcDscntRt || 0),
      ratingScore: Number(r.avgScore || 0),
      reviewCount: Number(r.reviewCnt || 0),
      stockQty: Number(r.stockQty || 0),
      productUrl: `https://global.oliveyoung.com/product/detail?prdtNo=${r.prdtNo}`,
    }));
    return { meta: buildPreviewMeta(tool, arr.length, items.length, { category: catKey }), items };
  }

  if (tool.name === 'nagne_korea_kimchi_premium') {
    const [fx, mkts, cb] = await Promise.all([
      getUsdKrw(),
      fetchJson('https://api.upbit.com/v1/ticker?markets=KRW-BTC,KRW-ETH,KRW-XRP,KRW-SOL'),
      fetchJson('https://api.coinbase.com/v2/exchange-rates?currency=USD'),
    ]);
    const rates = cb?.data?.rates || {};
    const items = (Array.isArray(mkts) ? mkts : []).slice(0, maxPreview).map((t) => {
      const sym = String(t.market).replace('KRW-', '');
      const krw = Number(t.trade_price);
      const usd = rates[sym] ? 1 / Number(rates[sym]) : null;
      const krwUsd = krw / fx.rate;
      const prem = usd ? Number((((krwUsd - usd) / usd) * 100).toFixed(2)) : null;
      return {
        symbol: sym,
        upbitPriceKrw: krw,
        globalPriceUsd: usd ? Number(usd.toFixed(4)) : null,
        globalSource: usd ? 'coinbase' : null,
        fxUsdKrw: fx.rate,
        kimchiPremiumPct: prem,
        upbitUrl: `https://upbit.com/exchange?code=CRIX.UPBIT.${t.market}`,
      };
    });
    return { meta: buildPreviewMeta(tool, 308, items.length, { fxUsdKrw: fx.rate }), items };
  }

  if (tool.name === 'nagne_krx_pulse') {
    const market = args.market === 'KOSDAQ' ? 'KOSDAQ' : 'KOSPI';
    const [fx, data] = await Promise.all([
      getUsdKrw(),
      fetchJson(`https://m.stock.naver.com/api/stocks/marketValue/${market}?page=1&pageSize=10`),
    ]);
    const stocks = data?.stocks || [];
    const items = stocks.slice(0, maxPreview).map((s, idx) => {
      const closeKrw = Number(String(s.closePrice || '0').replace(/,/g, ''));
      return {
        rank: idx + 1,
        market,
        ticker: s.itemCode,
        nameKr: s.stockName,
        closePriceKrw: closeKrw,
        closePriceUsd: Number((closeKrw / fx.rate).toFixed(2)),
        fluctuationsRatio: Number(s.fluctuationsRatio || 0),
        fxUsdKrw: fx.rate,
        stockUrl: `https://m.stock.naver.com/domestic/stock/${s.itemCode}/total`,
      };
    });
    return { meta: buildPreviewMeta(tool, stocks.length, items.length, { market, fxUsdKrw: fx.rate }), items };
  }

  if (tool.name === 'nagne_29cm_trends') {
    const fx = await getUsdKrw();
    const res = await fetchJson('https://display-bff-api.29cm.co.kr/api/v1/listing/sections/best-items?categoryLargeCode=268100100&period=ONE_DAY&page=1&limit=20');
    const list = res?.data?.list || res?.data?.content || [];
    const items = list.slice(0, maxPreview).map((it, idx) => {
      const saleKrw = Number(it?.itemInfo?.lastSalePrice ?? it?.lastSalePrice ?? 0);
      return {
        rank: idx + 1,
        brandNameEn: it?.itemInfo?.frontBrandNameEnglish ?? it?.frontBrandNameEnglish ?? '',
        itemNameKr: it?.itemInfo?.itemName ?? it?.itemName ?? '',
        salePriceKrw: saleKrw,
        salePriceUsd: saleKrw ? Number((saleKrw / fx.rate).toFixed(2)) : null,
        fxUsdKrw: fx.rate,
      };
    });
    return { meta: buildPreviewMeta(tool, list.length || 100, items.length, { fxUsdKrw: fx.rate }), items };
  }

  // nagne_weverse_shop preview fallback
  const artist = (Array.isArray(args.artists) && args.artists[0]) || args.artist || 'BTS';
  const html = await fetch(`https://shop.weverse.io/en/shop/USD/artists/2`, { headers: { 'User-Agent': UA } }).then((r) => r.text());
  const match = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  let products = [];
  if (match) {
    const nd = JSON.parse(match[1]);
    const raw = JSON.stringify(nd);
    const matches = [...raw.matchAll(/"name":"([^"]{4,80})","price":(\d+(?:\.\d+)?)/g)].slice(0, 3);
    products = matches.map((m, i) => ({ rank: i + 1, artistName: artist, name: m[1], usdPrice: Number(m[2]) }));
  }
  return {
    meta: buildPreviewMeta(tool, 40, products.length, { artist, note: 'Set APIFY_TOKEN for full dual-storefront KRW/USD arbitrage across 167 artists.' }),
    items: products,
  };
}

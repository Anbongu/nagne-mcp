#!/usr/bin/env node
import { NAGNE_TOOLS } from '../src/tools.mjs';
import { startStdioServer } from '../src/server.mjs';

const VERSION = '3.0.0';
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`@nagne/korea-mcp v${VERSION} — Nagne B2B & Pan-Asia MCP server for AI agents

Usage:
  npx -y @nagne/korea-mcp                      Start stdio MCP server (5 live public tools)
  npx -y @nagne/korea-mcp --print-remote-config Print zero-install remote HTTP /mcp JSON config
  npx -y @nagne/korea-mcp --list-tools         Print all 5 public tool schemas as JSON
  npx -y @nagne/korea-mcp --version            Print version

Environment:
  APIFY_TOKEN   Optional. When set, invokes Apify Cloud Actors (full & preview).
                When unset, runs free live preview mode (max 3 items, $0 cost).

Docs: https://apify.com/nagne`);
  process.exit(0);
}

if (args.includes('--version') || args.includes('-v')) {
  console.log(VERSION);
  process.exit(0);
}

if (args.includes('--list-tools')) {
  console.log(JSON.stringify(NAGNE_TOOLS, null, 2));
  process.exit(0);
}

if (args.includes('--print-remote-config')) {
  const remoteConfig = {
    mcpServers: {
      'nagne-apify-hub': {
        type: 'http',
        url: 'https://mcp.apify.com/?actors=nagne/b2b-buying-signals,nagne/career-site-jobs-api,nagne/nagne-korea-kimchi-premium,nagne/nagne-oliveyoung-trends,nagne/nagne-weverse-shop',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
      'nagne-b2b-buying-signals': {
        type: 'http',
        url: 'https://nagne--b2b-buying-signals.apify.actor/mcp',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
      'nagne-career-site-jobs': {
        type: 'http',
        url: 'https://nagne--career-site-jobs-api.apify.actor/mcp',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
      'nagne-pan-asia-crypto': {
        type: 'http',
        url: 'https://nagne--nagne-korea-kimchi-premium.apify.actor/mcp',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
      'nagne-oliveyoung-sasa': {
        type: 'http',
        url: 'https://nagne--nagne-oliveyoung-trends.apify.actor/mcp',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
      'nagne-weverse-shop': {
        type: 'http',
        url: 'https://nagne--nagne-weverse-shop.apify.actor/mcp',
        headers: { Authorization: 'Bearer <YOUR_APIFY_TOKEN>' },
      },
    },
  };
  console.log(JSON.stringify(remoteConfig, null, 2));
  process.exit(0);
}

startStdioServer();

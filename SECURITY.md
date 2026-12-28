# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| 3.0.x | Yes |

## Security Architecture

- **Zero External Dependencies:** The stdio MCP bridge runs purely on Node.js 20+ built-in APIs.
- **Read-Only & Idempotent Tools:** All 5 tools expose `readOnlyHint: true` and `idempotentHint: true`.
- **Optional Credentials:** `APIFY_TOKEN` is optional (omitting it runs free live preview mode). Tokens are never logged or forwarded to third-party domains.
- **Limited Permissions:** All backend Apify Server Actors operate under `LIMITED_PERMISSIONS` and accept scoped x402 Base USDC prepaid tokens via https://agi.apify.com.

## Reporting a Vulnerability

Please report security issues privately via GitHub Security Advisories at https://github.com/Anbongu/nagne-mcp/security/advisories or Apify Issues at https://apify.com/nagne.

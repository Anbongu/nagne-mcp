FROM node:22-alpine

LABEL org.opencontainers.image.source="https://github.com/Anbongu/nagne-mcp"
LABEL org.opencontainers.image.description="Nagne B2B Buying Signals (7-ATS, Clearbit-alt logo, GLEIF LEI, SEC Form D) & Pan-Asia Market Alpha MCP Server"
LABEL org.opencontainers.image.licenses="MIT"

WORKDIR /app

COPY --chown=node:node package.json server.json glama.json smithery.yaml README.md LICENSE SECURITY.md CHANGELOG.md ./
COPY --chown=node:node mcp-server ./mcp-server

USER node

ENV NODE_ENV=production

ENTRYPOINT ["node", "mcp-server/bin/nagne-korea-mcp.mjs"]

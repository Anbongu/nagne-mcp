import assert from 'node:assert/strict';
import { handleJsonRpcMessage } from '../src/server.mjs';

async function main() {
  const init = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-03-26', clientInfo: { name: 'qa-client', version: '1.0' } },
  });
  assert.equal(init.result.serverInfo.version, '3.0.0');
  assert.ok(init.result.capabilities.tools);

  const list = await handleJsonRpcMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  const tools = list.result.tools;
  assert.equal(tools.length, 5, `Expected 5 live public tools, got ${tools.length}`);
  const expectedNames = new Set([
    'b2b_buying_signals',
    'career_site_jobs',
    'nagne_korea_kimchi_premium',
    'nagne_oliveyoung_trends',
    'nagne_weverse_shop',
  ]);
  for (const t of tools) {
    assert.ok(expectedNames.has(t.name), `Unexpected tool: ${t.name}`);
    assert.ok(t.outputSchema?.properties?.meta && t.outputSchema?.properties?.items, `${t.name} missing outputSchema`);
    assert.equal(t.annotations?.readOnlyHint, true, `${t.name} missing readOnlyHint`);
    assert.equal(t.annotations?.destructiveHint, false, `${t.name} missing destructiveHint:false`);
    assert.equal(t.annotations?.idempotentHint, true, `${t.name} missing idempotentHint`);
    assert.equal(t.annotations?.openWorldHint, true, `${t.name} missing openWorldHint`);
    assert.equal(t.inputSchema.properties.mode.default, 'full', `${t.name} mode default must be full`);
    for (const [k, prop] of Object.entries(t.inputSchema.properties)) {
      assert.ok(typeof prop.description === 'string' && prop.description.length > 5, `${t.name}.${k} missing description`);
    }
  }

  // Test live PLG preview calls (no token -> $0)
  for (const toolCall of [
    { name: 'b2b_buying_signals', args: { domain: 'stripe.com' } },
    { name: 'career_site_jobs', args: { maxItems: 3 } },
    { name: 'nagne_korea_kimchi_premium', args: { maxItems: 3 } },
  ]) {
    const res = await handleJsonRpcMessage(
      { jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: toolCall.name, arguments: toolCall.args } },
      {}
    );
    assert.equal(res.result.isError, false, `${toolCall.name} preview failed`);
    assert.ok(res.result.structuredContent?.items?.length > 0, `${toolCall.name} missing structuredContent.items`);
    const parsed = JSON.parse(res.result.content[0].text);
    assert.equal(parsed.meta.chargedCostUsd, 0);
  }

  console.log('MCP_TEST_OK: 5 live public tools verified (v3.0.0, outputSchema + annotations + live PLG preview).');
}

main().catch((err) => {
  console.error('MCP_TEST_FAILED:', err);
  process.exit(1);
});

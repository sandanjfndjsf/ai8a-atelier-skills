import test from "node:test";
import assert from "node:assert/strict";
import { createAtelierClient, handleJsonRpc, TOOLS } from "./index.mjs";

test("MCP initialize & tools/list expose all 5 Atelier tools", async () => {
  const client = createAtelierClient({ apiKey: "test_key", fetchImpl: async () => { throw new Error("unused"); } });
  const init = await handleJsonRpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }, client);
  assert.equal(init.result.serverInfo.name, "ai8a-atelier-mcp");

  const list = await handleJsonRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" }, client);
  assert.equal(list.result.tools.length, 5);
  assert.deepEqual(
    list.result.tools.map((t) => t.name),
    TOOLS.map((t) => t.name)
  );
});

test("atelier_generate_image submits with Bearer auth and auto-polls until succeeded", async () => {
  const calls = [];
  let pollCount = 0;
  const mockFetch = async (url, init) => {
    calls.push({ url, method: init.method, auth: init.headers.Authorization, body: init.body ? JSON.parse(init.body) : null });
    if (url.endsWith("/api/tasks/image")) {
      return { ok: true, status: 202, json: async () => ({ taskId: "img_001", status: "running" }) };
    }
    if (url.endsWith("/api/tasks/img_001")) {
      pollCount++;
      if (pollCount === 1) return { ok: true, status: 200, json: async () => ({ taskId: "img_001", status: "running", progress: 50 }) };
      return { ok: true, status: 200, json: async () => ({ taskId: "img_001", status: "succeeded", result: { images: ["https://5mov.com/v/sample.webp"] } }) };
    }
    return { ok: false, status: 404, json: async () => ({ error: "not found" }) };
  };

  const client = createAtelierClient({ apiKey: "demo_key_123", baseUrl: "https://ai8a.cn", fetchImpl: mockFetch, pollIntervalMs: 5 });
  const resp = await handleJsonRpc({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "atelier_generate_image", arguments: { prompt: "Cafe window portrait", aspect: "3:4", count: 4 } },
  }, client);

  assert.equal(resp.result.isError, false);
  const payload = JSON.parse(resp.result.content[0].text);
  assert.equal(payload.status, "succeeded");
  assert.equal(payload.result.images[0], "https://5mov.com/v/sample.webp");
  assert.equal(calls[0].auth, "Bearer demo_key_123");
  assert.equal(calls[0].body.count, 4);
});

test("atelier_upscale_video calls /api/tasks/video-upscale with videoUrl", async () => {
  const seen = [];
  const mockFetch = async (url, init) => {
    seen.push({ url, body: init.body ? JSON.parse(init.body) : null });
    return { ok: true, status: 202, json: async () => ({ taskId: "up_001", status: "running" }) };
  };
  const client = createAtelierClient({ apiKey: "demo_key_123", fetchImpl: mockFetch });
  const resp = await handleJsonRpc({
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: { name: "atelier_upscale_video", arguments: { videoUrl: "https://5mov.com/v/clip.mp4", wait: false } },
  }, client);
  assert.equal(resp.result.isError, false);
  assert.equal(seen[0].url, "https://ai8a.cn/api/tasks/video-upscale");
  assert.equal(seen[0].body.videoUrl, "https://5mov.com/v/clip.mp4");
});

#!/usr/bin/env node
/**
 * ai8a / Atelier MCP Server (Model Context Protocol over stdio, JSON-RPC 2.0)
 * Zero external dependencies — requires Node.js >= 20.
 *
 * Environment variables:
 *   ATELIER_API_KEY   Required. Your persistent API key from https://ai8a.cn/
 *   ATELIER_BASE_URL  Optional. Defaults to https://ai8a.cn
 */
import readline from "node:readline";
import { setTimeout as delay } from "node:timers/promises";

const SERVER_INFO = { name: "ai8a-atelier-mcp", version: "1.0.0" };
const PROTOCOL_VERSION = "2024-11-05";

export const TOOLS = [
  {
    name: "atelier_whoami",
    description: "Check the authenticated ai8a / Atelier account profile, credit balance (1,000 credits = ¥1), and current pricing.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "atelier_generate_image",
    description: "Generate 2K photorealistic images (10 credits / ¥0.01 per image, up to 4 parallel candidates). Failed tasks are automatically refunded.",
    inputSchema: {
      type: "object",
      required: ["prompt"],
      properties: {
        prompt: { type: "string", description: "Detailed visual prompt (Chinese or English)." },
        aspect: { type: "string", enum: ["3:4", "1:1", "4:3", "16:9", "9:16"], default: "3:4" },
        count: { type: "integer", enum: [1, 2, 4], default: 1, description: "Number of parallel 2K candidates to generate." },
        referenceImageUrls: { type: "array", items: { type: "string" }, description: "Optional HTTPS reference image URLs." },
        wait: { type: "boolean", default: true, description: "If true, poll until completion and return final image URLs." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "atelier_generate_video",
    description: "Generate 5s, 10s, or 15s HD short videos (50 credits / ¥0.05 per second). Supports text-to-video, image-to-video, and reference motion cloning.",
    inputSchema: {
      type: "object",
      required: ["prompt"],
      properties: {
        prompt: { type: "string", description: "Camera motion, subject action, lighting, and realism prompt." },
        aspect: { type: "string", enum: ["9:16", "16:9", "1:1"], default: "9:16" },
        duration: { oneOf: [{ type: "integer", enum: [5, 10, 15] }, { type: "string", enum: ["match_reference"] }], default: 5 },
        referenceImageUrls: { type: "array", items: { type: "string" }, description: "Optional first-frame reference image URLs." },
        referenceVideoUrl: { type: "string", description: "Optional reference video URL for motion cloning." },
        wait: { type: "boolean", default: true, description: "If true, poll until completion and return final video URL." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "atelier_upscale_video",
    description: "Upscale a generated video clip to 2K super-resolution (150 credits / ¥0.15 per clip; cached re-downloads are free).",
    inputSchema: {
      type: "object",
      required: ["videoUrl"],
      properties: {
        videoUrl: { type: "string", description: "Public HTTPS URL of the generated video clip to upscale." },
        wait: { type: "boolean", default: true, description: "If true, poll until the 2K upscaled video URL is ready." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "atelier_get_task",
    description: "Inspect the real-time status, progress, and output media URLs of an async ai8a / Atelier task.",
    inputSchema: {
      type: "object",
      required: ["taskId"],
      properties: {
        taskId: { type: "string", description: "Task identifier returned by image, video, or video-upscale submission." },
      },
      additionalProperties: false,
    },
  },
];

export function createAtelierClient({
  apiKey = process.env.ATELIER_API_KEY || "",
  baseUrl = process.env.ATELIER_BASE_URL || "https://ai8a.cn",
  fetchImpl = fetch,
  pollIntervalMs = 3000,
  maxWaitMs = 360_000,
} = {}) {
  const origin = String(baseUrl).replace(/\/+$/, "");

  async function request(method, pathname, body) {
    if (!apiKey) {
      throw new Error("Missing ATELIER_API_KEY environment variable. Mint a key at https://ai8a.cn/");
    }
    const res = await fetchImpl(`${origin}${pathname}`, {
      method,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(30_000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || data?.message || `HTTP ${res.status} on ${method} ${pathname}`);
    }
    return data;
  }

  async function waitForTask(taskId) {
    const deadline = Date.now() + maxWaitMs;
    while (Date.now() < deadline) {
      const task = await request("GET", `/api/tasks/${encodeURIComponent(taskId)}`);
      if (["succeeded", "completed", "failed", "canceled"].includes(task.status)) {
        return task;
      }
      await delay(pollIntervalMs);
    }
    return { taskId, status: "running", note: "Still running after wait window; call atelier_get_task to continue polling." };
  }

  async function callTool(name, args = {}) {
    if (name === "atelier_whoami") {
      return request("GET", "/api/auth/me");
    }
    if (name === "atelier_get_task") {
      if (!args.taskId) throw new Error("taskId is required");
      return request("GET", `/api/tasks/${encodeURIComponent(args.taskId)}`);
    }
    if (name === "atelier_generate_image") {
      if (!args.prompt) throw new Error("prompt is required");
      const submitted = await request("POST", "/api/tasks/image", {
        prompt: String(args.prompt),
        aspect: args.aspect || "3:4",
        count: args.count || 1,
        ...(Array.isArray(args.referenceImageUrls) ? { referenceImageUrls: args.referenceImageUrls } : {}),
      });
      if (args.wait === false || !submitted.taskId) return submitted;
      return waitForTask(submitted.taskId);
    }
    if (name === "atelier_generate_video") {
      if (!args.prompt) throw new Error("prompt is required");
      const submitted = await request("POST", "/api/tasks/video", {
        prompt: String(args.prompt),
        aspect: args.aspect || "9:16",
        duration: args.duration ?? 5,
        ...(Array.isArray(args.referenceImageUrls) ? { referenceImageUrls: args.referenceImageUrls } : {}),
        ...(args.referenceVideoUrl ? { referenceVideoUrl: String(args.referenceVideoUrl) } : {}),
      });
      if (args.wait === false || !submitted.taskId) return submitted;
      return waitForTask(submitted.taskId);
    }
    if (name === "atelier_upscale_video") {
      if (!args.videoUrl) throw new Error("videoUrl is required");
      const submitted = await request("POST", "/api/tasks/video-upscale", {
        videoUrl: String(args.videoUrl),
      });
      if (args.wait === false || !submitted.taskId) return submitted;
      return waitForTask(submitted.taskId);
    }
    throw new Error(`Unknown tool: ${name}`);
  }

  return { callTool, request, waitForTask };
}

export async function handleJsonRpc(msg, client) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") {
    return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid JSON-RPC request" } };
  }
  const { id, method, params } = msg;
  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      },
    };
  }
  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    try {
      const data = await client.callTool(params?.name, params?.arguments || {});
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          isError: data?.status === "failed",
        },
      };
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify({ error: err.message }) }],
          isError: true,
        },
      };
    }
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

const isCli = process.argv[1] && new URL(import.meta.url).pathname === process.argv[1];
if (isCli) {
  const client = createAtelierClient();
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
      return;
    }
    const resp = await handleJsonRpc(parsed, client);
    if (resp) process.stdout.write(JSON.stringify(resp) + "\n");
  });
}

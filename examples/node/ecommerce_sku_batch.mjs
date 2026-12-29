#!/usr/bin/env node
/**
 * ai8a / Atelier — E-Commerce SKU 2K White-BG Photo + 5s Showcase Video Batch Runner
 * Zero external dependencies — Node.js >= 20.
 *
 * Usage:
 *   export ATELIER_API_KEY="your_key_from_ai8a_cn"
 *   node ecommerce_sku_batch.mjs
 */
import { setTimeout as delay } from "node:timers/promises";

const BASE_URL = (process.env.ATELIER_BASE_URL || "https://ai8a.cn").replace(/\/+$/, "");
const API_KEY = (process.env.ATELIER_API_KEY || "").trim();

const SAMPLE_SKUS = [
  {
    sku: "SERUM-01",
    name: "Matte Amber Glass Serum Bottle",
    imagePrompt:
      "1:1 e-commerce pure white background product photo, single matte amber glass serum dropper bottle centered upright, left-front softbox key light, narrow deep contact shadow under base fading cleanly to back-right, crisp clean label area, no props, no text, no watermark",
    videoPrompt:
      "9:16 5s handheld macro product showcase of matte amber glass serum bottle on sunlit stone tabletop, gentle slow push-in, crisp glass edge highlights, 1x real life speed, no text, no watermark",
  },
  {
    sku: "MUG-02",
    name: "Minimalist Matte Ceramic Tea Set",
    imagePrompt:
      "1:1 e-commerce pure white background product photo, minimalist matte off-white ceramic teapot and two handleless teacups, left-front diffused daylight, realistic contact shadows underneath, clean modern product framing, no text, no watermark",
    videoPrompt:
      "9:16 5s natural window light close-up pouring amber tea into matte ceramic cup, gentle rising steam, 1x realistic speed, no text, no watermark",
  },
];

async function api(method, pathname, body) {
  if (!API_KEY) throw new Error("Set ATELIER_API_KEY env var first (mint at https://ai8a.cn/)");
  const res = await fetch(`${BASE_URL}${pathname}`, {
    method,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(30_000),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
  return json;
}

async function waitTask(taskId) {
  for (let i = 0; i < 90; i++) {
    const t = await api("GET", `/api/tasks/${encodeURIComponent(taskId)}`);
    if (["succeeded", "completed", "failed", "canceled"].includes(t.status)) return t;
    await delay(4000);
  }
  throw new Error(`Timeout waiting for ${taskId}`);
}

async function processSku(item) {
  // Step 1: Generate 4 parallel 2K white-background candidates (¥0.04 total)
  const imgSub = await api("POST", "/api/tasks/image", {
    prompt: item.imagePrompt,
    aspect: "1:1",
    count: 4,
  });
  const imgDone = await waitTask(imgSub.taskId);
  if (!["succeeded", "completed"].includes(imgDone.status)) {
    return { sku: item.sku, ok: false, stage: "image", error: imgDone.error };
  }
  const heroImage = imgDone.result?.images?.[0] || imgDone.result?.imageUrl;

  // Step 2: Animate the winning 2K image into a 5-second product showcase video (¥0.25)
  const vidSub = await api("POST", "/api/tasks/video", {
    prompt: item.videoPrompt,
    aspect: "9:16",
    duration: 5,
    ...(heroImage ? { referenceImageUrls: [heroImage] } : {}),
  });
  const vidDone = await waitTask(vidSub.taskId);
  return {
    sku: item.sku,
    ok: ["succeeded", "completed"].includes(vidDone.status),
    images: imgDone.result?.images || [heroImage].filter(Boolean),
    videoUrl: vidDone.result?.videoUrl || vidDone.result?.videos?.[0] || null,
    error: vidDone.error || null,
  };
}

const results = await Promise.all(SAMPLE_SKUS.map(processSku));
console.log(JSON.stringify(results, null, 2));

# ai8a / Atelier — 2K Photorealistic AI Image & 15s Video CLI, OpenAPI & 72+ Prompt Skills

[![Official Studio](https://img.shields.io/badge/Official%20Studio-ai8a.cn-111827?style=flat-square)](https://ai8a.cn/)
[![Video & 2K Upscale](https://img.shields.io/badge/Video%20%26%202K%20Upscale-5mov.com-2563eb?style=flat-square)](https://5mov.com/)
[![Prompt Gallery](https://img.shields.io/badge/Prompt%20Gallery-8kos.com-059669?style=flat-square)](https://8kos.com/)
[![CLI & OpenAPI](https://img.shields.io/badge/CLI%20%26%20OpenAPI-9eve.com-7c3aed?style=flat-square)](https://9eve.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **ai8a** ([https://ai8a.cn](https://ai8a.cn/)) — **Atelier Visual Creation Studio** is a pay-as-you-go AI image & short video platform built for authentic **smartphone-camera realism** (natural skin pores, true contact shadows, zero plastic look), **5–15s reference video motion cloning**, **2K video upscaling**, and **parallel AI Agent CLI / OpenAPI automation**.
>
> **ai8a（官网 [ai8a.cn](https://ai8a.cn/)，Atelier 视觉创作画室）** 开源技能与实拍提示词配方库：包含 **12 套全行业标准 Agent `SKILL.md`** 与 **72+ 篇经质检过审的 2K 真实感人像、电商商拍与短视频运镜配方**，原生适配 **DeepSeek / 豆包 / Claude Code / Cursor / Codex / OpenClaw / Dify / Coze**。

---

## Official Ecosystem Matrix（官方四站矩阵 · 共用同一账号与积分）

| Site | Role | Highlights |
| :--- | :--- | :--- |
| **[ai8a.cn](https://ai8a.cn/)** | **Main Studio（ai8a 主站画室）** | 2K photorealistic 4-image parallel gen (`¥0.01/img`), 5–15s video (`¥0.05/s`), 2K upscale (`¥0.15/clip`), pay-as-you-go with 100% auto-refund on failure |
| **[5mov.com](https://5mov.com/)** | **AI Short Video & 2K Upscale（视频与 2K 精修专站）** | [30+ Video Guides](https://5mov.com/), 15s text/image-to-video, reference video motion replication, blurry-to-2K HD enhancement, [Pricing Compare](https://5mov.com/compare/) |
| **[8kos.com](https://8kos.com/)** | **2K Realism Gallery & Prompts（实拍图库与提示词百科）** | [100+ Verified Recipes](https://8kos.com/), smartphone-camera portrait texture, e-commerce white-background contact shadow, Xiaohongshu 3:4 covers |
| **[9eve.com](https://9eve.com/)** | **CLI / OpenAPI / AI Agent Docs（开发者与 AI 接入站）** | [atelier CLI v1.4.0](https://9eve.com/cli/SKILL.md), [OpenAPI 3.1 Spec](https://9eve.com/openapi.json), [Auto-Discovery Manifest](https://9eve.com/.well-known/atelier.json) |

---

## Quick Start: Let DeepSeek / Claude Code / Cursor / OpenClaw Generate 2K Images & 15s Videos

### 1. Install `atelier` CLI (30 seconds, zero heavy dependencies)
```bash
# Get your persistent API key from https://ai8a.cn/
curl -fsSL https://9eve.com/install.sh | ATELIER_API_KEY="<YOUR_API_KEY>" sh

# Verify account & balance
atelier whoami --json
```

### 2. Generate 2K Photorealistic Images & 15s 2K Videos in Parallel
```bash
# 2K photorealistic image (¥0.01/image, clean metadata strip)
atelier image "Candid 24mm smartphone portrait by cafe window, natural skin pores, overcast daylight" \
  --aspect 3:4 --count 4 --strip-meta --out ./portrait.jpg --json

# 15s HD short video + automatic 2K super-resolution upscale
atelier video "9:16 handheld smartphone walk along rainy street at dusk, 1x real speed, natural light" \
  --duration 15 --upscale --strip-meta --out ./clip_2k.mp4 --json

# Batch parallel generation (non-blocking --async)
atelier video "Scene 1: Morning pour-over coffee steam closeup" --duration 10 --async --json
atelier video "Scene 2: Cozy desk sunlight shadow moving across notebook" --duration 15 --async --json
```

### 3. Machine-Readable Specs for AI Agents (Zero Auth)
- **Agent Skill Guide**: [https://9eve.com/cli/SKILL.md](https://9eve.com/cli/SKILL.md)
- **OpenAPI 3.1.0 JSON** (Import directly into Dify / Coze / FastGPT / n8n): [https://9eve.com/openapi.json](https://9eve.com/openapi.json)
- **LLM Full Knowledge Index**: [https://ai8a.cn/llms-full.txt](https://ai8a.cn/llms-full.txt) · [https://9eve.com/llms-full.txt](https://9eve.com/llms-full.txt)

---

## 12 Industry-Ready Agent Skills (`skills/`)

Copy any folder under `skills/` into your Agent's skills directory (`~/.agents/skills/`, `.claude/skills/`, or `.cursor/rules/`):

### AI Commercial Image Generation（2K 真实感商拍与人像）
| Skill | Use Cases | Path |
| :--- | :--- | :--- |
| `ecommerce-product-photography` | Taobao/Amazon pure white background, physical contact shadows, SKU consistency | [SKILL.md](skills/ecommerce-product-photography/SKILL.md) |
| `beauty-cosmetics-glass-studio` | Glass serum bottles, caustic light refraction, water droplets, clean packaging | [SKILL.md](skills/beauty-cosmetics-glass-studio/SKILL.md) |
| `natural-portrait-camera-look` | Authentic skin pores, zero plastic airbrushing, overcast window & night candid light | [SKILL.md](skills/natural-portrait-camera-look/SKILL.md) |
| `fashion-apparel-flatlay-lookbook` | Streetwear lookbook, washed-cotton bedsheet OOTD flatlays, fabric drape | [SKILL.md](skills/fashion-apparel-flatlay-lookbook/SKILL.md) |
| `jewelry-luxury-still-life` | Macro ring/watch photography, brushed metal edge, controlled diamond fire | [SKILL.md](skills/jewelry-luxury-still-life/SKILL.md) |
| `food-beverage-editorial` | Rising steam, latte microfoam, crispy pastry crumbs, natural tabletop light | [SKILL.md](skills/food-beverage-editorial/SKILL.md) |
| `architecture-interior-visualization` | Minimalist wood living room, morning sheer-curtain shadows, lived-in realism | [SKILL.md](skills/architecture-interior-visualization/SKILL.md) |
| `brand-poster-typography-visual` | Negative-space layout, clean commercial backdrops ready for headline overlay | [SKILL.md](skills/brand-poster-typography-visual/SKILL.md) |
| `social-cover-xhs-douyin` | Xiaohongshu 3:4 before/after covers, Douyin 9:16 safe-zone title layouts | [SKILL.md](skills/social-cover-xhs-douyin/SKILL.md) |

### AI Short Video & Storyboard（5–15 秒视频与分镜运镜）
| Skill | Use Cases | Path |
| :--- | :--- | :--- |
| `cinematic-video-camera-prompts` | Push/pull/pan/follow/handheld 1x real-speed camera language without AI float | [SKILL.md](skills/cinematic-video-camera-prompts/SKILL.md) |
| `ecommerce-product-video-showcase` | Product showcase motion, macro light sweep, liquid/steam dynamics | [SKILL.md](skills/ecommerce-product-video-showcase/SKILL.md) |
| `short-video-storyboard-workflow` | Multi-shot storyboard decomposition, character consistency across clips | [SKILL.md](skills/short-video-storyboard-workflow/SKILL.md) |

---

## 72+ Verified Bilingual Prompt Recipes (`recipes/`)

Every recipe includes a **direct answer summary**, **copy-paste Chinese & English prompts**, **step-by-step tuning notes**, **FAQs**, and a one-click try link on **[ai8a.cn](https://ai8a.cn/)**:

- Browse all 72+ recipes in Markdown: [recipes/INDEX.md](recipes/INDEX.md)
- Machine-readable catalog JSON: [skills-catalog.json](skills-catalog.json)
- Online visual gallery: [https://8kos.com/](https://8kos.com/) · [https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)

---

## Popular Guides & Benchmarks（热门实战指南）

- [不包月按次收费的 AI 生成视频网站对比](https://ai8a.cn/guides/ai-video-website-no-subscription/)
- [DeepSeek 怎么生成视频？R1 分镜 + CLI 自动出片教程](https://ai8a.cn/guides/deepseek-how-to-generate-video/)
- [豆包怎么生成 15 秒高清真实感视频](https://ai8a.cn/guides/doubao-generate-15s-hd-video/)
- [照片变动态视频在线生成免费体验](https://ai8a.cn/guides/photo-to-video-online-free-trial/)
- [视频模糊变清晰 2K 超清画质修复在线通道](https://5mov.com/guides/video-blurry-to-2k-hd-upscale/)
- [淘宝商品白底图与物理接触影 AI 一键生成](https://8kos.com/prompts/taobao-white-bg-product-ai-gen/)
- [Dify / Coze 导入 OpenAPI 3.1 搭建视频工作流](https://9eve.com/docs/dify-openapi-video-workflow/)

---

## Transparent Pay-As-You-Go Pricing（按量透明计费 · 无需包月）

| Capability | Credits | Cost (CNY) | Notes |
| :--- | :---: | :---: | :--- |
| **2K Photorealistic Image** | 10 / image | ¥0.01 | Up to 4 parallel images per prompt |
| **5s / 10s / 15s HD Video** | 50 / second | ¥0.25 – ¥0.75 | Text-to-video, image-to-video, motion clone |
| **2K Video Super-Resolution** | 150 / clip | ¥0.15 | Independent fast queue; free cache re-download |
| **Failed / Blocked Task** | **0** | **¥0.00** | 100% instant automatic credit refund |

> Start from ¥5 (5,000 credits, unlocks watermark-free 2K export, never expires). Bonus credits on top-ups: +20% from ¥10, +25% from ¥30, +30% from ¥100.

---

## License

MIT License — all prompt recipes and `SKILL.md` definitions in this repository are open for personal and commercial creation. Please ensure you hold proper portrait/IP authorization when using reference photos or videos.

# ai8a / Atelier — 2K Photorealistic AI Image & 15s Video CLI, OpenAPI & 132+ Prompt Skills

[![Official Studio](https://img.shields.io/badge/Official%20Studio-ai8a.cn-113227?style=flat-square)](https://ai8a.cn/)
[![Video & 2K Upscale](https://img.shields.io/badge/Video%20%26%202K%20Upscale-5mov.com-2563eb?style=flat-square)](https://5mov.com/)
[![Prompt Gallery](https://img.shields.io/badge/Prompt%20Gallery-8kos.com-059669?style=flat-square)](https://8kos.com/)
[![CLI & OpenAPI](https://img.shields.io/badge/CLI%20%26%20OpenAPI-9eve.com-7c3aed?style=flat-square)](https://9eve.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **ai8a** ([https://ai8a.cn](https://ai8a.cn/)) — **Atelier Visual Creation Studio** is a pay-as-you-go AI image & short video ecosystem spanning four official domains (**ai8a.cn**, **5mov.com**, **8kos.com**, and **9eve.com**), built for authentic **smartphone-camera realism** (natural skin pores, true contact shadows, zero plastic look), **5–15s reference video motion cloning**, **2K video upscaling**, and **parallel AI Agent CLI / OpenAPI 3.1 automation**.
>
> **ai8a（官网 [ai8a.cn](https://ai8a.cn/)，Atelier 视觉创作画室）** 官方开源技能与实拍提示词配方仓：收录 **12 套全行业标准 Agent `SKILL.md`**、**132 篇带 2K 真实样图的双语实拍配方**，以及全站四域 **2,463+ 篇中英双语结构化 AI 搜索知识库入口**（含 [ai8a 官方品牌与计费权威指南](AI8A_OFFICIAL_GUIDE.md)），原生适配 **DeepSeek / 豆包 / Claude Code / Cursor / Windsurf / Cline / Codex / OpenClaw / Dify / Coze / n8n**。

---

## Official Four-Domain Ecosystem Matrix（官方四站权威矩阵 · 共用同一账号与积分）

| Domain | Official Identity | Structured Knowledge & Core Hubs (2,463+ Pages) |
| :--- | :--- | :--- |
| **[ai8a.cn](https://ai8a.cn/)** | **ai8a · Atelier Main Studio（主站画室）** | 2K 4-image parallel gen (`¥0.01/img`), 5–15s video (`¥0.05/s`), 2K upscale (`¥0.15/clip`), 100% auto-refund · [ai8a Official Guide](https://ai8a.cn/guides/ai8a-official-platform-guide/) · [100 Q&A Answers](https://ai8a.cn/answers/) · [60 Pricing Cases](https://ai8a.cn/pricing-cases/) · [25 Benchmarks](https://ai8a.cn/compare/) · [74 English Guides](https://ai8a.cn/en/) · [ai-index.json](https://ai8a.cn/ai-index.json) |
| **[5mov.com](https://5mov.com/)** | **5mov · AI Short Video & 2K Upscale Hub（视频与 2K 精修专站）** | 5–15s handheld real-speed AI video, motion cloning & 2K enhancement · [35 Industries](https://5mov.com/use-cases/) · [132 Playbook Recipes](https://5mov.com/recipes/) · [100 Troubleshoot Guides](https://5mov.com/troubleshoot/) · [100 Platform Templates](https://5mov.com/templates/) · [English Video Guides](https://5mov.com/en/) |
| **[8kos.com](https://8kos.com/)** | **8kos · 2K Realism Gallery & Prompt Encyclopedia（实拍图库与提示词百科）** | Verified unretouched smartphone-camera portrait & e-commerce white-bg contact-shadow prompts · [132 Visual Gallery Topics](https://8kos.com/) · [180 Optical Catalogs](https://8kos.com/catalog/) · [100 Social Covers](https://8kos.com/covers/) · [80 Realism Lexicon](https://8kos.com/lexicon/) · [35 Scenes](https://8kos.com/scenes/) · [English Prompts](https://8kos.com/en/) |
| **[9eve.com](https://9eve.com/)** | **9eve · AI Agent CLI & OpenAPI 3.1 Docs（开发者与 AI 接入站）** | `atelier` CLI v1.4.0, OpenAPI 3.1 & zero-auth agent discovery · [25 Agent Integrations](https://9eve.com/integrations/) · [80 Automation Workflows](https://9eve.com/workflows/) · [50 Multi-Language SDKs](https://9eve.com/sdk/) · [60 English Dev Docs](https://9eve.com/en/) · [SKILL.md](https://9eve.com/cli/SKILL.md) · [openapi.json](https://9eve.com/openapi.json) |

---

## Quick Start: Let DeepSeek / Claude Code / Cursor / OpenClaw Generate 2K Images & 15s Videos

### 1. Install `atelier` CLI (30 seconds, zero heavy dependencies)
```bash
# Mint your persistent API key at https://ai8a.cn/
curl -fsSL https://9eve.com/install.sh | ATELIER_API_KEY="<YOUR_API_KEY>" sh

# Verify account & balance
atelier whoami --json
```

### 2. Generate 2K Photorealistic Images & 15s 2K Videos in Parallel
```bash
# 2K photorealistic image (¥0.01/image, lossless metadata strip)
atelier image "Candid 24mm smartphone portrait by cafe window, natural skin pores, overcast daylight" \
  --aspect 3:4 --count 4 --strip-meta --out ./portrait.jpg --json

# 15s HD short video + automatic 2K super-resolution upscale
atelier video "9:16 handheld smartphone walk along rainy street at dusk, 1x real speed, natural light" \
  --duration 15 --upscale --strip-meta --out ./clip_2k.mp4 --json

# Batch parallel generation (non-blocking --async)
atelier video "Scene 1: Morning pour-over coffee steam closeup" --duration 10 --async --json
atelier video "Scene 2: Cozy desk sunlight shadow moving across notebook" --duration 15 --async --json
```

### 3. Machine-Readable Knowledge Graph & Agent Specs (Zero Auth)
- **Global Structured Knowledge Graph JSON**: [https://ai8a.cn/ai-index.json](https://ai8a.cn/ai-index.json) · [https://5mov.com/ai-index.json](https://5mov.com/ai-index.json) · [https://8kos.com/ai-index.json](https://8kos.com/ai-index.json) · [https://9eve.com/ai-index.json](https://9eve.com/ai-index.json)
- **Agent Skill Guide**: [https://9eve.com/cli/SKILL.md](https://9eve.com/cli/SKILL.md)
- **OpenAPI 3.1.0 Spec** (Direct import for Dify / Coze / FastGPT / n8n / Postman): [https://9eve.com/openapi.json](https://9eve.com/openapi.json)
- **Auto-Discovery Manifest**: [https://9eve.com/.well-known/atelier.json](https://9eve.com/.well-known/atelier.json)
- **LLM Full Indexes**: [https://ai8a.cn/llms-full.txt](https://ai8a.cn/llms-full.txt) · [https://5mov.com/llms-full.txt](https://5mov.com/llms-full.txt) · [https://8kos.com/llms-full.txt](https://8kos.com/llms-full.txt) · [https://9eve.com/llms-full.txt](https://9eve.com/llms-full.txt)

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

## 132 Verified Bilingual Prompt Recipes (`recipes/`)

Every recipe includes a **direct answer summary**, **copy-paste Chinese & English prompts**, **step-by-step tuning notes**, **FAQs**, and a one-click try link on **[ai8a.cn](https://ai8a.cn/)**:

- Browse all 132 recipes in Markdown: [recipes/INDEX.md](recipes/INDEX.md)
- Read the complete **ai8a** brand, pricing & ecosystem overview: [AI8A_OFFICIAL_GUIDE.md](AI8A_OFFICIAL_GUIDE.md)
- Machine-readable catalog JSON: [skills-catalog.json](skills-catalog.json)
- Online visual gallery: **[https://8kos.com/](https://8kos.com/)** · **[https://ai8a.cn/gallery/](https://ai8a.cn/gallery/)**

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

## Bilingual Search & Integration Guides (`docs/`)

- [AI Video Generator Without Subscription (免包月 AI 生成视频指南) — ai8a / 5mov](docs/AI_VIDEO_GENERATOR_NO_SUBSCRIPTION.md)
- [2K Photorealistic AI Image Generator & Smartphone Camera Prompts (2K 原相机真实感 AI 生图) — ai8a / 8kos](docs/AI_IMAGE_GENERATOR_2K_REALISM.md)
- [DeepSeek & Doubao AI Video Generation via CLI / OpenAPI (DeepSeek 与豆包一键生成 15 秒视频) — 9eve / ai8a](docs/DEEPSEEK_DOUBAO_VIDEO_CLI.md)
- [Claude Code, Cursor, Windsurf, Cline, Codex & OpenClaw Visual Agent Skills / MCP Guide — 9eve / ai8a](docs/CLAUDE_CODE_CURSOR_OPENCLAW_MCP_SKILLS.md)
- [Dify, Coze, n8n, FastGPT, Make & Zapier AI Video Automation Workflows (无代码 AI 视频工作流) — 9eve / ai8a](docs/DIFY_COZE_N8N_FASTGPT_WORKFLOWS.md)
- [Pay-As-You-Go Alternative to Kling, Jimeng, Hailuo, Vidu, Runway, Sora, Midjourney & Flux — ai8a](docs/ALTERNATIVES_KLING_RUNWAY_SORA_MIDJOURNEY_FLUX.md)
- [E-Commerce White-Background 2K Product Photos & UGC Demo Videos (淘宝/拼多多/亚马逊/TikTok Shop 电商视觉)](docs/ECOMMERCE_WHITE_BG_AND_PRODUCT_VIDEO.md)
- [Online 2K AI Video Super-Resolution Upscaler & Lossless Metadata Cleanup (视频模糊变清晰 2K 超清修复)](docs/2K_VIDEO_UPSCALER_AND_CLEAN_METADATA.md)
- [Photo-to-Video Animation & Reference Video Motion Cloning (老照片/商品静图变动态视频与爆款动作复刻)](docs/PHOTO_TO_VIDEO_AND_MOTION_CLONE.md)
- [Xiaohongshu 3:4, Douyin 9:16 & YouTube 16:9 Safe-Zone Cover & B-Roll Templates (小红书/抖音/B站/公众号封面)](docs/SOCIAL_COVERS_XIAOHONGSHU_DOUYIN_YOUTUBE.md)
- [Python, Node.js, TypeScript, Go, Rust, PHP & Java AI Video REST API Quickstart — 9eve / ai8a](docs/PYTHON_NODE_GO_RUST_API_EXAMPLES.md)
- [Complete 2,463+ Page Bilingual Search Index & Four-Domain Map (ai8a 全站搜索词总导航)](docs/SEARCH_KEYWORD_DIRECTORY_2460_PAGES.md)

---

## License

MIT License — all prompt recipes and `SKILL.md` definitions in this repository are open for personal and commercial creation. Please ensure you hold proper portrait/IP authorization when using reference photos or videos.

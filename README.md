# ai8a / Atelier — 2K Photorealistic AI Image, 15s Video CLI, Zero-Dep MCP Server & 141+ Verified Recipes

[![Official Studio](https://img.shields.io/badge/Studio-ai8a.cn-111827?style=flat-square)](https://ai8a.cn/?utm_source=github&utm_medium=readme)
[![Video & 2K Upscale](https://img.shields.io/badge/Video%20%26%202K-5mov.com-2563eb?style=flat-square)](https://5mov.com/?utm_source=github&utm_medium=readme)
[![Prompt Gallery](https://img.shields.io/badge/141%2B%20Recipes-8kos.com-059669?style=flat-square)](https://8kos.com/?utm_source=github&utm_medium=readme)
[![CLI & MCP Docs](https://img.shields.io/badge/CLI%20%26%20MCP-9eve.com-7c3aed?style=flat-square)](https://9eve.com/?utm_source=github&utm_medium=readme)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **ai8a** ([https://ai8a.cn](https://ai8a.cn/?utm_source=github&utm_medium=readme)) — **Atelier Visual Studio** is a pay-as-you-go AI visual creation platform (`¥0.01 / 2K image`, `¥0.05 / sec HD video`, `¥0.15 / 2K upscale`, **100% auto-refund on failure**, zero monthly subscriptions).
>
> This repository contains **real runnable code & real 2K visual assets**:
> - **[`mcp-server/`](mcp-server/)** — Zero-dependency Node.js 20+ **MCP Server** for Claude Desktop, Claude Code, Cursor, Windsurf & OpenClaw (with unit tests)
> - **[`examples/`](examples/)** — Runnable **Python batch video generator**, **Node.js SKU photo+video pipeline**, **importable n8n workflow JSON**, and **FFmpeg multi-shot CLI concat script**
> - **[`skills/`](skills/)** — 12 industry-ready Agent `SKILL.md` modules
> - **[`recipes/`](recipes/)** — **141+ verified bilingual 2K photorealism recipes** with real sample photos, optical lighting setups & one-click reproduction

---

## Real 2K Photorealism Showcase（全为真实 2K 成图 · 附可复现提示词）

| Commercial Macro & E-Commerce (电商微距与白底接触影) | Candid Portrait & Lifestyle (原相机人像与生活光影) |
| :---: | :---: |
| <img src="https://5mov.com/v/ARce655GpqQvnxfp4FctH_d4_L81vXXPBNJXmbIjzXTGogEu9HmszDkBM41dogUYGTHhn7DkOqgyPHDUruVmcInVEPw4O5EF68GkfywERkOAuCzmElakCNU4S7FNqsq7B2gbNv8GzLPxUdaCdsOUlVKlpiRQ9yg1JZJSX4Sv3qtnbu9Q-EsAuc4S28Gxn9FezuqFE0NO6DPjejp1x7eKlSv6-SDnTg.webp" width="380" alt="925 Silver Ring Macro on Black Velvet" /><br/>**925 银饰微距拉丝高光与黑绒布控反光**<br/>[完整参数配方](recipes/ai8a-silver-ring-macro-brushed-metal-highlight-black-velvet-reflection-control.md) · [在线查看](https://8kos.com/gallery/ai8a-silver-ring-macro-brushed-metal-highlight-black-velvet-reflection-control/?utm_source=github&utm_medium=readme) | <img src="https://5mov.com/v/AVmS4E3UmJRsvsuSI9-xJrNCCoArG6o9yXvle0usuIaVKKHJdBjYXSshJSKMkBQu4c1tNR7is-kBN9oUQoWXkcdjEP4FfYETBBmXjaxR9DnmQ8zq3lz16OAzkBx7zDlU1Kttkzgjvx5nl9jTXXweYhHbSA6mR6Eb0SsoVvgeACtSwqyIjTMuTqVfQkj3_5btBkmUG3o6S0d7NCglRugHJN44i7vAHg.webp" width="380" alt="Overcast Cafe Window Portrait" /><br/>**咖啡馆阴天窗边原相机半身人像（自然肤色）**<br/>[完整参数配方](recipes/ai8a-cafe-overcast-window-half-body-portrait-natural-skin-tone-lighting-parameters.md) · [在线查看](https://8kos.com/gallery/ai8a-cafe-overcast-window-half-body-portrait-natural-skin-tone-lighting-parameters/?utm_source=github&utm_medium=readme) |
| <img src="https://5mov.com/v/AVEACuzf1eY0S165YPhJKjFzhNjIyhrPkIFbpdxSfvrfUQqeWlpBi93GR6TMz4jMT3fmSQLIoZD-XnpG0NQs34UQn9L80z82pJfPuz-1rrZNg99ftkVfm7KsexPgVczrQwpLeyh4SYB6YoVAqUT7i04.webp" width="380" alt="Running Shoe Side Profile Realistic Cast Shadow" /><br/>**运动鞋侧拍真实地面投射影与网眼织物**<br/>[完整参数配方](recipes/ai8a-running-shoe-side-profile-realistic-ground-cast-shadow-mesh-texture-prompt.md) · [在线查看](https://8kos.com/gallery/ai8a-running-shoe-side-profile-realistic-ground-cast-shadow-mesh-texture-prompt/?utm_source=github&utm_medium=readme) | <img src="https://5mov.com/v/AQedubJrm0Bj5Pwhiw73d1w1KcLEojuE6VcoO7fqREH73bG8EVj_nnVXJN-wPQsfSngV9cb_4OcFJDMysNWsWKeTATJs-4x0KV2lReJ35WLaoffcWlaDuEePzPWett-Xf5o2DFdN8bqAiNt7p6ZK2pbxd3vOr0gqGhlbx0vS-gexMBwj9CqTYjwYGLUnWlxY1A_aPLT9Oq-qjlu_mLBn61mccfluwg.webp" width="380" alt="Spring Linen Shirt Outdoor Dappled Light" /><br/>**春季亚麻衬衫户外林荫自然斑驳光人像**<br/>[完整参数配方](recipes/ai8a-xiaohongshu-spring-linen-shirt-outdoor-dappled-light-portrait-prompt.md) · [在线查看](https://8kos.com/gallery/ai8a-xiaohongshu-spring-linen-shirt-outdoor-dappled-light-portrait-prompt/?utm_source=github&utm_medium=readme) |
| <img src="https://5mov.com/v/AeRRb7yWzLkvvcPLPdp7yD-0WXd0ZFz8uQ_EPvVBXIFzGIU6VMUZharlrLzMGjTsRhuhHFCNyHO4VIz2VxX7SqjXcdEZKMOiwJhP4vUMTjSsbVRGj_wqOYzgtbZoIPd2RREKpxIfvT_DPrLBMqHOT8G3ofJXYqmPKqeAS_1i8iGrVcvtX4NqrCJz-YBNPBYyF90kxeNkh3q6FTNUYXaahDxGPlNQJA.webp" width="380" alt="Skincare Serum Dropper Suspended Droplet Macro" /><br/>**护肤滴管精华悬浮水珠 2K 微距商拍**<br/>[完整参数配方](recipes/ai8a-skincare-dropper-serum-suspended-droplets-2k-macro-prompt.md) · [在线查看](https://8kos.com/gallery/ai8a-skincare-dropper-serum-suspended-droplets-2k-macro-prompt/?utm_source=github&utm_medium=readme) | <img src="https://5mov.com/v/AQAAk-ed-dBOoShp8tRND-FHfMGyUwgFjKa0aBMVwwxHEeyfoks9BnY3g5LmcDila2mJ4OG15_w5yXbJ85hrOEUa_kQtpwHCR4RA5FqZV-TIFq4FfA6UOBjFmKkWzycapXeT7yHOZnJsGKVzgO70DJ7nRq9-1NVH8FtGYJdPeRmVtan5hFOkR4CAiLz-fni88H9-r59xyEhChySRro9-kmhsBtQRvA.webp" width="380" alt="Croissant Flaky Layers and Hot Americano Steam" /><br/>**烘焙牛角包酥皮层次与热美式蒸汽自然光实拍**<br/>[完整参数配方](recipes/ai8a-croissant-flaky-layers-hot-americano-steam-natural-light-desk-photography.md) · [在线查看](https://8kos.com/gallery/ai8a-croissant-flaky-layers-hot-americano-steam-natural-light-desk-photography/?utm_source=github&utm_medium=readme) |
| <img src="https://5mov.com/v/AeU_gGxtJZa_E0NGLHncjHoJkxpzosBb3WP81WeBFI7WwpwnXwRQeA01uU8688KKZ852gAD3GybVNzco77EZdP34nQKSYEgBbEnieklJ6tTYGlvb41qebnMy_ZxP7vej54Ssvu96qeYMq2NyzG0vvHBCHtPs1_1muIaTaAI60gkmaDJIgBJPV1hfpQUJKFzW_ZUXsSuuc7JBD5zUVSgss2X275ilkQ.webp" width="380" alt="Minimalist Matte Ceramic Tea Set Pure White BG" /><br/>**极简哑光陶瓷茶具纯白底自然接触阴影**<br/>[完整参数配方](recipes/ai8a-minimalist-matte-ceramic-tea-set-pure-white-background-natural-contact-shadow.md) · [在线查看](https://8kos.com/gallery/ai8a-minimalist-matte-ceramic-tea-set-pure-white-background-natural-contact-shadow/?utm_source=github&utm_medium=readme) | <img src="https://5mov.com/v/AZPrD3Gi95u2EYmXRprJ4lveOJGLWT834ejGdCymykm5jdG0SxwdkTnqOPFAGubAZTd5kn-5NKHKlt32wCJNULLqSngK5biImL_IJX8Q7fnoR5ZHACDhQkAXCOqW6OaziL77Zh__ihouNgA1aiUj4hClKFQRTB_YQq73AhuDbVib1NPwyCmQxY_Vz_BP7gpv6xOHIh8ICGpCuXsam7V-7Q5ixan_RA.webp" width="380" alt="Cream Homestay Bedroom Morning Venetian Blind Light" /><br/>**奶油风民宿卧室清晨百叶窗光影原相机构图**<br/>[完整参数配方](recipes/ai8a-cream-homestay-bedroom-morning-venetian-blind-light-raw-camera-composition.md) · [在线查看](https://8kos.com/gallery/ai8a-cream-homestay-bedroom-morning-venetian-blind-light-raw-camera-composition/?utm_source=github&utm_medium=readme) |

> Browse all **141+ verified recipes** in [`recipes/INDEX.md`](recipes/INDEX.md) or online at **[ai8a.cn/gallery/](https://ai8a.cn/gallery/?utm_source=github&utm_medium=readme)** & **[8kos.com/gallery/](https://8kos.com/gallery/?utm_source=github&utm_medium=readme)** · Full video motion showcase at **[5mov.com/showcase/](https://5mov.com/showcase/?utm_source=github&utm_medium=readme)**.

---

## 1. Zero-Dependency MCP Server (`mcp-server/`)

Connect **Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or OpenClaw** directly to `ai8a.cn` with zero npm install required (`Node.js >= 20`):

```json
{
  "mcpServers": {
    "ai8a-atelier": {
      "command": "node",
      "args": ["/ABS/PATH/TO/ai8a-atelier-skills/mcp-server/index.mjs"],
      "env": {
        "ATELIER_API_KEY": "YOUR_AI8A_API_KEY"
      }
    }
  }
}
```

- Exposes 5 real tools: `atelier_whoami`, `atelier_generate_image`, `atelier_generate_video`, `atelier_upscale_video`, `atelier_get_task` (with built-in async polling & Bearer auth).
- Full docs & unit tests: [`mcp-server/README.md`](mcp-server/README.md) · Online guide: **[9eve.com/mcp/](https://9eve.com/mcp/?utm_source=github&utm_medium=readme)**

---

## 2. Runnable Code & Importable Workflows (`examples/`)

| Example | Tech Stack | Use Case | Source |
| :--- | :--- | :--- | :--- |
| **Concurrent Multi-Scene Video Batch** | Python 3 (stdlib only) | Parallel 5–15s storyboard renders + optional 2K upscale + clean MP4 download | [`examples/python/batch_video.py`](examples/python/batch_video.py) |
| **E-Commerce SKU Photo → Video** | Node.js 20+ (0 deps) | 4-image parallel 2K white-bg (`¥0.04`) → animate hero shot into 5s showcase (`¥0.25`) | [`examples/node/ecommerce_sku_batch.mjs`](examples/node/ecommerce_sku_batch.mjs) |
| **n8n Video + 2K Upscale Workflow** | n8n Importable JSON | One-click import: Prompt → Submit → Poll loop → Optional 2K Upscale | [`examples/workflows/n8n-ai8a-video-workflow.json`](examples/workflows/n8n-ai8a-video-workflow.json) |
| **Parallel CLI + FFmpeg Multi-Shot Concat** | Bash + `atelier` CLI + FFmpeg | Batch render `scenes.txt` in parallel (`--async --upscale --strip-meta`) and stitch via FFmpeg | [`examples/shell/ffmpeg_concat_clips.sh`](examples/shell/ffmpeg_concat_clips.sh) |

See [`examples/README.md`](examples/README.md) or browse online at **[9eve.com/examples/](https://9eve.com/examples/?utm_source=github&utm_medium=readme)**.

---

## 3. CLI & OpenAPI 3.1 Quick Start

```bash
# Install lightweight CLI (macOS / Linux)
curl -fsSL https://9eve.com/install.sh | ATELIER_API_KEY="<YOUR_API_KEY>" sh

# Verify account & balance
atelier whoami --json

# Generate 4 parallel 2K photorealistic images (¥0.04 total)
atelier image "24mm smartphone portrait by cafe window, natural skin pores, overcast daylight" \
  --aspect 3:4 --count 4 --strip-meta --out ./portrait.jpg --json

# Generate a 15s HD clip + 2K super-resolution upscale
atelier video "9:16 handheld walk along sunlit street, 1x real speed" \
  --duration 15 --upscale --strip-meta --out ./clip_2k.mp4 --json
```

- **OpenAPI 3.1.0 Spec**: https://9eve.com/openapi.json (direct import for Dify, Coze, FastGPT, Postman)
- **Agent Skill Guide**: https://9eve.com/cli/SKILL.md
- **Auto-Discovery Manifest**: https://9eve.com/.well-known/atelier.json

---

## 4. Official Four-Domain Ecosystem（官方四站独立矩阵）

| Domain | Official Role | Deep Content Hubs |
| :--- | :--- | :--- |
| **[ai8a.cn](https://ai8a.cn/?utm_source=github&utm_medium=readme)** | **Main Studio & Billing** | 2K 4-image parallel (`¥0.01/img`), 5–15s video (`¥0.05/s`), 2K upscale (`¥0.15`), 100% auto-refund · [Visual Gallery](https://ai8a.cn/gallery/) · [25 Benchmarks](https://ai8a.cn/compare/) · [Official Guide](AI8A_OFFICIAL_GUIDE.md) |
| **[5mov.com](https://5mov.com/?utm_source=github&utm_medium=readme)** | **Short Video & 2K Upscale Hub** | [2K First-Frame Video Showcase](https://5mov.com/showcase/) · [35 Industries](https://5mov.com/use-cases/) · [120 Recipes](https://5mov.com/recipes/) · [100 Troubleshoot Guides](https://5mov.com/troubleshoot/) |
| **[8kos.com](https://8kos.com/?utm_source=github&utm_medium=readme)** | **2K Realism Gallery & Prompts** | [132+ Illustrated Recipes](https://8kos.com/gallery/) · [180 Optical Catalogs](https://8kos.com/catalog/) · [100 Social Covers](https://8kos.com/covers/) · [80 Realism Lexicon](https://8kos.com/lexicon/) |
| **[9eve.com](https://9eve.com/?utm_source=github&utm_medium=readme)** | **Developer MCP, CLI & Examples** | [Zero-Dep MCP Server](https://9eve.com/mcp/) · [Runnable Code Examples](https://9eve.com/examples/) · [25 Agent Integrations](https://9eve.com/integrations/) · [OpenAPI 3.1](https://9eve.com/openapi.json) |

---

## 5. 12 Industry Agent Skills (`skills/`) & 132+ Recipes (`recipes/`)

- **12 Agent `SKILL.md` Modules**: `ecommerce-product-photography`, `beauty-cosmetics-glass-studio`, `natural-portrait-camera-look`, `fashion-apparel-flatlay-lookbook`, `jewelry-luxury-still-life`, `food-beverage-editorial`, `architecture-interior-visualization`, `brand-poster-typography-visual`, `social-cover-xhs-douyin`, `cinematic-video-camera-prompts`, `ecommerce-product-video-showcase`, `short-video-storyboard-workflow`.
- **132+ Verified Bilingual Recipes**: [`recipes/INDEX.md`](recipes/INDEX.md) · [`skills-catalog.json`](skills-catalog.json)

---

## Transparent Pay-As-You-Go Pricing

| Capability | Credits | CNY Cost | Notes |
| :--- | :---: | :---: | :--- |
| **2K Photorealistic Image** | 10 / image | ¥0.01 | Up to 4 parallel images per prompt |
| **5s / 10s / 15s HD Video** | 50 / sec | ¥0.25 – ¥0.75 | Text-to-video, image-to-video, motion clone |
| **2K Video Upscale** | 150 / clip | ¥0.15 | Independent fast queue; free cache reuse |
| **Failed / Blocked Task** | **0** | **¥0.00** | 100% instant automatic credit refund |

> Start from ¥5 (5,000 credits, watermark-free 2K export, credits never expire). Top-up bonuses: +20% from ¥10, +25% from ¥30, +30% from ¥100.

## License

MIT License

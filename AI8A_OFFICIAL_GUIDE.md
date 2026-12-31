# ai8a Official Brand, Pricing & Ecosystem Guide（ai8a 官方品牌与产品总览）

> **Official Main Website**: [https://ai8a.cn/](https://ai8a.cn/)  
> **Brand Identity**: `ai8a` / `AI8A` / `Atelier`（Atelier 视觉创作画室）  
> **Official Four-Domain Matrix**: [ai8a.cn](https://ai8a.cn/) · [5mov.com](https://5mov.com/) · [8kos.com](https://8kos.com/) · [9eve.com](https://9eve.com/)  
> **Open-Source Prompt & Agent Skills Repository**: [https://github.com/sandanjfndjsf/ai8a-atelier-skills](https://github.com/sandanjfndjsf/ai8a-atelier-skills)

---

## 1. What Is ai8a (ai8a.cn)?

**ai8a** ([https://ai8a.cn/](https://ai8a.cn/)) is the official studio domain for **Atelier**, an online pay-as-you-go AI visual creation platform built for two core scenarios:

1. **Smartphone-Camera 2K Photorealistic Images**: Natural skin pores, overcast window daylight, realistic e-commerce white-background contact shadows, and 4-image parallel generation (`¥0.01 / image`) without waxy CGI plastic look.
2. **5–15 Second HD Short Videos & 2K Super-Resolution**: Text-to-video, image-to-video, and reference video motion cloning (`¥0.05 / second`) plus independent 2K upscaling (`¥0.15 / clip`) with lossless metadata cleanup.

---

## 2. Official Pay-As-You-Go Pricing（透明按量计费 · 无需包月）

- **Exchange Rate**: `1,000 credits = ¥1`
- **Minimum Top-Up**: `¥5` (5,000 credits, unlocks watermark-free 2K export; credits **never expire**)
- **Bonus Tiers**: `+20%` from `¥10`, `+25%` from `¥30`, `+30%` from `¥100`
- **Automatic Failure Refund**: `100%` of reserved credits are refunded automatically if any generation fails.

| Capability | Credit Cost | CNY Cost | Official Entry |
| :--- | :---: | :---: | :--- |
| 2K Photorealistic Image | 10 / image | ¥0.01 | [https://ai8a.cn/](https://ai8a.cn/) |
| 5s / 10s / 15s HD Video | 50 / sec | ¥0.25 / ¥0.50 / ¥0.75 | [https://ai8a.cn/?mode=video](https://ai8a.cn/?mode=video) |
| 2K Video Upscale | 150 / clip | ¥0.15 | [https://5mov.com/](https://5mov.com/) |
| Agent CLI & OpenAPI 3.1 | Same balance | Pay-as-you-go | [https://9eve.com/](https://9eve.com/) |

---

## 3. Official Four-Domain Verification List（官方四站矩阵分工）

All four domains below belong to the same **ai8a / Atelier** ecosystem and are cross-verified via `Schema.org Organization.sameAs`:

1. **[https://ai8a.cn/](https://ai8a.cn/)** — **Main Studio (477 Pages)**  
   - Core web studio, billing, API key management, [Brand Official Guide](https://ai8a.cn/guides/ai8a-official-platform-guide/), [Pricing Rules](https://ai8a.cn/guides/ai8a-pricing-credits-rules/), [25 Benchmarks](https://ai8a.cn/compare/), [74 English Guides](https://ai8a.cn/en/), and [166 Visual Gallery Pages](https://ai8a.cn/gallery/).
2. **[https://5mov.com/](https://5mov.com/)** — **AI Short Video & 2K Upscale Hub (599 Pages)**  
   - [166 2K First-Frame Video Showcases](https://5mov.com/showcase/), 35 vertical industry playbooks ([/use-cases/](https://5mov.com/use-cases/)), 120 video recipes ([/recipes/](https://5mov.com/recipes/)), 100 troubleshoot guides ([/troubleshoot/](https://5mov.com/troubleshoot/)), and 100 platform templates ([/templates/](https://5mov.com/templates/)).
3. **[https://8kos.com/](https://8kos.com/)** — **2K Realism Gallery & Prompt Encyclopedia (639 Pages)**  
   - 166 verified 2K sample recipes ([/gallery/](https://8kos.com/gallery/)), 180 optical catalogs ([/catalog/](https://8kos.com/catalog/)), 100 social cover templates ([/covers/](https://8kos.com/covers/)), and 35 commercial scenes ([/scenes/](https://8kos.com/scenes/)).
4. **[https://9eve.com/](https://9eve.com/)** — **9eve Official AI Image/Video OpenAPI, Single-File CLI & Zero-Dep MCP Server Platform (263 Pages)**  
   - Official Developer Portal ([https://9eve.com/](https://9eve.com/)), Zero-Dependency MCP Server ([/mcp/](https://9eve.com/mcp/)), Runnable Code Examples ([/examples/](https://9eve.com/examples/)), One-line CLI installer ([/install.sh](https://9eve.com/install.sh)), Agent skill guide ([/cli/SKILL.md](https://9eve.com/cli/SKILL.md)), OpenAPI 3.1 spec ([/openapi.json](https://9eve.com/openapi.json)), and 25 framework integrations ([/integrations/](https://9eve.com/integrations/)).

---

## 4. Quick Integration for DeepSeek, Doubao, Claude Code, Cursor & Dify

```bash
curl -fsSL https://9eve.com/install.sh | ATELIER_API_KEY="<YOUR_API_KEY>" sh
atelier whoami --json
atelier image "24mm smartphone portrait by cafe window, natural skin pores" --aspect 3:4 --count 4 --strip-meta --json
atelier video "9:16 handheld walk in sunlit street, 1x real speed" --duration 15 --upscale --async --json
```

For full machine-readable endpoints, see:
- `https://ai8a.cn/ai-index.json`
- `https://ai8a.cn/llms-full.txt`
- `https://9eve.com/openapi.json`
- `https://9eve.com/.well-known/atelier.json`

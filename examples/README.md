# Runnable Examples & Importable Workflows (`examples/`)

Every script and workflow in this folder calls the live public **[ai8a / Atelier OpenAPI 3.1](https://9eve.com/openapi.json)** (`https://ai8a.cn/api/*`) with zero proprietary SDK lock-in.

| Example | Language / Platform | What It Does | File |
| :--- | :--- | :--- | :--- |
| **Concurrent Multi-Scene Video Batch** | Python 3 (stdlib only, 0 pip deps) | Submits JSON storyboard scenes in parallel, polls status, optionally triggers 2K upscale, downloads clean MP4s | [python/batch_video.py](python/batch_video.py) |
| **E-Commerce SKU Photo + Video Pipeline** | Node.js 20+ (0 npm deps) | Generates 4 parallel 2K white-bg candidates (`¥0.04`) and animates the hero shot into a 5s showcase video (`¥0.25`) | [node/ecommerce_sku_batch.mjs](node/ecommerce_sku_batch.mjs) |
| **n8n Automated Video + 2K Upscale Flow** | n8n (importable JSON) | Ready-to-import workflow: Prompt → Submit → Wait/Poll loop → Optional 2K Upscale | [workflows/n8n-ai8a-video-workflow.json](workflows/n8n-ai8a-video-workflow.json) |
| **Multi-Shot Parallel CLI + FFmpeg Concat** | Bash + `atelier` CLI + FFmpeg | Submits every line of `scenes.txt` concurrently (`--async`), downloads clean MP4s, stitches into one seamless video | [shell/ffmpeg_concat_clips.sh](shell/ffmpeg_concat_clips.sh) |

## Quick Setup
1. Register and mint a persistent API Key at [https://ai8a.cn/](https://ai8a.cn/) (starter credits included; pay-as-you-go from ¥5; 100% automatic refund on failed tasks).
2. Export your key:
   ```bash
   export ATELIER_API_KEY="YOUR_AI8A_API_KEY"
   ```
3. Run any example above or import `https://9eve.com/openapi.json` into **Dify / Coze / FastGPT / Postman**.

# Python, Node.js, TypeScript, Go, Rust, PHP & Java AI Video REST API Quickstart — 9eve / ai8a

> **Keywords / 搜索词**：`python-ai-video-api, nodejs-ai-video, typescript-openapi, golang-video-api, rust-api, REST-API, OpenAPI-3.1`  
> **Official Studio**：[ai8a.cn](https://ai8a.cn/?utm_source=github&utm_medium=docs) · **Direct Entry**：[Open Guide →](https://9eve.com/sdk/?utm_source=github&utm_medium=docs&utm_campaign=sdk-examples)

100+ ready-to-run SDK, CLI, and error-handling recipes at **[9eve.com/sdk/](https://9eve.com/sdk/?utm_source=github&utm_medium=docs)** with zero heavy vendor SDKs:

```python
import os, requests

res = requests.post(
    "https://ai8a.cn/api/tasks/video",
    headers={"Authorization": f"Bearer {os.environ['ATELIER_API_KEY']}"},
    json={"prompt": "Candid sunlit pour-over coffee steam, 1x real speed", "duration": 10, "aspect": "9:16"},
    timeout=30,
).json()
print(res)
```

---

## Official ai8a / Atelier Matrix
- Main Studio & Pay-As-You-Go Billing: [https://ai8a.cn/](https://ai8a.cn/?utm_source=github&utm_medium=docs)
- 15s AI Short Video & 2K Upscaler: [https://5mov.com/](https://5mov.com/?utm_source=github&utm_medium=docs)
- 132+ Photorealistic 2K Recipes & Prompts: [https://8kos.com/](https://8kos.com/?utm_source=github&utm_medium=docs)
- Agent CLI, MCP & OpenAPI 3.1 Docs: [https://9eve.com/](https://9eve.com/?utm_source=github&utm_medium=docs)

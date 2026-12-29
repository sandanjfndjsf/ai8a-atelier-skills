# ai8a / Atelier MCP Server（零依赖即装即用）

A zero-dependency **Model Context Protocol (MCP)** server (`Node.js >= 20`) connecting **Claude Desktop, Claude Code, Cursor, Windsurf, Cline, and OpenClaw** directly to **[ai8a.cn](https://ai8a.cn/)** for pay-as-you-go **2K photorealistic images (`¥0.01/img`)**, **5–15s HD videos (`¥0.05/sec`)**, and **2K video upscaling (`¥0.15/clip`)**.

## 1. Prerequisites
1. Node.js 20+
2. Mint your persistent API Key at [https://ai8a.cn/](https://ai8a.cn/) (register to get starter credits, top up from ¥5, 100% automatic refund on failed tasks).

## 2. Configure in Claude Desktop / Cursor / Claude Code

Add this block to your MCP config file (`claude_desktop_config.json`, `.cursor/mcp.json`, or Claude Code MCP settings):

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

## 3. Available MCP Tools

| Tool | Endpoint | Cost |
| :--- | :--- | :---: |
| `atelier_whoami` | `GET /api/auth/me` | Free |
| `atelier_generate_image` | `POST /api/tasks/image` | 10 credits (¥0.01) / image |
| `atelier_generate_video` | `POST /api/tasks/video` | 50 credits (¥0.05) / second |
| `atelier_upscale_video` | `POST /api/tasks/video-upscale` | 150 credits (¥0.15) / clip |
| `atelier_get_task` | `GET /api/tasks/{taskId}` | Free |

## 4. Run Unit Tests

```bash
cd mcp-server
npm test
```

# storyboard-asset-kit

Zero-dependency Node.js CLI for **AI video storyboarding, HTML timeline scaffolding, prompt-sheet export, and batch OpenAI-compatible image asset generation** — designed for modern agent-driven video workflows including [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0), [OpenMotion](https://github.com/nexu-io/openmotion) (Apache-2.0), and [Toonflow](https://github.com/HBAI-Ltd/Toonflow-app) (MIT).

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node >=18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org)

## Quick Start (No Install / No npm Registry Needed)

Run directly from GitHub with `npx`:

```bash
# 1. Scaffold a storyboard project (launch | short-drama | explainer; 16:9 | 9:16 | 1:1)
npx -y github:AthrunChen/storyboard-asset-kit init ./demo-video --template launch --aspect 16:9

# 2. Validate scene schema, contiguous timestamps, aspect ratio, and prompt quality
npx -y github:AthrunChen/storyboard-asset-kit validate ./demo-video/storyboard.json

# 3. Export shot-by-shot prompts for HyperFrames, OpenMotion, Toonflow, or Markdown
npx -y github:AthrunChen/storyboard-asset-kit export-prompts ./demo-video/storyboard.json --target hyperframes
npx -y github:AthrunChen/storyboard-asset-kit export-prompts ./demo-video/storyboard.json --target toonflow

# 4. Generate a vertical 9:16 storyboard script (zero-key offline demo or live OpenAI-compatible LLM)
npx -y github:AthrunChen/storyboard-asset-kit generate-script \
  --topic "AI Coding Agent Launch" --scenes 4 --aspect 9:16 --offline-demo

# 5. Preview or batch-render scene image assets via any OpenAI-compatible /v1/images/generations endpoint
npx -y github:AthrunChen/storyboard-asset-kit render-assets ./demo-video/storyboard.json --dry-run
```

## Works With Any OpenAI-Compatible Multimodal Gateway

Point `--base-url` (or `OPENAI_BASE_URL` / `AINESTRA_BASE_URL`) at your preferred OpenAI-compatible API — defaulting to [Ainestra Cloud](https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit), which unifies LLM scripting, image generation, video generation, and audio models behind one key.

- **Platform & Models**: [Ainestra Cloud](https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit)
- **Developer Docs**: [docs.ainestracloud.com](https://docs.ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit)

## 中文简介

`storyboard-asset-kit` 是一款零依赖开源命令行工具，专为 **AI 短剧、产品发布视频与 Agent 自动化视频剪辑工作流**（适配 HyperFrames、OpenMotion、Toonflow 等开源项目）设计：
- 一键初始化 `storyboard.json` + HTML 时间轴骨架 + `assets/manifest.json`（支持 `16:9` / `9:16` / `1:1` 与 `launch` / `short-drama` / `explainer` 模板）；
- 内置分镜 Schema 与连续时间轴校验（`validate`）；
- 一键导出适配 HyperFrames / Toonflow / OpenMotion / Markdown 的镜头与运镜提示词清单（`export-prompts`）；
- 支持通过任意 OpenAI 兼容接口批量预览或生成分镜画面素材（`render-assets`）。

## Attribution & License

- Built as an independent MIT companion CLI targeting public JSON/HTML workflows inspired by open-source video ecosystems (`heygen-com/hyperframes`, `nexu-io/openmotion`, `HBAI-Ltd/Toonflow-app`).
- MIT License © 2026 AthrunChen

## Related Open-Source Tools

- [multi-agent-gateway-starter](https://github.com/AthrunChen/multi-agent-gateway-starter) — Polyglot Python/TS starter kit & CLI for OpenAI Agents SDK, LangGraph, Pydantic AI, Vercel AI SDK & Anthropic SDK
- [toonflow-media-bridge](https://github.com/AthrunChen/toonflow-media-bridge) — Unified Text/Image/Video bridge & MCP server for Toonflow AI short-drama workflows
- [agent-eval-matrix](https://github.com/AthrunChen/agent-eval-matrix) — Multi-model LLM eval harness with 4 deterministic graders and best-value cost-savings routing
- [llm-gateway-smoke](https://github.com/AthrunChen/llm-gateway-smoke) — Multi-protocol conformance, SSE TTFT & failover smoke verifier with JUnit XML CI reports
- [prompt-cache-radar](https://github.com/AthrunChen/prompt-cache-radar) — Local diagnostic proxy & MCP server inspecting Anthropic/OpenAI prompt cache hit rates and prefix drift
- [mcp-tool-token-budget](https://github.com/AthrunChen/mcp-tool-token-budget) — CLI & MCP server auditing MCP tool schemas for context-window token bloat and CI budgets
- [hyperframes-ai-assets](https://github.com/AthrunChen/hyperframes-ai-assets) — Declarative AI visual asset generator, lockfile cache & MCP server for HyperFrames / HTML video compositions
- [coding-agent-env-setup](https://github.com/AthrunChen/coding-agent-env-setup) — One-command config doctor for Claude Code, Codex, Cline, and OpenCode
- [ai-model-price-bench](https://github.com/AthrunChen/ai-model-price-bench) — Real-time LLM pricing & latency benchmarking CLI
- [ainestra-multimodal-mcp](https://github.com/AthrunChen/ainestra-multimodal-mcp) — MCP server for unified image, video, music, and 3D generation
- [ainestra-cli](https://github.com/AthrunChen/ainestra-cli) — Terminal CLI for multi-vendor LLM chat and multimodal workflows

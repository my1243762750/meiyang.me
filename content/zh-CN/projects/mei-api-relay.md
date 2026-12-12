---
title: "MEI 中转"
description: "自托管的 OpenAI 兼容 API 网关，为多个客户端提供统一模型入口，并集成模型广场、密钥管理和用量看板。"
tags: [New API, Astro Starlight, Nginx, SQLite, Docker]
date: "2026-12-13"
featured: true
slug: "mei-api-relay"
image: "/projects/mei-api-relay/home.png"
demo: "https://meiyang886.top/"
source: "https://github.com/my1243762750/mei-api-relay"
---

## 功能亮点

- **统一模型入口**：通过 OpenAI 兼容接口接入 Codex CLI、OpenClaw 和其他客户端。
- **模型与用量**：在模型广场查找可用模型，在控制台管理 API 密钥并查看用量。
- **接入文档**：用 Astro Starlight 整理连接参数、兼容接口和客户端配置说明。

网关基于 New API。项目使用 Nginx 处理 HTTPS 入口，使用 SQLite 存储应用数据，并提供 Docker Compose 部署配置。

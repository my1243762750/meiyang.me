---
title: "MEI API Relay"
description: "A self-hosted, OpenAI-compatible API gateway with one model endpoint for multiple clients, a model catalog, API key management, and usage reporting."
tags: [New API, Astro Starlight, Nginx, SQLite, Docker]
date: "2026-12-13"
featured: true
slug: "mei-api-relay"
image: "/projects/mei-api-relay/home.png"
demo: "https://meiyang886.top/"
source: "https://github.com/my1243762750/mei-api-relay"
---

## Features

- **Shared model endpoint**. Connect Codex CLI, OpenClaw, and other clients through an OpenAI-compatible API.
- **Models and usage**. Browse the model catalog, manage API keys, and review usage in the dashboard.
- **Integration guide**. The Astro Starlight documentation covers connection settings, compatible endpoints, and client configuration.

The gateway builds on New API. Nginx handles HTTPS, SQLite stores application data, and Docker Compose packages the services for deployment.

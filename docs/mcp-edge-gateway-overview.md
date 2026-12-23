# mcp-edge-gateway

## English

Practical, didactic summary with direct analogies and the essential commands to run it.

**mcp-edge-gateway**

Connects AIs to external tools at the edge.

Quick analogy: Building receptionist.

Repository: https://github.com/lucianodias-eng-suncode/mcp-edge-gateway

### What it does / Purpose

A stateless Model Context Protocol (MCP) server that runs at the edge on Cloudflare Workers, with no traditional server kept on 24/7. When an AI calls one of its tools, the gateway first checks the request (argument schema, allowed origin, bearer token when configured, and body size) and only then runs the tool, with very low latency and access control.

### Simple analogy

Imagine a very fast receptionist at the entrance of a building. When a robot (the AI) wants something inside (a database or an API), it does not wander the corridors alone: it asks the receptionist, who checks its badge and handles the request on the spot.

### How to run / Where and commands

- **Where:** Locally on your machine (Node.js 22+ and Wrangler) or published as a Cloudflare Worker.
- **Commands:**

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway
cd mcp-edge-gateway
npm ci
npm test             # run the tests
npm run dev          # run locally (http://localhost:8787)
npm run deploy       # publish your own copy (see the note below)
```

Before deploying your own copy: in `wrangler.toml`, delete the `routes` line and set `workers_dev = true`, then run `npx wrangler login`. You only need your own Cloudflare account.

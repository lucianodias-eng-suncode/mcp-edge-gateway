# MCP Edge Gateway

**Documents, English · Português · Français:** [Project brief](mcp-edge-gateway-dec-2026.pdf) · [User manual](docs/mcp-edge-gateway-manual-dec-2026.pdf) · [Quick guide](docs/mcp-edge-gateway-quick-guide-dec-2026.pdf)

**A stateless Model Context Protocol (MCP) server on Cloudflare Workers that validates every tool call: schema, origin, bearer token and payload size.**

[![CI](https://github.com/lucianodias-eng-suncode/mcp-edge-gateway/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucianodias-eng-suncode/mcp-edge-gateway/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![node](https://img.shields.io/badge/node-%E2%89%A522-339933) ![MCP%20SDK](https://img.shields.io/badge/MCP%20SDK-2.6.0-5b3fd8) ![Cloudflare](https://img.shields.io/badge/Cloudflare-Workers-f38020)

Part of the [engineering portfolio index](https://github.com/lucianodias-eng-suncode/suncode-portfolio). This repository is self-contained. Tested in CI on Linux, macOS and Windows, on Node 22 and 26.

> Quick guide: [Markdown](docs/mcp-edge-gateway-overview.md)

**User guide:** [English](docs/USER-GUIDE.md)

## Overview

- **Problem:** an MCP server exposes tools to AI clients. Without checks at the edge, malformed arguments, foreign origins and oversized bodies reach the tool logic.
- **Solution:** a small gateway built on the official MCP SDK (v2). It serves both the `2026-07-28` stateless revision and clients that still use the 2025 `initialize` handshake. Two example tools show the pattern: `review_service_spec` and `screen_untrusted_input`.
- **Evidence, not claims:** the tests start the server and call it with a real MCP client from the SDK, on both protocol eras. CI also runs `wrangler deploy --dry-run` and an end-to-end smoke script.

## Architecture and stack

JavaScript (ES modules), Cloudflare Workers, `@modelcontextprotocol/server` 2.6.0, Zod 4 for schemas, Wrangler 4 for local development and packaging.

```mermaid
flowchart LR
  C["MCP client"] -->|Streamable HTTP /mcp| O{"Origin check"}
  O --> A{"Bearer token<br/>(when configured)"}
  A --> S{"Body size limit"}
  S --> H["SDK handler<br/>schema validation"]
  H --> T1["review_service_spec"]
  H --> T2["screen_untrusted_input"]
```

| Decision | Why |
|---|---|
| Official SDK instead of hand-rolled JSON-RPC | Protocol revisions, notifications and error codes are handled by the maintained implementation. |
| Stateless server | No session store; any isolate can answer any request. |
| Schema validation with Zod | Invalid tool arguments never reach the business logic. |
| Protocol-free tool logic (`src/tools.js`) | Testable and reusable outside MCP. |

## Run and verify locally

Requires Node 22 or newer. No API keys or cloud account needed.

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway && cd mcp-edge-gateway
npm ci && npm test
npm run dev       # http://localhost:8787  (status page /, JSON /health, MCP endpoint /mcp)
```

End-to-end check: `scripts/smoke.sh` (local) or `scripts/smoke.sh <url>` (deployed). Try it with the MCP Inspector (`npx @modelcontextprotocol/inspector`), transport **Streamable HTTP**.

| Claim | Evidence |
|---|---|
| Works with real MCP clients on both protocol eras | [`test/gateway.test.js`](test/gateway.test.js): `lists and calls tools` |
| Invalid arguments are rejected | same file: `rejects arguments that violate the schema` |
| Origin, token and size limits are enforced | [`src/index.js`](src/index.js), test `enforces origin, token and payload limit` |

## Security and governance

- Origin allow-list (`ALLOWED_ORIGIN_HOSTS`), constant-time bearer-token comparison and a hard body-size limit that does not trust `Content-Length`.
- Security headers on every response. The token is a Wrangler secret (`npx wrangler secret put MCP_AUTH_TOKEN`) and is never committed.
- Without `MCP_AUTH_TOKEN` the server is **open** (demo mode). Set it before exposing it.
- A static bearer token is not OAuth. For multi-user production use MCP authorization (OAuth).
- `screen_untrusted_input` is a heuristic signal, **not** a prompt-injection firewall.
- No rate limiting is built in; add Cloudflare rate limiting in front.

## Demo and next steps

- **Live demo:** https://mcp-demo.digitalprojects.dev (read-only; GET / and GET /health return HTTP 200, GET /mcp answers MCP requests; checked on 2026-12-18 with scripts/smoke.sh).
- **Public routes:** `/` is a minimal status page, `/health` returns `{"status":"ok","name","version","routes"}`, `/mcp` is the MCP endpoint (Streamable HTTP, use an MCP client).
- **Not implemented yet:** OAuth-based MCP authorization, built-in rate limiting.

## Project documentation

- [Architecture decisions](docs/adr/0001-key-architecture-decisions.md)
- [Contributing](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)

## Deploy your own copy (optional)

You do not need any account with us to use, clone or test this project. To publish your own copy, you only need your own Cloudflare account. In `wrangler.toml`, delete the `routes` line and set `workers_dev = true`, then run:

```bash
npx wrangler login
npm run deploy
```

Your copy will be published on your own `workers.dev` address.

The demo sets no `MCP_AUTH_TOKEN`, so `/mcp` is open. It is safe to leave open because both tools only analyse the text they receive and nothing is stored. Set the token (`npx wrangler secret put MCP_AUTH_TOKEN`) before adding any tool that reads or changes data.

## Contact

contact@digitalprojects.dev

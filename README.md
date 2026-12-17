# MCP Edge Gateway

[![CI](https://github.com/lucianodias-eng-suncode/mcp-edge-gateway/actions/workflows/ci.yml/badge.svg)](https://github.com/lucianodias-eng-suncode/mcp-edge-gateway/actions/workflows/ci.yml)

Part of the [engineering portfolio index](https://github.com/lucianodias-eng-suncode/suncode-portfolio). This repository is self-contained.

A small, stateless **Model Context Protocol** server on **Cloudflare Workers**, built on the official TypeScript SDK v2. It serves both the `2026-07-28` stateless revision and clients that still use the 2025 `initialize` handshake.

Tested in CI on Linux, macOS and Windows.

## Verify in two minutes

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway && cd mcp-edge-gateway
npm ci && npm test        # Node 22+
```

No API keys or cloud account needed.

| Claim | Evidence |
|---|---|
| Works with real MCP clients on both protocol eras | [`test/gateway.test.js`](test/gateway.test.js): `lists and calls tools` |
| Invalid arguments are rejected | same file: `rejects arguments that violate the schema` |
| Origin, token and size limits are enforced | [`src/index.js`](src/index.js), test `enforces origin, token and payload limit` |

```mermaid
flowchart LR
  C["MCP client"] -->|Streamable HTTP /mcp| O{"Origin check"}
  O --> A{"Bearer token<br/>(when configured)"}
  A --> S{"Body size limit"}
  S --> H["SDK handler<br/>schema validation"]
  H --> T1["review_service_spec"]
  H --> T2["screen_untrusted_input"]
```

## Run locally

```bash
npm run dev       # http://localhost:8787/mcp  (health check: /health)
```

End-to-end check: `scripts/smoke.sh` (local) or `scripts/smoke.sh <url>` (deployed).

Try it with the MCP Inspector (`npx @modelcontextprotocol/inspector`), transport **Streamable HTTP**.

## Design decisions

| Decision | Why |
|---|---|
| Official SDK instead of hand-rolled JSON-RPC | Protocol revisions, notifications and error codes are handled by the maintained implementation. |
| Stateless server | No session store; any isolate can answer any request. |
| Schema validation with Zod | Invalid tool arguments never reach the business logic. |
| Protocol-free tool logic (`src/tools.js`) | Testable and reusable outside MCP. |

## Security notes and limits

- Without the `MCP_AUTH_TOKEN` secret the server is **open** (demo mode). Set it before exposing it.
- A static bearer token is not OAuth. For multi-user production use MCP authorization (OAuth).
- `screen_untrusted_input` is a heuristic signal, **not** a prompt-injection firewall.
- No rate limiting is built in; add Cloudflare rate limiting in front.

## Contact

contact@digitalprojects.dev

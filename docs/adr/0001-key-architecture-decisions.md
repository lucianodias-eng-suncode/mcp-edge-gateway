# ADR 0001: Key architecture decisions

- Status: Accepted
- Date: 18 December 2026
- Scope: records decisions that are already present in the code, the tests and the CI of this repository on this date. It does not propose anything new.

## Context

An MCP server exposes tools to AI clients. The gateway must check what reaches the tool code, run on Cloudflare Workers, and stay small enough to audit.

## Decisions

1. **Use the official MCP SDK (v2), not hand-written JSON-RPC.** `src/index.js` builds the server with `McpServer` and `createMcpHandler` from `@modelcontextprotocol/server`. Protocol revisions, notifications and error codes are handled by the maintained implementation. Cost: the gateway follows the SDK's release cadence.
2. **Keep the gateway stateless.** The code stores no session. Any Worker isolate can answer any request. Evidence: the test passes for both the 2025 handshake and the `2026-07-28` stateless revision (`test/gateway.test.js`).
3. **Validate tool arguments with Zod schemas** declared at tool registration, so invalid arguments never reach the tool logic. Both tools are annotated `readOnlyHint`.
4. **Keep tool logic free of protocol code.** `src/tools.js` holds pure functions (`reviewServiceSpec`, `screenUntrustedInput`) that are testable without MCP.
5. **Run the edge checks before the SDK handler**, in this order: path (`/`, `/health` and `/mcp` only; `/` is a static status page and `/health` returns the name, version and public routes), browser `Origin` allow-list (`ALLOWED_ORIGIN_HOSTS`, default `localhost,127.0.0.1`), bearer token when `MCP_AUTH_TOKEN` is set, then a body-size limit (`MAX_PAYLOAD_BYTES`, default 32768 bytes) enforced while reading the stream rather than trusting `Content-Length`. Security headers are added to every response.
6. **Compare the token in constant time.** Both values are hashed with SHA-256 and compared byte by byte without early exit (`sameSecret`).
7. **Stay open when no token is configured.** Without the `MCP_AUTH_TOKEN` secret the server accepts any caller. This is demo mode and is documented in the README. The token is set as a Wrangler secret and never committed.
8. **Label the screening tool honestly.** `screen_untrusted_input` matches four known phrasings, normalises text with NFKC and returns `method: "heuristic-pattern-match"`. It is a signal, not a boundary.
9. **Test with a real MCP client wired into the Worker's `fetch`.** No network is used. CI also runs `scripts/smoke.sh` and `npx wrangler deploy --dry-run` on Linux, macOS and Windows with Node 22 and 26. The Worker is not deployed from CI.

## Consequences

- Small surface, easy to audit; protocol compatibility depends on the SDK.
- Not suitable for multi-user production as is: a static bearer token is not OAuth, and no rate limiting is built in.

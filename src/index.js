/**
 * MCP Edge Gateway: a stateless Model Context Protocol server on Cloudflare
 * Workers, built on the official TypeScript SDK (v2).
 */
import { McpServer, createMcpHandler, originValidationResponse } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { reviewServiceSpec, screenUntrustedInput } from "./tools.js";
import pkg from "../package.json" with { type: "json" };

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Cache-Control": "no-store",
};
const DEFAULT_MAX_BYTES = 32_768;
const PUBLIC_ROUTES = ["/", "/health", "/mcp"];

const STATUS_PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pkg.name}</title></head><body>
<h1>${pkg.name}</h1>
<p>Status: ok. Version ${pkg.version}.</p>
<p>A stateless Model Context Protocol server on Cloudflare Workers. Read-only demo: its two tools only analyse the text they receive and store nothing.</p>
<ul><li><a href="/health">/health</a>: JSON status</li><li>/mcp: MCP endpoint (Streamable HTTP, use an MCP client)</li></ul>
<p><a href="https://github.com/lucianodias-eng-suncode/mcp-edge-gateway">Source code and documentation</a></p>
</body></html>`;

const asText = (data) => ({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }] });

function buildServer() {
  const server = new McpServer({ name: pkg.name, version: pkg.version });

  server.registerTool(
    "review_service_spec",
    {
      description: "Reviews a service declaration for authentication and rate limiting.",
      inputSchema: z.object({
        serviceName: z.string().min(1).max(100).describe("Service or Worker identifier"),
        hasAuth: z.boolean().describe("Whether authentication is enforced"),
        rateLimitRpm: z.number().int().positive().optional().describe("Requests per minute limit"),
      }),
      annotations: { readOnlyHint: true },
    },
    async (args) => asText(reviewServiceSpec(args)),
  );

  server.registerTool(
    "screen_untrusted_input",
    {
      description: "Heuristically flags known prompt-injection phrasings in untrusted text.",
      inputSchema: z.object({ rawInput: z.string().max(16_000) }),
      annotations: { readOnlyHint: true },
    },
    async (args) => asText(screenUntrustedInput(args)),
  );

  return server;
}

const mcp = createMcpHandler(buildServer);

function reply(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...SECURITY_HEADERS, ...extra },
  });
}

async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all(
    [a, b].map(async (v) => new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(v)))),
  );
  return x.reduce((diff, byte, i) => diff | (byte ^ y[i]), 0) === 0;
}

/** Reads the body while enforcing a hard size limit, whatever Content-Length says. */
async function readLimited(request, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > limit) return null;
    chunks.push(chunk);
  }
  return new Blob(chunks);
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(STATUS_PAGE, {
        headers: { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'none'", ...SECURITY_HEADERS },
      });
    }
    if (url.pathname === "/health" && request.method === "GET") {
      return reply(200, { status: "ok", name: pkg.name, version: pkg.version, routes: PUBLIC_ROUTES });
    }
    if (url.pathname !== "/mcp") return reply(404, { error: "Not found" });

    // DNS-rebinding defense: a browser Origin must be explicitly allowed.
    const allowed = (env.ALLOWED_ORIGIN_HOSTS ?? "localhost,127.0.0.1").split(",");
    const rejected = originValidationResponse(request, allowed);
    if (rejected) return rejected;

    // Bearer token, enforced whenever the MCP_AUTH_TOKEN secret is configured.
    if (env.MCP_AUTH_TOKEN) {
      const given = request.headers.get("Authorization") ?? "";
      if (!(await sameSecret(given, `Bearer ${env.MCP_AUTH_TOKEN}`))) {
        return reply(401, { error: "Unauthorized" }, { "WWW-Authenticate": "Bearer" });
      }
    }

    let forwarded = request;
    if (request.method === "POST") {
      const body = await readLimited(request, Number(env.MAX_PAYLOAD_BYTES) || DEFAULT_MAX_BYTES);
      if (body === null) return reply(413, { error: "Payload too large" });
      forwarded = new Request(request.url, { method: "POST", headers: request.headers, body });
    }

    const response = await mcp.fetch(forwarded);
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
    return new Response(response.body, { status: response.status, headers });
  },
};

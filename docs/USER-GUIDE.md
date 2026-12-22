# mcp-edge-gateway: User guide

## Who it is for

Developers who want a validated MCP server on Cloudflare Workers. No cloud account is needed to try it.

## Get it

Download [mcp-edge-gateway.zip](https://github.com/lucianodias-eng-suncode/mcp-edge-gateway/releases/latest/download/mcp-edge-gateway.zip) and unzip it.

## 1. Install and test

In the unzipped folder, with Node.js 22 or newer:

```bash
npm ci
npm test
```

## 2. Run it

Start the server, then open http://localhost:8787 (status page); the MCP endpoint is `/mcp`.

```bash
npm run dev
```

## Good to know

- The two tools are examples.
- Configure a bearer token before exposing the server to the internet.

## Help

Open an issue in this repository or write to contact@digitalprojects.dev.

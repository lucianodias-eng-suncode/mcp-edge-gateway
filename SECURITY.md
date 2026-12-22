# Security

## Reporting a vulnerability

Report it privately to contact@digitalprojects.dev. Please include the steps to reproduce, the affected commit and the impact you see. Do not open a public issue first. Reports are answered in good faith. There is no bug bounty program.

## Supported versions

Only the latest commit on `main` is maintained. There are no tagged releases.

## Scope

In scope: The gateway code in `src/` (origin check, bearer-token check, body-size limit, security headers, tool input validation) and its dependencies as pinned in `package-lock.json`.

Out of scope (documented limits, not vulnerabilities):

- Running without the `MCP_AUTH_TOKEN` secret: the server is open by design in demo mode and the README says so.
- Bypassing `screen_untrusted_input`: it is a heuristic signal, not a security boundary.
- Missing rate limiting or OAuth: documented as not implemented.

## Design

Origin allow-list (`ALLOWED_ORIGIN_HOSTS`), constant-time bearer-token comparison, a hard request-body limit (`MAX_PAYLOAD_BYTES`, default 32768 bytes) that does not trust `Content-Length`, schema validation of tool arguments with Zod, and security headers on every response. The token is a Wrangler secret and is never committed.

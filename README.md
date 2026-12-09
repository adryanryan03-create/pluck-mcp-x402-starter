# Pluck MCP + x402 Starter

A clean, working starter kit for building an AI agent on
[Pluck](https://plucklive.com) — ecommerce & TikTok Shop APIs for autonomous
agents, exposed as 16 pay-per-call endpoints plus an official MCP server.

> Built as an open-source example for a Pluck Taskmarket bounty.

## What Pluck is

- **16 pay-per-call APIs** on Base USDC via [x402 v2](https://plucklive.com/agents)
  (`$0.002–$0.05/call`): URL-to-Markdown, email verify, domain intel, GitHub
  repo intel, Reddit threads, Shopify extract, SEO/GEO audit, TikTok hook
  scorer, and more.
- **Free preview mirrors** at `https://plucklive.com/api/v1/*` — same shapes,
  no key, no payment. This starter uses only the free previews.
- **Official MCP server** (registry `com.plucklive/pluck`):
  `https://plucklive.com/api/mcp`
- Docs & API list: https://plucklive.com/agents

## Use it with Claude Code / Cursor (MCP)

One-line install:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Or paste this into Claude Desktop / Cursor / Codex (`mcp.json` in this repo):

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

## Use it from Node.js (free preview, no key)

Requires Node.js 18+ (uses the built-in `fetch`). No dependencies, no install.

```bash
node examples/url-markdown.js https://example.com
```

This calls three live free-preview endpoints and prints their JSON:

- `GET /api/v1/url-markdown?url=...` — clean Markdown, title, headings,
  price, links & JSON-LD from any public URL.
- `GET /api/v1/email-verify?email=...` — live DNS MX lookup, syntax,
  disposable/role check.
- `GET /api/v1/domain-intel?domain=...` — DNS, SPF/DMARC, HTTPS security
  headers.

Real output captured live on 2026-12-09 — see
[`examples/sample-output.txt`](examples/sample-output.txt):

```
== url-markdown ==
{
  "url": "https://example.com/",
  "title": "Example Domain",
  "markdown": "Example Domain \n \nThis domain is for use in documentation examples...",
  "wordCount": 27,
  "latencyMs": 20
}
```

## Going paid (optional)

The same endpoints exist as pay-per-call x402 v2 routes under
`/api/x402/*`. A bare call returns `402 Payment Required` with an x402
challenge (Base USDC, e.g. `$0.002` for url-markdown) or accepts an
`x-pluck-key` header. Inspect any challenge live:

```bash
curl -i "https://plucklive.com/api/x402/shopify-extract?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
```

Honest notes from testing on 2026-12-09:

- Free `/api/v1/*` previews work with no key and return real data in
  ~1–25 ms for the three endpoints above.
- The MCP server answers `initialize` as `pluck-mcp` v1.2.0.
- Paid x402 calls need a Base USDC wallet (or a `$5` one-time Pluck Pro key);
  this starter deliberately spends nothing — upgrade only if you need the
  paid-only endpoints (TikTok script/compliance, competitor audit,
  product-pack).

## License

MIT — see [LICENSE](LICENSE).

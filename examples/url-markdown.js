// Pluck free-preview example (no API key, no payment).
// Calls Pluck's free /api/v1/* preview mirrors — the same endpoints the
// paid /api/x402/* routes expose behind an x402 v2 (Base USDC) challenge.
// Run: node examples/url-markdown.js [url]
const BASE = "https://plucklive.com/api/v1";

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const url = process.argv[2] || "https://example.com";
  const md = await get(`/url-markdown?url=${encodeURIComponent(url)}`);
  console.log("== url-markdown ==");
  console.log(JSON.stringify(md, null, 2));
  const email = await get(`/email-verify?email=${encodeURIComponent("hello@example.com")}`);
  console.log("== email-verify ==");
  console.log(JSON.stringify(email, null, 2));
  const intel = await get(`/domain-intel?domain=${encodeURIComponent("example.com")}`);
  console.log("== domain-intel ==");
  console.log(JSON.stringify(intel, null, 2));
}

main().catch((e) => { console.error(e.message); process.exit(1); });

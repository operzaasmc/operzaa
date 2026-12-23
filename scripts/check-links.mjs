#!/usr/bin/env node
/**
 * Site QA crawler.
 * Usage:  node scripts/check-links.mjs [baseUrl]   (default http://localhost:3000)
 *
 * Crawls every internal link reachable from "/" and the sitemap, then checks:
 *  - HTTP status 200 for every internal URL (and anchors point to real ids)
 *  - exactly one <h1>, a <title>, a meta description and a canonical link per page
 *  - unique titles and descriptions across pages
 *  - every JSON-LD block parses as JSON
 *  - <img> elements have alt attributes
 */

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const seen = new Map(); // path -> { status, html }
const queue = ["/"];
const problems = [];

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return m ? m[1] : null;
};

function extractLinks(html) {
  const out = new Set();
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (href.startsWith("/") && !href.startsWith("//")) out.add(href);
  }
  return [...out];
}

async function fetchPath(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  const type = res.headers.get("content-type") || "";
  const html = type.includes("text/html") ? await res.text() : "";
  return { status: res.status, html };
}

// Seed with sitemap URLs
try {
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = new URL(m[1]);
    queue.push(u.pathname);
  }
} catch (e) {
  problems.push(`Could not read sitemap: ${e.message}`);
}

const anchorChecks = [];

while (queue.length) {
  const raw = queue.shift();
  const [pathAndQuery, hash] = raw.split("#");
  const path = pathAndQuery.split("?")[0] || "/";
  if (hash) anchorChecks.push({ path, hash, from: raw });
  if (seen.has(path)) continue;
  let result;
  try {
    result = await fetchPath(path);
  } catch (e) {
    problems.push(`${path}: request failed (${e.message})`);
    seen.set(path, { status: 0, html: "" });
    continue;
  }
  seen.set(path, result);
  if (result.status !== 200) {
    problems.push(`${path}: HTTP ${result.status}`);
    continue;
  }
  for (const link of extractLinks(result.html)) queue.push(link);
}

// Per-page SEO checks
const titles = new Map();
const descriptions = new Map();
for (const [path, { status, html }] of seen) {
  if (status !== 200 || !html) continue;
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) problems.push(`${path}: expected 1 <h1>, found ${h1s}`);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1];
  if (!title) problems.push(`${path}: missing <title>`);
  else titles.set(title, [...(titles.get(title) || []), path]);

  const descTag = html.match(/<meta[^>]+name="description"[^>]*>/i)?.[0];
  const desc = descTag ? attr(descTag, "content") : null;
  if (!desc) problems.push(`${path}: missing meta description`);
  else descriptions.set(desc, [...(descriptions.get(desc) || []), path]);

  if (!/<link[^>]+rel="canonical"/i.test(html) && !path.startsWith("/_")) problems.push(`${path}: missing canonical`);

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      problems.push(`${path}: invalid JSON-LD`);
    }
  }

  for (const m of html.matchAll(/<img\s[^>]*>/gi)) {
    if (!/\salt="/i.test(m[0])) problems.push(`${path}: <img> without alt`);
  }
}

for (const [t, paths] of titles) if (paths.length > 1) problems.push(`Duplicate title "${t}" on ${paths.join(", ")}`);
for (const [d, paths] of descriptions)
  if (paths.length > 1) problems.push(`Duplicate description on ${paths.join(", ")}: "${d.slice(0, 60)}…"`);

// Anchor targets
for (const { path, hash, from } of anchorChecks) {
  const page = seen.get(path);
  if (!page?.html) continue;
  if (!new RegExp(`id="${hash}"`).test(page.html)) problems.push(`Broken anchor ${from} (no id="${hash}" on ${path})`);
}

const pages = [...seen.entries()].filter(([, v]) => v.status === 200 && v.html).length;
console.log(`Crawled ${seen.size} URLs (${pages} HTML pages) from ${base}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of [...new Set(problems)]) console.log(`  ✗ ${p}`);
  process.exitCode = 1;
} else {
  console.log("✓ No problems found: all links resolve, every page has one H1, title, description, canonical and valid JSON-LD.");
}

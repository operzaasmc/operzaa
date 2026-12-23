import "server-only";
import { NextResponse } from "next/server";

/**
 * Shared guard for the lead API routes (/api/contact, /api/assessment).
 * Rejects anything that isn't a small JSON object, and applies a simple
 * per-IP rate limit, before any validation or delivery happens.
 */

const MAX_BYTES = 32 * 1024; // a real submission is a few KB at most
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 10;

/**
 * In-memory limiter. It protects a single server instance (a VPS or a warm
 * serverless instance) from bursts. For hard limits across many instances, add
 * a platform rule (e.g. Vercel Firewall) or a shared store such as Upstash Redis.
 */
const hits = new Map<string, number[]>();

/**
 * The client IP as reported by the host or proxy (Vercel, Netlify, nginx and
 * `next start` all set x-forwarded-for). If no IP is available, return null
 * rather than putting every visitor in one shared bucket.
 */
function clientKey(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || null;
}

function rateLimited(key: string | null) {
  if (!key) return false;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

const fail = (status: number, message: string) => ({
  ok: false as const,
  response: NextResponse.json({ ok: false, message }, { status }),
});

export async function readLeadRequest(
  request: Request,
): Promise<{ ok: true; body: Record<string, unknown> } | { ok: false; response: NextResponse }> {
  const type = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!type.startsWith("application/json")) return fail(415, "Invalid request.");

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return fail(413, "Your message is too long.");

  if (rateLimited(clientKey(request))) {
    return fail(429, "Too many submissions in a short time. Please wait a few minutes and try again.");
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return fail(400, "Invalid request.");
  }
  if (new TextEncoder().encode(text).byteLength > MAX_BYTES) return fail(413, "Your message is too long.");

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, "Invalid request.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "Invalid request.");

  return { ok: true, body: body as Record<string, unknown> };
}

import "server-only";

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
// ponytail: in-memory, per serverless instance; it stops casual loops, not a botnet.
// Move to Upstash/KV if the inbox ever gets flooded.
const hits = new Map<string, number[]>();

/** True when this key (an IP) sent more than 5 requests in the last 10 minutes. */
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > LIMIT;
}

export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

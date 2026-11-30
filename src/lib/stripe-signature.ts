import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Stripe webhook signature check (same algorithm as stripe.webhooks.constructEvent), without the SDK:
// header "t=<unix>,v1=<hex hmac>", HMAC-SHA256 of "<t>.<raw body>" with the endpoint secret.
const TOLERANCE_S = 300;

export function isValidStripeSignature(body: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=", 2) as [string, string]));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > TOLERANCE_S) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest();
  // A header can carry several v1 values while a secret is being rolled.
  return header.split(",").filter((p) => p.startsWith("v1=")).some((p) => {
    const given = Buffer.from(p.slice(3), "hex");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

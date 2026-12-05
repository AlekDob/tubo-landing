import { isEmail, isPlatform, type Platform } from "./subscribe";

// Shared by the /feedback form (client) and /api/feedback (server), so both agree on the payload.
export const USES = ["Music", "Videos", "Tutorials while working", "Something else"] as const;
export type Use = (typeof USES)[number];
export const MAX_TEXT = 2000;

export interface FeedbackPayload {
  improve: string;
  like: string;
  use: Use | "";
  platform: Platform;
  email: string;
  /** Honeypot: hidden from people, bots fill it. Any value means "drop silently". */
  website: string;
}

const text = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, MAX_TEXT) : "");

// Trust boundary: only "what to improve" is required; everything else falls back to empty.
export function parseFeedback(body: unknown): FeedbackPayload | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const improve = text(b.improve);
  const email = text(b.email).toLowerCase();
  if (improve.length < 3 || !isPlatform(b.platform) || (email && !isEmail(email))) return null;
  const use = USES.includes(b.use as Use) ? (b.use as Use) : "";
  return { improve, like: text(b.like), use, platform: b.platform, email, website: text(b.website) };
}

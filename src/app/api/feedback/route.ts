import { NextResponse, type NextRequest } from "next/server";
import { formatWhen, sendNotification } from "@/emails/notify";
import { parseFeedback, type FeedbackPayload } from "@/lib/feedback";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

const PLATFORM_NAME = { macos: "macOS", linux: "Linux", windows: "Windows" } as const;

// Feedback is not stored anywhere: it only becomes an email to Alek (reply goes to the visitor).
function notify(f: FeedbackPayload, country: string) {
  const message = [`Da migliorare:\n${f.improve}`, f.like && `Cosa piace:\n${f.like}`].filter(Boolean).join("\n\n");
  return sendNotification({
    eyebrow: "Feedback",
    title: "Qualcuno ha scritto su Tubo.",
    subject: `Feedback Tubo · ${f.email || "anonimo"} · ${country}`,
    message,
    replyTo: f.email || undefined,
    rows: [
      ["Email", f.email || "Non lasciata"],
      ["Sistema", PLATFORM_NAME[f.platform]],
      ["Lo usa per", f.use || "Non detto"],
      ["Paese", country],
      ["Quando", formatWhen(new Date())],
    ],
  });
}

export async function POST(req: NextRequest) {
  const input = parseFeedback(await req.json().catch(() => null));
  if (!input) return NextResponse.json({ error: "invalid" }, { status: 400 });
  // Bots get a fake success, so they have no signal to adapt to.
  if (input.website) return NextResponse.json({ ok: true });
  if (isRateLimited(clientIp(req.headers))) return NextResponse.json({ error: "rate-limited" }, { status: 429 });

  const sent = await notify(input, req.headers.get("x-vercel-ip-country") ?? "sconosciuto");
  return NextResponse.json({ ok: sent }, { status: sent ? 200 : 502 });
}

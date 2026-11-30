import { NextResponse, type NextRequest } from "next/server";
import { formatWhen, sendNotification } from "@/emails/notify";
import { isValidStripeSignature } from "@/lib/stripe-signature";

// Stripe calls this on checkout.session.completed; Alek gets an email for every coffee.
// The Stripe account also sells other things: only sessions from Tubo's Payment Links
// (metadata app=tubo, copied from the link to the session) send an email.
interface CheckoutSession {
  amount_total: number | null;
  currency: string | null;
  metadata: Record<string, string> | null;
  customer_details: { email: string | null; name: string | null; address: { country: string | null } | null } | null;
}

function formatAmount(cents: number | null, currency: string | null): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: (currency ?? "eur").toUpperCase() }).format((cents ?? 0) / 100);
}

function notifyCoffee(s: CheckoutSession) {
  const amount = formatAmount(s.amount_total, s.currency);
  const email = s.customer_details?.email ?? "sconosciuta";
  return sendNotification({
    eyebrow: "Nuovo caffè",
    title: `Qualcuno ti ha offerto ${amount}.`,
    subject: `Caffè · ${amount} · ${email}`,
    rows: [
      ["Importo", amount],
      ["Taglio", s.metadata?.tier ?? "?"],
      ["Email", email],
      ["Nome", s.customer_details?.name ?? "-"],
      ["Paese", s.customer_details?.address?.country ?? "sconosciuto"],
      ["Quando", formatWhen(new Date())],
    ],
  });
}

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "not-configured" }, { status: 500 });
  const body = await req.text();
  if (!isValidStripeSignature(body, req.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ error: "bad-signature" }, { status: 400 });
  }
  const event = JSON.parse(body) as { type: string; data: { object: CheckoutSession } };
  if (event.type === "checkout.session.completed" && event.data.object.metadata?.app === "tubo") {
    await notifyCoffee(event.data.object);
  }
  return NextResponse.json({ received: true });
}

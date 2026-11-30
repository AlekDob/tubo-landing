import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Stripe Payment Links redirect here after a successful payment.
export const metadata: Metadata = {
  title: "Thank you — Tubo",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center px-4 pt-16 text-center sm:px-6">
        <div className="max-w-md">
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.03em]">
            Thank you.
            <span className="block font-serif font-normal italic text-accent">Coffee received.</span>
          </h1>
          <p className="mt-6 text-lg text-muted">
            It really helps. Stripe has emailed you the receipt. Now go back to your music.
          </p>
          <Link href="/" className="mt-10 inline-block text-sm text-foreground underline underline-offset-4 hover:text-accent">Back to Tubo</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

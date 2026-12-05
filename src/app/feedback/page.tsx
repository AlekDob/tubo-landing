import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/SectionLabel";
import { FeedbackForm } from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback — Tell us how to make Tubo better",
  description: "Tubo is a free YouTube app for Mac and Linux, made by one person. Tell us what to improve, what you like, and what is missing.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <>
      <Navbar />
      <main className="px-4 pb-28 pt-36 sm:px-6 md:pt-44">
        <div className="mx-auto max-w-xl">
          <SectionLabel>Feedback</SectionLabel>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            Help make Tubo
            <span className="block font-serif font-normal italic text-accent">better.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Tubo is made by one person, and every message gets read. Tell me what bugs you,
            what is missing, or what you would change first.
          </p>
          <FeedbackForm />
        </div>
      </main>
      <Footer />
    </>
  );
}

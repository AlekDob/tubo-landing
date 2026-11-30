import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RELEASES, type Release } from "@/lib/releases";

// The update prompt in the apps links here: what changed in every version.
export const metadata: Metadata = {
  title: "What's new in Tubo",
  description: "Every Tubo release for Mac and Linux, newest first.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-32 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">What&apos;s new</h1>
        <p className="mt-4 text-muted">Every Tubo release for Mac and Linux, newest first.</p>
        <ol className="mt-14 space-y-12">
          {RELEASES.map((release) => <ReleaseEntry key={release.version} {...release} />)}
        </ol>
      </main>
      <Footer />
    </>
  );
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

function ReleaseEntry({ version, date, notes }: Release) {
  return (
    <li id={`v${version}`} className="scroll-mt-24 border-t border-line pt-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold">Tubo {version}</h2>
        <time dateTime={date} className="text-sm text-faint">{formatDate(date)}</time>
      </div>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
        {notes.map((note) => <li key={note}>{note}</li>)}
      </ul>
    </li>
  );
}

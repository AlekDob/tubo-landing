"use client";

import { useState } from "react";
import Link from "next/link";
import { useOpenPanel } from "@openpanel/nextjs";
import { MAX_TEXT, USES, type FeedbackPayload } from "@/lib/feedback";
import { usePlatform } from "@/lib/platform";
import { PLATFORMS, type Platform } from "@/lib/subscribe";
import { DOWNLOAD_BUTTON_CLASS } from "./DownloadButton";
import { INPUT_CLASS } from "./DownloadPanel";

type State = "idle" | "sending" | "sent" | "error";
const PLATFORM_LABEL: Record<Platform, string> = { macos: "macOS", linux: "Linux", windows: "Windows" };
const TEXTAREA_CLASS = `${INPUT_CLASS} h-auto min-h-32 resize-y py-3 leading-relaxed`;

function readForm(form: HTMLFormElement): FeedbackPayload {
  const data = new FormData(form);
  const get = (k: string) => String(data.get(k) ?? "");
  return { improve: get("improve"), like: get("like"), use: get("use") as FeedbackPayload["use"], platform: get("platform") as Platform, email: get("email"), website: get("website") };
}

// Feedback form: only "what to improve" is required. Sends to /api/feedback, which emails Alek.
export function FeedbackForm() {
  const { track } = useOpenPanel();
  const [state, setState] = useState<State>("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = readForm(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch(() => null);
    if (!res?.ok) return setState("error");
    track("feedback_sent", { app_os: payload.platform, use: payload.use, with_email: Boolean(payload.email) });
    setState("sent");
  }
  if (state === "sent") return <Thanks />;
  return (
    <form onSubmit={submit} className="mt-12 space-y-7">
      <FeedbackFields />
      <button type="submit" disabled={state === "sending"} className={`${DOWNLOAD_BUTTON_CLASS} h-12 w-full px-6 text-[15px]`}>
        {state === "sending" ? "Sending…" : "Send feedback"}
      </button>
      {state === "error" && <p role="alert" className="text-center text-sm text-accent">That didn&apos;t work. Try again in a minute.</p>}
    </form>
  );
}

function FeedbackFields() {
  return (
    <>
      <Field id="improve" label="What should Tubo do better?" hint="A bug, something missing, something annoying.">
        <textarea id="improve" name="improve" required minLength={3} maxLength={MAX_TEXT} className={TEXTAREA_CLASS} />
      </Field>
      <Field id="like" label="What do you like the most?" hint="Optional.">
        <textarea id="like" name="like" maxLength={MAX_TEXT} className={TEXTAREA_CLASS} />
      </Field>
      <UsePicker />
      <PlatformSelect />
      <Field id="feedback-email" label="Your email" hint="Optional. Only if you want an answer.">
        <input id="feedback-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={INPUT_CLASS} />
      </Field>
      {/* Honeypot: off-screen and skipped by keyboard and screen readers; bots fill every field. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden"><input name="website" tabIndex={-1} autoComplete="off" /></div>
    </>
  );
}

function Field({ id, label, hint, children }: { id: string; label: string; hint: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <p className="mb-2 mt-1 text-sm text-faint">{hint}</p>
      {children}
    </div>
  );
}

function UsePicker() {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">What do you use it for?</legend>
      <div className="flex flex-wrap gap-2">
        {USES.map((use) => (
          <label key={use} className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:text-foreground has-[:checked]:border-accent/60 has-[:checked]:bg-accent/10 has-[:checked]:text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/50">
            <input type="radio" name="use" value={use} className="sr-only" />
            {use}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Defaults to the visitor's system; `key` remounts it once the real platform is known after hydration.
function PlatformSelect() {
  const platform = usePlatform();
  return (
    <Field id="feedback-platform" label="Your system" hint="So we know where to look.">
      <select key={platform} id="feedback-platform" name="platform" defaultValue={platform} className={INPUT_CLASS}>
        {PLATFORMS.map((p) => <option key={p} value={p}>{PLATFORM_LABEL[p]}</option>)}
      </select>
    </Field>
  );
}

function Thanks() {
  return (
    <div role="status" className="mt-12 rounded-2xl border border-line bg-surface p-8">
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">Thank you.</h2>
      <p className="mt-2 text-[15px] text-muted">Got it. If you left your email, you will hear back.</p>
      <Link href="/" className="mt-6 inline-block text-sm text-foreground underline underline-offset-4 hover:text-accent">Back to Tubo</Link>
    </div>
  );
}

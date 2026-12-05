"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "./SectionLabel";

// 18 s app preview rendered with Remotion (source in video/, `bash video/render.sh`).
// Muted loop; it waits for people who asked for reduced motion, and a click pauses it.
export function AppPreview() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) void ref.current?.play().catch(() => {});
  }, []);
  function toggle() {
    const v = ref.current;
    if (v) void (v.paused ? v.play() : v.pause());
  }
  return (
    <section aria-labelledby="preview-title" className="px-4 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-10 text-center">
          <div className="flex justify-center"><SectionLabel>In 18 seconds</SectionLabel></div>
          <h2 id="preview-title" className="mt-5 text-4xl font-medium tracking-[-0.03em] md:text-5xl">See Tubo at work.</h2>
        </div>
        <div className="reveal relative overflow-hidden rounded-2xl ring-1 ring-line md:rounded-3xl">
          <video ref={ref} src="/tubo-preview.mp4" poster="/tubo-preview.webp" muted loop playsInline preload="metadata" width={1440} height={900} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="block h-auto w-full" aria-label="Tubo preview: tabs, Picture-in-Picture, mini player and media keys" />
          <button type="button" onClick={toggle} aria-label={playing ? "Pause preview" : "Play preview"} className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75">
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
              {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

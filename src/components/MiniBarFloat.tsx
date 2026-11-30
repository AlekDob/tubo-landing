"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";

// Decorative mini player floating over the Mini player photo: the real audio-only bar
// (blurred cover tint, equalizer, play button, thin progress), drifting against the
// scroll like PipFloat. Pure decoration: hidden from screen readers.
export function MiniBarFloat() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [3, -2]);
  return (
    <m.div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute -bottom-6 -left-3 w-[78%] max-w-[360px] sm:-left-6 md:-bottom-10 md:-left-10"
      style={reduce ? undefined : { y, rotate }}
    >
      <div className="pip-bob relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
        <div className="mini-bar-tint absolute -inset-6 blur-2xl" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative flex items-center gap-3 p-3 pb-4 text-white">
          <Cover />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold">Late night set</p>
            <p className="truncate text-xs text-white/65">YouTube Music</p>
          </div>
          <Controls />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
          <div className="pip-progress h-full w-full origin-left bg-white/90" />
        </div>
      </div>
    </m.div>
  );
}

function Cover() {
  return (
    <div className="mini-bar-cover relative size-12 shrink-0 overflow-hidden rounded-[10px] shadow-[0_6px_16px_rgb(0_0_0/0.4)]">
      <div className="absolute bottom-1.5 right-1.5 flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="eq-bar h-1 w-[2px] rounded-full bg-white" style={{ animationDelay: `${i * -0.3}s` }} />
        ))}
      </div>
    </div>
  );
}

function Controls() {
  return (
    <div className="flex items-center gap-1.5">
      <Icon d="M11 6v12L3 12zM21 6v12l-8-6z" />
      <span className="grid size-8 place-items-center rounded-full bg-white text-black">
        <svg viewBox="0 0 24 24" className="size-3.5 fill-current"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
      </span>
      <Icon d="M13 6v12l8-6zM3 6v12l8-6z" />
      <Icon d="M7 10v12h10.5a2 2 0 0 0 1.92-1.44l2.33-8A2 2 0 0 0 19.83 10H14l1-4.12A3.13 3.13 0 0 0 12 2L8.55 8.89A2 2 0 0 1 6.76 10z" />
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 fill-white/90"><path d={d} /></svg>
  );
}

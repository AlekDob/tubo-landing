import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS, FONT_SERIF } from "./theme";

interface CaptionProps {
  title: string;
  accent: string;
  from: number;
  to: number;
}

// Two-line caption in the landing's style: sans title + italic serif accent in red.
// Rises in at `from`, fades out before `to` (frames relative to the parent sequence).
export function Caption({ title, accent, from, to }: CaptionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: frame - from, fps, config: { damping: 200 } });
  const out = interpolate(frame, [to - 10, to], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center",
        opacity: rise * out, transform: `translateY(${(1 - rise) * 24}px)`,
        fontFamily: FONT_SANS, color: COLORS.fg, fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em",
        textShadow: "0 2px 24px rgba(0,0,0,.45)",
      }}
    >
      {title} <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontWeight: 400, color: COLORS.accent }}>{accent}</span>
    </div>
  );
}

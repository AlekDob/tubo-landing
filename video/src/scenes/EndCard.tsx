import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS, FONT_SERIF } from "../theme";

// Logo, name and where to get it. Holds still at the end, so the loop restart is clean.
export function EndCard() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const line = spring({ frame: frame - 12, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT_SANS, color: COLORS.fg }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, transform: `scale(${0.85 + pop * 0.15})`, opacity: pop }}>
        <Img src={staticFile("logo.svg")} style={{ width: 120, height: 120 }} />
        <span style={{ fontSize: 120, fontWeight: 600, letterSpacing: "-0.04em" }}>Tubo</span>
      </div>
      <p style={{ marginTop: 28, fontSize: 40, opacity: line, transform: `translateY(${(1 - line) * 16}px)`, letterSpacing: "-0.02em" }}>
        Free for <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", color: COLORS.accent }}>Mac and Linux.</span>
      </p>
      <p style={{ marginTop: 6, fontSize: 26, color: COLORS.muted, opacity: line }}>tubo.you</p>
    </AbsoluteFill>
  );
}

import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS, TAB_BAR } from "../theme";

const NEW_TABS = ["YouTube Music", "Lo-fi beats", "SwiftUI tutorial"] as const;
const PLUS_W = 30;

// Draws extra tabs into the screenshot's tab bar, in screenshot pixels.
// A red strip first hides the original "+", which then reappears after the last new tab.
export function Tabs({ startAt }: { startAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shown = NEW_TABS.map((_, i) => spring({ frame: frame - startAt - i * 14, fps, config: { damping: 16 } }));
  const step = TAB_BAR.tabW + TAB_BAR.gap;
  const plusX = TAB_BAR.firstTabRight + TAB_BAR.gap + shown.reduce((sum, s) => sum + s * step, 0);
  return (
    <>
      <div style={{ position: "absolute", left: TAB_BAR.firstTabRight + 2, top: 150, width: 800, height: 36, background: "linear-gradient(90deg,#f20e2c,#f9172e)" }} />
      {NEW_TABS.map((label, i) => (
        <Tab key={label} label={label} x={TAB_BAR.firstTabRight + TAB_BAR.gap + i * step} progress={shown[i]} />
      ))}
      <div style={{ position: "absolute", left: plusX, top: TAB_BAR.y - 4, width: PLUS_W, height: 34, color: "#fff", fontSize: 22, fontFamily: FONT_SANS, textAlign: "center", lineHeight: "34px" }}>+</div>
    </>
  );
}

function Tab({ label, x, progress }: { label: string; x: number; progress: number }) {
  return (
    <div
      style={{
        position: "absolute", left: x, top: TAB_BAR.y, width: TAB_BAR.tabW, height: TAB_BAR.h + 1, borderRadius: 13,
        background: "rgba(255,255,255,.2)", color: "#fff", fontFamily: FONT_SANS, fontSize: 12.5, fontWeight: 600,
        display: "flex", alignItems: "center", padding: "0 13px", boxSizing: "border-box",
        opacity: progress, transform: `translateY(${(1 - progress) * 10}px) scale(${0.9 + progress * 0.1})`, transformOrigin: "left center",
      }}
    >
      {label}
    </div>
  );
}

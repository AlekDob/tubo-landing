import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "../Caption";
import { SHOT, VIDEO_RECT } from "../theme";
import { Tabs } from "./Tabs";

// Frame marks inside this scene.
const T = { tabs: 110, pip: 215, pipDone: 250, end: 330 } as const;
// Where the Picture-in-Picture window lands, in screenshot pixels (top right, above the page).
const PIP = { x: 1060, y: 150, w: 440 } as const;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The real app screenshot, scaled to cover the frame. Tabs slide in, then the video pops out as PiP.
export function AppScene() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scale = Math.max(width / SHOT.w, height / SHOT.h);
  const zoom = interpolate(frame, [0, 40], [1.06, 1], { ...clamp, easing: easeOut });
  const fadeIn = interpolate(frame, [0, 15], [0, 1], clamp);
  const fadeOut = interpolate(frame, [T.end - 12, T.end], [1, 0], clamp);
  const pip = interpolate(frame, [T.pip, T.pipDone], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <div style={{ position: "absolute", left: (width - SHOT.w * scale) / 2, top: (height - SHOT.h * scale) / 2, width: SHOT.w, height: SHOT.h, transform: `scale(${scale * zoom})`, transformOrigin: "top left" }}>
        <div style={{ position: "absolute", inset: 0, filter: `blur(${pip * 10}px) brightness(${1 - pip * 0.45})` }}>
          <Img src={staticFile("shot.webp")} style={{ width: SHOT.w, height: SHOT.h }} />
          <Tabs startAt={T.tabs} />
        </div>
        <PipWindow progress={pip} />
      </div>
      {/* Keeps the captions readable on the colourful wallpaper. */}
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(11,10,10,.7), rgba(11,10,10,0) 22%)" }} />
      <Caption title="YouTube, at home" accent="on your Mac." from={8} to={T.tabs - 6} />
      <Caption title="Music in one tab," accent="videos in the next." from={T.tabs + 4} to={T.pip} />
      <Caption title="Keep watching" accent="while you work." from={T.pip + 20} to={T.end - 6} />
    </AbsoluteFill>
  );
}

// The video area of the screenshot, moved from its place in the page to a floating window.
function PipWindow({ progress }: { progress: number }) {
  if (progress <= 0) return null;
  const w = interpolate(progress, [0, 1], [VIDEO_RECT.w, PIP.w]);
  const k = w / VIDEO_RECT.w;
  const x = interpolate(progress, [0, 1], [VIDEO_RECT.x, PIP.x]);
  const y = interpolate(progress, [0, 1], [VIDEO_RECT.y, PIP.y]);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: VIDEO_RECT.h * k, overflow: "hidden", borderRadius: 14 * progress, boxShadow: `0 ${30 * progress}px ${80 * progress}px rgba(0,0,0,.55)`, outline: `1px solid rgba(255,255,255,${0.18 * progress})` }}>
      <Img src={staticFile("shot.webp")} style={{ position: "absolute", width: SHOT.w * k, height: SHOT.h * k, left: -VIDEO_RECT.x * k, top: -VIDEO_RECT.y * k }} />
    </div>
  );
}

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

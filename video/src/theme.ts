// Tubo identity, copied from src/app/globals.css of the landing (one warm red accent).
export const COLORS = {
  bg: "#0b0a0a",
  fg: "#f4f1ee",
  muted: "#a39d98",
  accent: "#ff4438",
  tabRed: "#ea1f37",
} as const;

export const FPS = 30;

// Scene lengths in frames. The app scenes share one screenshot, so they are one timeline.
export const SCENES = { app: 330, mini: 90, keys: 80, end: 100 } as const;
export const TOTAL = SCENES.app + SCENES.mini + SCENES.keys + SCENES.end;

// Geometry of public/tubo-screenshot.webp (1568x1065), in screenshot pixels.
export const SHOT = { w: 1568, h: 1065 } as const;
export const TAB_BAR = { firstTabRight: 488, y: 157, h: 25, tabW: 177, gap: 8 } as const;
// The playing video inside the YouTube page: the part that pops out as Picture-in-Picture.
export const VIDEO_RECT = { x: 253, y: 278, w: 664, h: 374 } as const;

export const FONT_SANS = "Inter, system-ui, sans-serif";
export const FONT_SERIF = "'Instrument Serif', Georgia, serif";

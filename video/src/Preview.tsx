import { AbsoluteFill, Sequence } from "remotion";
import { AppScene } from "./scenes/AppScene";
import { PhotoScene } from "./scenes/PhotoScene";
import { EndCard } from "./scenes/EndCard";
import { COLORS, SCENES } from "./theme";
import { useFonts } from "./useFonts";

// App preview for tubo.you: real app screenshot (tabs, PiP), then the feature photos, then the end card.
export function Preview() {
  useFonts();
  const miniAt = SCENES.app;
  const keysAt = miniAt + SCENES.mini;
  const endAt = keysAt + SCENES.keys;
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <Sequence durationInFrames={SCENES.app}><AppScene /></Sequence>
      <Sequence from={miniAt} durationInFrames={SCENES.mini}>
        <PhotoScene src="kitchen-mini.webp" title="Shrink it down," accent="keep it playing." />
      </Sequence>
      <Sequence from={keysAt} durationInFrames={SCENES.keys}>
        <PhotoScene src="media-keys.webp" title="The play key" accent="just works." />
      </Sequence>
      <Sequence from={endAt} durationInFrames={SCENES.end}><EndCard /></Sequence>
    </AbsoluteFill>
  );
}

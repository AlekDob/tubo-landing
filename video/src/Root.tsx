import { Composition } from "remotion";
import { Preview } from "./Preview";
import { FPS, TOTAL } from "./theme";

// 16:10 like a laptop screen; the landing shows it in a rounded frame.
export function Root() {
  return <Composition id="TuboPreview" component={Preview} durationInFrames={TOTAL} fps={FPS} width={1440} height={900} />;
}

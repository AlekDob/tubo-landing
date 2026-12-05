import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "../Caption";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// One feature photo from the landing with a slow push-in and a caption.
export function PhotoScene({ src, title, accent }: { src: string; title: string; accent: string }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.08]);
  const fade = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(11,10,10,.85), rgba(11,10,10,0) 40%)" }} />
      <Caption title={title} accent={accent} from={6} to={durationInFrames - 4} />
    </AbsoluteFill>
  );
}

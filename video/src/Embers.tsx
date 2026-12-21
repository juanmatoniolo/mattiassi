import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./theme";

const COUNT = 46;

// Deterministic sparks rising from the bottom (random() with a seed = same result on every render).
export const Embers: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      {new Array(COUNT).fill(0).map((_, i) => {
        const speed = 2.2 + random(`speed-${i}`) * 4.5;
        const size = 3 + random(`size-${i}`) * 7;
        const baseX = random(`x-${i}`) * width;
        const travel = height + 200;
        const y = height + 60 - ((frame * speed + random(`off-${i}`) * travel) % travel);
        const x = baseX + Math.sin(frame / (14 + random(`sway-${i}`) * 20) + i) * 26;
        // Fades out as it rises + flickers.
        const life = Math.max(0, Math.min(1, y / height));
        const flicker = 0.6 + 0.4 * Math.sin(frame * 0.5 + i * 1.7);
        const color = random(`c-${i}`) > 0.35 ? C.amber : C.red;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: life * flicker * 0.9,
              boxShadow: `0 0 ${size * 3}px ${size}px ${color}88`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

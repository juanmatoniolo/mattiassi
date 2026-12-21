import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill } from "remotion";
import { Embers } from "./Embers";
import { CtaScene, FeaturesScene, HookScene, LineupScene } from "./scenes";
import { C } from "./theme";

const T = 12; // transition length in frames
const HOOK = 105;
const LINEUP = 120;
const FEATURES = 90;
const CTA = 165;

// Transitions overlap neighbouring scenes, so subtract them from the total.
export const PROMO_DURATION = HOOK + LINEUP + FEATURES + CTA - 3 * T;

export const Promo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={HOOK}>
          <HookScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Line up" durationInFrames={LINEUP}>
          <LineupScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence name="Fogón y barra" durationInFrames={FEATURES}>
          <FeaturesScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Preventa" durationInFrames={CTA}>
          <CtaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Fire embers rising over the whole video + vignette. */}
      <Embers />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

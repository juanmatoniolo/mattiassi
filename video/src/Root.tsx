import { Composition } from "remotion";
import { Promo, PROMO_DURATION } from "./Promo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Vertical 9:16 for Instagram/TikTok stories and WhatsApp statuses. */}
      <Composition
        id="PromoStory"
        component={Promo}
        durationInFrames={PROMO_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

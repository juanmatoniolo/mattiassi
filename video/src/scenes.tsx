import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, display, SAFE, text } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);

// Slanted headline, same as the site's h1/h2 (Anton + skewX(-8deg)).
const Headline: React.FC<{ size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
  size,
  color = C.ink,
  style,
  children,
}) => (
  <div
    style={{
      fontFamily: display,
      fontSize: size,
      lineHeight: 0.92,
      color,
      transform: "skewX(-8deg)",
      textShadow: "0 6px 40px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{ color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
  color = C.ink,
  style,
  children,
}) => (
  <div
    style={{
      fontFamily: text,
      fontWeight: 800,
      fontSize: 46,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color,
      textShadow: "0 2px 20px rgba(0,0,0,0.8)",
      ...style,
    }}
  >
    {children}
  </div>
);

// Background photo with a slow zoom (Ken Burns) and darkening layers to keep text legible.
const Photo: React.FC<{ src: string; from: number; to: number; position?: string; darken?: number }> = ({
  src,
  from,
  to,
  position = "center",
  darken = 0.35,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: position,
          scale: interpolate(frame, [0, durationInFrames], [from, to], clamp),
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(7,8,12,${darken})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,8,12,0.85) 0%, rgba(7,8,12,0) 28%, rgba(7,8,12,0) 62%, rgba(7,8,12,0.9) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- 1. Hook: date over the beach bonfire photo ---------- */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: frame - 8, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <AbsoluteFill>
      <Photo src="luna.jpg" from={1.18} to={1.02} />
      <AbsoluteFill style={{ padding: `${SAFE.top}px ${SAFE.x}px ${SAFE.bottom}px`, alignItems: "center" }}>
        <Label
          style={{
            opacity: interpolate(frame, [0, 14], [0, 1], clamp),
            translate: `0 ${interpolate(frame, [0, 14], [-30, 0], { ...clamp, easing: outExpo })}px`,
          }}
        >
          Campo de Mattiassi
        </Label>

        <div style={{ marginTop: 330, textAlign: "center" }}>
          <Headline
            size={150}
            color={C.red}
            style={{ opacity: interpolate(slam, [0, 1], [0, 1]), scale: interpolate(slam, [0, 1], [1.8, 1]) }}
          >
            SÁB
          </Headline>
          <Headline
            size={340}
            style={{
              opacity: interpolate(slam, [0, 1], [0, 1]),
              scale: interpolate(slam, [0, 1], [1.5, 1]),
              textShadow: `0 0 60px ${C.red}99, 0 8px 40px rgba(0,0,0,0.7)`,
            }}
          >
            26.12
          </Headline>
          <Label
            color={C.amber}
            style={{
              marginTop: 26,
              fontSize: 58,
              opacity: interpolate(frame, [30, 44], [0, 1], clamp),
              translate: `0 ${interpolate(frame, [30, 44], [30, 0], { ...clamp, easing: outExpo })}px`,
            }}
          >
            Desde las 00:00
          </Label>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. Line up ---------- */
const DjBlock: React.FC<{
  delay: number;
  time: string;
  name: string;
  note: string;
  accent?: boolean;
}> = ({ delay, time, name, note, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 16 } });
  return (
    <div style={{ opacity: p, translate: `${interpolate(p, [0, 1], [-160, 0])}px 0` }}>
      <Label color={accent ? C.red : C.amber} style={{ fontSize: 48 }}>
        {time}
      </Label>
      <Headline size={168} color={accent ? C.red : C.ink} style={{ marginTop: 8 }}>
        {name}
      </Headline>
      <div style={{ fontFamily: text, fontWeight: 500, fontSize: 44, color: C.ink, opacity: 0.85, marginTop: 10 }}>
        {note}
      </div>
    </div>
  );
};

export const LineupScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="patio.jpg" from={1.04} to={1.16} darken={0.5} />
      <AbsoluteFill style={{ padding: `${SAFE.top}px ${SAFE.x}px ${SAFE.bottom}px` }}>
        <Headline
          size={120}
          color={C.red}
          style={{ opacity: interpolate(frame, [0, 10], [0, 1], clamp), transformOrigin: "left" }}
        >
          LINE UP
        </Headline>
        <div style={{ marginTop: 150, display: "flex", flexDirection: "column", gap: 110 }}>
          <DjBlock delay={8} time="00:00 — 03:00" name="DJ TODONE" note="Abre la noche" />
          <DjBlock delay={34} time="03:00 — Amanecer" name="MAYKOL" note="Toca hasta que salga el sol" accent />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. Bonfire, bar and ice ---------- */
const Word: React.FC<{ delay: number; color?: string; children: React.ReactNode }> = ({ delay, color, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 11, mass: 0.5 } });
  return (
    <Headline size={250} color={color} style={{ opacity: p, scale: interpolate(p, [0, 1], [1.7, 1]) }}>
      {children}
    </Headline>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="luna.jpg" from={1.55} to={1.7} position="58% 80%" darken={0.45} />
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.x}px ${SAFE.bottom}px`,
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Word delay={4} color={C.amber}>
          FOGÓN
        </Word>
        <Word delay={18}>BARRA</Word>
        <Word delay={32} color={C.red}>
          HIELO
        </Word>
        <Label style={{ marginTop: 50, opacity: interpolate(frame, [46, 58], [0, 1], clamp) }}>
          Bebidas toda la noche
        </Label>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 4. Presale price + WhatsApp CTA ---------- */
const formatPrice = (n: number) => "$" + Math.round(n).toLocaleString("es-AR");

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const price = interpolate(frame, [6, 32], [0, 10000], { ...clamp, easing: outExpo });
  const pill = spring({ frame: frame - 62, fps, config: { damping: 14 } });
  const glow = 0.75 + 0.25 * Math.sin(frame / 4) * Math.sin(frame / 7.3);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {/* Flickering fire glow from below */}
      <AbsoluteFill
        style={{
          opacity: glow,
          background: `radial-gradient(ellipse 90% 55% at 50% 105%, ${C.red}cc 0%, ${C.amber}44 40%, transparent 72%)`,
        }}
      />
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.x}px ${SAFE.bottom}px`,
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            marginTop: 60,
            fontFamily: text,
            fontWeight: 800,
            fontSize: 50,
            letterSpacing: "0.16em",
            color: C.bg,
            backgroundColor: C.red,
            padding: "14px 34px",
            borderRadius: 999,
            opacity: interpolate(frame, [0, 10], [0, 1], clamp),
            scale: interpolate(frame, [0, 10], [0.7, 1], { ...clamp, easing: outExpo }),
          }}
        >
          PREVENTA
        </div>

        <Headline size={270} style={{ marginTop: 30, fontVariantNumeric: "tabular-nums" }}>
          {formatPrice(price)}
        </Headline>

        <Label color={C.amber} style={{ marginTop: 18, fontSize: 56, opacity: interpolate(frame, [26, 38], [0, 1], clamp) }}>
          Hasta el dom 13/12
        </Label>

        <div
          style={{
            marginTop: 26,
            fontFamily: text,
            fontWeight: 700,
            fontSize: 44,
            color: C.mute,
            opacity: interpolate(frame, [36, 46], [0, 1], clamp),
          }}
        >
          Desde el lun 14/12: $12.000
        </div>

        <Headline
          size={120}
          color={C.red}
          style={{
            marginTop: 70,
            opacity: interpolate(frame, [48, 58], [0, 1], clamp),
            scale: 1 + 0.035 * Math.max(0, Math.sin((frame - 58) / 5)),
          }}
        >
          CUPOS LIMITADOS
        </Headline>

        <div
          style={{
            marginTop: 70,
            backgroundColor: "#25D366",
            color: "#06210f",
            borderRadius: 40,
            padding: "30px 56px",
            opacity: pill,
            translate: `0 ${interpolate(pill, [0, 1], [120, 0])}px`,
            boxShadow: "0 20px 60px rgba(37,211,102,0.35)",
          }}
        >
          <div style={{ fontFamily: text, fontWeight: 800, fontSize: 44, letterSpacing: "0.06em" }}>
            ANOTATE POR WHATSAPP
          </div>
          <div style={{ fontFamily: display, fontSize: 92, lineHeight: 1.1 }}>3456 54-5758</div>
        </div>

        <Label style={{ marginTop: "auto", fontSize: 40, opacity: interpolate(frame, [80, 92], [0, 1], clamp) }}>
          Sáb 26.12 · Campo de Mattiassi
        </Label>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

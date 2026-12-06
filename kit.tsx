import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {theme, SpringName} from "../theme";

export const clampOpts = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const useSpr = (delay = 0, preset: SpringName = "smooth") => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: theme.spring[preset]});
};

/** Exit progress 0→1 over 8 frames starting at `out` (faster than entrances). */
export const useExit = (out?: number) => {
  const frame = useCurrentFrame();
  if (out === undefined) return 0;
  return interpolate(frame, [out, out + 8], [0, 1], {easing: theme.ease.in, ...clampOpts});
};

type Dir = "up" | "down" | "left" | "right" | "none";
const vec = (d: Dir, dist: number) =>
  d === "up" ? [0, dist] : d === "down" ? [0, -dist] : d === "left" ? [dist, 0] : d === "right" ? [-dist, 0] : [0, 0];

/** Premium entrance: opacity + translate + scale (+ optional idle float and exit). */
export const Pop: React.FC<{
  delay?: number;
  from?: Dir;
  dist?: number;
  preset?: SpringName;
  scaleFrom?: number;
  out?: number;
  float?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({delay = 0, from = "up", dist = 40, preset = "smooth", scaleFrom = 0.92, out, float = 0, style, children}) => {
  const frame = useCurrentFrame();
  const p = useSpr(delay, preset);
  const q = useExit(out);
  const [vx, vy] = vec(from, dist);
  const bob = float ? Math.sin(frame / 30) * float : 0;
  const x = interpolate(p, [0, 1], [vx, 0]);
  const y = interpolate(p, [0, 1], [vy, 0]) - 24 * q + bob;
  const s = interpolate(p, [0, 1], [scaleFrom, 1]) * (1 - 0.04 * q);
  return (
    <div style={{opacity: Math.min(1, p * 1.4) * (1 - q), transform: `translate(${x}px, ${y}px) scale(${s})`, ...style}}>
      {children}
    </div>
  );
};

/**
 * Word-by-word staggered reveal. Splits ONLY on spaces — never on characters — so Indic
 * conjuncts / vowel signs / reph stay intact. letterSpacing is always 0.
 */
export const Words: React.FC<{
  text: string;
  size: number;
  delay?: number;
  per?: number;
  color?: string;
  weight?: number;
  align?: "center" | "left" | "right";
  hl?: Record<number, string>;
  mark?: number[];
  markColor?: string;
  glow?: string;
  out?: number;
  preset?: SpringName;
  style?: React.CSSProperties;
}> = ({
  text,
  size,
  delay = 0,
  per = 4,
  color = theme.colors.text,
  weight = 700,
  align = "center",
  hl = {},
  mark = [],
  markColor = theme.colors.accent,
  glow,
  out,
  preset = "snappy",
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const q = useExit(out);
  const words = text.split(" ");
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end",
        columnGap: Math.round(size * 0.28),
        rowGap: Math.round(size * 0.06),
        fontSize: size,
        lineHeight: 1.38,
        fontWeight: weight,
        letterSpacing: 0,
        color,
        opacity: 1 - q,
        transform: `translateY(${-20 * q}px)`,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const start = delay + i * per;
        const p = spring({frame: frame - start, fps, config: theme.spring[preset]});
        const m = spring({frame: frame - start - 6, fps, config: theme.spring.smooth});
        const isMark = mark.includes(i);
        return (
          <span
            key={i}
            style={{
              position: "relative",
              display: "inline-block",
              opacity: Math.min(1, p * 1.4),
              transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
              color: hl[i] ?? undefined,
              textShadow: glow && hl[i] ? `0 0 ${size * 0.4}px ${glow}` : undefined,
              padding: isMark ? "0 0.2em" : undefined,
            }}
          >
            {isMark && (
              <span
                style={{
                  position: "absolute",
                  inset: "6% 0 4% 0",
                  borderRadius: size * 0.2,
                  background: markColor,
                  transformOrigin: "left center",
                  transform: `scaleX(${Math.max(0, Math.min(1, m))})`,
                  zIndex: 0,
                }}
              />
            )}
            <span style={{position: "relative", zIndex: 1}}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

/** Small pill label. */
export const Chip: React.FC<{
  text: string;
  size?: number;
  color?: string;
  bg?: string;
  border?: string;
  dot?: string;
  style?: React.CSSProperties;
}> = ({text, size = 40, color = theme.colors.text, bg = theme.colors.surfaceStrong, border = theme.colors.line, dot, style}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: `${size * 0.28}px ${size * 0.7}px`,
      borderRadius: theme.radius.pill,
      background: bg,
      border: `2px solid ${border}`,
      fontSize: size,
      lineHeight: 1.3,
      fontWeight: 500,
      color,
      ...style,
    }}
  >
    {dot && <span style={{width: size * 0.3, height: size * 0.3, borderRadius: "50%", background: dot}} />}
    {text}
  </div>
);

/** Glass card surface. */
export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      background: `linear-gradient(160deg, ${theme.colors.surfaceStrong}, ${theme.colors.surface})`,
      border: `2px solid ${theme.colors.line}`,
      borderRadius: theme.radius.card,
      boxShadow: theme.shadow.card,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Center: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style}}>
    {children}
  </div>
);

/** Deterministic pseudo-random 0..1 (no Math.random — frames must be reproducible). */
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

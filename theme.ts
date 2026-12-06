// theme.ts — the single source of truth: colors, fonts, easings, spring presets.
// Colour scheme: "মধ্যরাতের নীল" (scheme 1).
import {Easing} from "remotion";
import {loadFont as loadHind} from "@remotion/google-fonts/Hind";
import {loadFont as loadHindSiliguri} from "@remotion/google-fonts/HindSiliguri";

// On-screen language. "hi" = Hindi (Devanagari), "bn" = Bengali.
export const LANG: "hi" | "bn" = "hi";

const loaded =
  LANG === "hi"
    ? loadHind("normal", {weights: ["500", "700"], subsets: ["devanagari", "latin"]})
    : loadHindSiliguri("normal", {weights: ["500", "700"], subsets: ["bengali", "latin"]});

export const theme = {
  colors: {
    bg: "#0B1020",
    bgAlt: "#131B35",
    primary: "#5B7CFA", // hero
    accent: "#FF4D6D", // twist / danger moments
    text: "#EAF0FF",
    textDim: "#9AA8D0",
    surface: "rgba(234,240,255,0.06)",
    surfaceStrong: "rgba(234,240,255,0.11)",
    line: "rgba(234,240,255,0.18)",
    glow: "rgba(91,124,250,0.45)",
    accentGlow: "rgba(255,77,109,0.5)",
    shadow: "rgba(0,0,0,0.55)",
    black: "#000000",
  },
  fonts: {
    main: `${loaded.fontFamily}, "Noto Sans Devanagari", "Noto Sans Bengali", "Mukta", "Nirmala UI", "FreeSans", sans-serif`,
  },
  radius: {card: 40, pill: 999, phone: 64},
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: {damping: 14, stiffness: 160, mass: 0.6},
    smooth: {damping: 20, stiffness: 90, mass: 1},
    bouncy: {damping: 11, stiffness: 170, mass: 0.7},
  },
  shadow: {
    card: "0 40px 80px -20px rgba(0,0,0,0.6)",
  },
} as const;

export type SpringName = keyof typeof theme.spring;

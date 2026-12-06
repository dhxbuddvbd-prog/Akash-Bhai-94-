import React from "react";
import {theme} from "../theme";

export const PhoneGlyph: React.FC<{size: number; color?: string; rotate?: number}> = ({
  size,
  color = theme.colors.text,
  rotate = 0,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{transform: `rotate(${rotate}deg)`, display: "block"}}>
    <path
      fill={color}
      d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
    />
  </svg>
);

export const PersonGlyph: React.FC<{size: number; color?: string}> = ({size, color = theme.colors.textDim}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: "block"}}>
    <circle cx="12" cy="8" r="4.2" fill={color} />
    <path d="M3.6 21.5c0-4.6 3.8-8.2 8.4-8.2s8.4 3.6 8.4 8.2z" fill={color} />
  </svg>
);

export const XMark: React.FC<{size: number; color?: string; progress?: number}> = ({
  size,
  color = theme.colors.accent,
  progress = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: "block"}}>
    <path d="M5 5 L19 19" stroke={color} strokeWidth="2.6" strokeLinecap="round" fill="none" strokeDasharray="20" strokeDashoffset={20 * (1 - Math.min(1, progress * 2))} />
    <path d="M19 5 L5 19" stroke={color} strokeWidth="2.6" strokeLinecap="round" fill="none" strokeDasharray="20" strokeDashoffset={20 * (1 - Math.max(0, progress * 2 - 1))} />
  </svg>
);

export const TickMark: React.FC<{size: number; color?: string; progress?: number}> = ({
  size,
  color = theme.colors.primary,
  progress = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: "block"}}>
    <path d="M4.5 12.8 L9.8 18 L19.5 6.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="24" strokeDashoffset={24 * (1 - progress)} />
  </svg>
);

/** A bare foot print, pointing up. Use scale(-1,1) for the other foot. */
export const FootPrint: React.FC<{size: number; color?: string; flip?: boolean}> = ({size, color = theme.colors.primary, flip}) => (
  <svg width={size} height={size * 1.7} viewBox="-30 -62 60 120" style={{display: "block", transform: flip ? "scaleX(-1)" : undefined}}>
    <ellipse cx="0" cy="-4" rx="19" ry="32" fill={color} />
    <ellipse cx="-1" cy="40" rx="13" ry="15" fill={color} />
    <circle cx="-14" cy="-42" r="6.5" fill={color} />
    <circle cx="-4" cy="-50" r="6" fill={color} />
    <circle cx="7" cy="-50" r="5.5" fill={color} />
    <circle cx="16" cy="-44" r="5" fill={color} />
    <circle cx="21" cy="-34" r="4" fill={color} />
  </svg>
);

export const MoonGlyph: React.FC<{size: number; color?: string}> = ({size, color = theme.colors.text}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{display: "block"}}>
    <path d="M62 8 A42 42 0 1 0 92 66 A34 34 0 1 1 62 8 Z" fill={color} />
  </svg>
);

export const FlameGlyph: React.FC<{size: number; color?: string}> = ({size, color = theme.colors.text}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{display: "block"}}>
    <path d="M50 6 C62 28 82 42 82 66 A32 32 0 0 1 18 66 C18 50 28 42 34 32 C38 42 42 46 46 46 C44 32 44 18 50 6 Z" fill={color} />
  </svg>
);

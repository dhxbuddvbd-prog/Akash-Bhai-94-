import React from "react";
import {theme} from "../theme";

/** Glossy phone mockup. Children render inside the screen. */
export const Phone: React.FC<{width?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  width = 400,
  style,
  children,
}) => {
  const height = width * 2.04;
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: theme.radius.phone,
        background: `linear-gradient(150deg, ${theme.colors.surfaceStrong}, ${theme.colors.surface})`,
        border: `3px solid ${theme.colors.line}`,
        boxShadow: `${theme.shadow.card}, inset 0 0 0 10px rgba(0,0,0,0.35)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 16,
          borderRadius: theme.radius.phone - 16,
          overflow: "hidden",
          background: `linear-gradient(180deg, ${theme.colors.bgAlt}, ${theme.colors.bg})`,
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          top: 30,
          left: "50%",
          width: width * 0.26,
          height: 26,
          marginLeft: -(width * 0.13),
          borderRadius: 20,
          background: theme.colors.black,
        }}
      />
      {/* glossy sheen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: theme.radius.phone,
          pointerEvents: "none",
          background: "linear-gradient(115deg, rgba(255,255,255,0.12), transparent 32%)",
        }}
      />
    </div>
  );
};

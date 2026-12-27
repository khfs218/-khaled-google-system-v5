import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { THEME } from "../theme";

export const LTRToken: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontFamily: THEME.fonts.display,
      ...style,
    }}
  >
    {children}
  </span>
);

export const RTLBlock: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    dir="rtl"
    style={{
      direction: "rtl",
      unicodeBidi: "plaintext",
      fontFamily: THEME.fonts.arabic,
      ...style,
    }}
  >
    {children}
  </div>
);

export const FilmGrainAndVignette: React.FC<{
  grainOpacity?: number;
  vignetteStrength?: number;
  tint?: string;
}> = ({
  grainOpacity = 0.055,
  vignetteStrength = 0.48,
  tint = "transparent",
}) => {
  const frame = useCurrentFrame();
  const seed = (frame % 24) + 1;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {tint !== "transparent" && (
        <AbsoluteFill
          style={{
            background: tint,
            mixBlendMode: "soft-light",
            opacity: 0.32,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 46%, rgba(0,0,0,${vignetteStrength}) 100%)`,
        }}
      />
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: grainOpacity,
          mixBlendMode: "overlay",
        }}
      >
        <filter id={`grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={2}
            seed={seed}
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const CautionTape: React.FC<{
  width?: number;
  height?: number;
  text?: string;
  blurPx?: number;
  style?: React.CSSProperties;
}> = ({
  width = 1600,
  height = 110,
  text = "WARNING • $65/MO SUBSCRIPTION TRAP • STOP PAYING • ",
  blurPx = 0,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        background: `repeating-linear-gradient(
          -45deg,
          ${THEME.colors.cautionYellow} 0px,
          ${THEME.colors.cautionYellow} 38px,
          #111111 38px,
          #111111 76px
        )`,
        borderTop: "4px solid #0B0B0B",
        borderBottom: "4px solid #0B0B0B",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 20px 55px rgba(0,0,0,0.75)",
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          background: THEME.colors.cautionYellow,
          color: "#090909",
          fontFamily: THEME.fonts.display,
          fontWeight: 700,
          fontSize: Math.round(height * 0.42),
          letterSpacing: "0.14em",
          padding: "4px 26px",
          whiteSpace: "nowrap",
          textTransform: "uppercase",
        }}
      >
        {text.repeat(3)}
      </div>
    </div>
  );
};

export const HybridMediaBackdrop: React.FC<{
  videoRelPath: string | null;
  imageRelPath: string | null;
  kenBurnsScale?: [number, number];
  kenBurnsX?: [number, number];
  durationInFrames: number;
  overlayOpacity?: number;
  startFrom?: number;
  playbackRate?: number;
  children?: React.ReactNode;
}> = ({
  videoRelPath,
  imageRelPath,
  kenBurnsScale = [1.0, 1.07],
  kenBurnsX = [0, -14],
  durationInFrames,
  overlayOpacity = 0.25,
  startFrom = 0,
  playbackRate = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], kenBurnsScale, {
    easing: THEME.easings.expoOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tx = interpolate(frame, [0, durationInFrames], kenBurnsX, {
    easing: THEME.easings.counterRoll,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {videoRelPath ? (
        <OffthreadVideo
          src={staticFile(videoRelPath)}
          muted
          startFrom={startFrom}
          playbackRate={playbackRate}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale}) translateX(${tx}px)`,
          }}
        />
      ) : imageRelPath ? (
        <Img
          src={staticFile(imageRelPath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale}) translateX(${tx}px)`,
          }}
        />
      ) : (
        children
      )}
      {overlayOpacity > 0 && (
        <AbsoluteFill
          style={{
            background: `rgba(0, 0, 0, ${overlayOpacity})`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

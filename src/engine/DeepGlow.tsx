import React from "react";

/**
 * Generates physically-inspired multi-octave box-shadow glow (core + mid bloom + wide halation)
 */
export const deepBoxGlow = (color: string, intensity = 1): string => {
  const r1 = Math.round(10 * intensity);
  const r2 = Math.round(28 * intensity);
  const r3 = Math.round(64 * intensity);
  const r4 = Math.round(110 * intensity);
  return [
    `0 0 ${r1}px ${color}`,
    `0 0 ${r2}px ${color}`,
    `0 0 ${r3}px ${color}88`,
    `0 0 ${r4}px ${color}44`,
    `inset 0 0 ${Math.round(18 * intensity)}px ${color}55`,
  ].join(", ");
};

/**
 * Generates multi-stop text-shadow glow for LED clocks & neon headlines
 */
export const deepTextGlow = (color: string, intensity = 1): string => {
  const r1 = Math.round(8 * intensity);
  const r2 = Math.round(24 * intensity);
  const r3 = Math.round(58 * intensity);
  return [
    `0 0 ${r1}px #FFFFFF`,
    `0 0 ${r2}px ${color}`,
    `0 0 ${r3}px ${color}`,
  ].join(", ");
};

/**
 * Generates multi-layer CSS drop-shadow filter for SVG logos, stars, and cutouts
 */
export const deepDropFilter = (color: string, intensity = 1): string =>
  `drop-shadow(0 0 ${Math.round(6 * intensity)}px ${color}) drop-shadow(0 0 ${Math.round(
    22 * intensity
  )}px ${color}) drop-shadow(0 0 ${Math.round(48 * intensity)}px ${color}88)`;

/**
 * Mounts genuine multi-octave SVG <filter> definitions (feGaussianBlur + feMerge)
 * usable via `filter: url(#deep-glow-optical)` on any SVG or HTML container.
 */
export const DeepGlowSvgDefs: React.FC<{ id?: string }> = ({
  id = "deep-glow-optical",
}) => (
  <svg
    width={0}
    height={0}
    style={{ position: "absolute", pointerEvents: "none" }}
    aria-hidden="true"
  >
    <defs>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blurCore" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blurMid" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="26" result="blurWide" />
        <feMerge>
          <feMergeNode in="blurWide" />
          <feMergeNode in="blurMid" />
          <feMergeNode in="blurCore" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  </svg>
);

export const DeepGlow: React.FC<{
  color: string;
  intensity?: number;
  mode?: "box" | "drop" | "svg";
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ color, intensity = 1, mode = "drop", style, children }) => {
  const extraStyle: React.CSSProperties =
    mode === "box"
      ? { boxShadow: deepBoxGlow(color, intensity) }
      : mode === "svg"
      ? { filter: "url(#deep-glow-optical)" }
      : { filter: deepDropFilter(color, intensity) };

  return <div style={{ ...extraStyle, ...style }}>{children}</div>;
};

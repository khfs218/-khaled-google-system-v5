import React from "react";

/**
 * Computes optical Depth-of-Field blur (in px) from the distance between
 * a layer's Z position and the animated camera focal plane Z.
 */
export const computeDepthOfFieldBlur = (
  planeZ: number,
  focalPlaneZ: number,
  aperture = 0.036,
  maxBlurPx = 12
): number => {
  const distance = Math.abs(planeZ - focalPlaneZ);
  return Math.min(maxBlurPx, distance * aperture);
};

/**
 * Rack Focus / Depth-of-Field Plane.
 * Dynamically animates `filter: blur(...)` as `focalPlaneZ` sweeps between
 * foreground and background layers across frames.
 */
export const RackFocusPlane: React.FC<{
  planeZ: number;
  focalPlaneZ: number;
  aperture?: number;
  maxBlurPx?: number;
  extraBlurPx?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  planeZ,
  focalPlaneZ,
  aperture = 0.036,
  maxBlurPx = 12,
  extraBlurPx = 0,
  style,
  children,
}) => {
  const blur =
    computeDepthOfFieldBlur(planeZ, focalPlaneZ, aperture, maxBlurPx) +
    extraBlurPx;

  return (
    <div
      style={{
        filter: blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : undefined,
        willChange: "filter",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

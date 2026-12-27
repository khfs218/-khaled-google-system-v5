import React from "react";
import { AbsoluteFill } from "remotion";

export interface CameraTransform3D {
  perspective?: number;
  x?: number;
  y?: number;
  z?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  shakeX?: number;
  shakeY?: number;
}

/**
 * 3D Camera + Null Rig Container.
 * Translates After Effects Camera + Null Object parenting into CSS 3D space
 * with perspective, rotateX/Y/Z, translateZ, Counter-Roll, and recoil shake.
 */
export const CameraRig3D: React.FC<{
  camera: CameraTransform3D;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ camera, children, style }) => {
  const {
    perspective = 1150,
    x = 0,
    y = 0,
    z = 0,
    rotateX = 0,
    rotateY = 0,
    rotateZ = 0,
    scale = 1,
    shakeX = 0,
    shakeY = 0,
  } = camera;

  return (
    <AbsoluteFill
      style={{
        perspective,
        perspectiveOrigin: "50% 50%",
        overflow: "hidden",
        transform:
          shakeX !== 0 || shakeY !== 0
            ? `translate3d(${shakeX}px, ${shakeY}px, 0px)`
            : undefined,
        ...style,
      }}
    >
      {/* Null Rig Master Pivot */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Child Z-Depth Plane inside a CameraRig3D.
 * Supports true translateZ placement, independent parallax multiplier, and 3D orientation.
 */
export const CameraNullLayer: React.FC<{
  z?: number;
  x?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  blurPx?: number;
  opacity?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  z = 0,
  x = 0,
  y = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  scale = 1,
  blurPx = 0,
  opacity = 1,
  style,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      transformStyle: "preserve-3d",
      transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
      filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      opacity,
      ...style,
    }}
  >
    {children}
  </div>
);

import React from "react";
import { AbsoluteFill } from "remotion";
import { SPEED_GRAPH, speedGraphInterpolate } from "./speedGraph";

/**
 * Authentic CRT Television Turn-Off Flash wrapper.
 * Collapses `scaleY` from `1 -> 0.005` in 5 rapid frames with a blazing white
 * brightness spike, then compresses `scaleX` into a glowing center phosphor dot
 * before snapping to pure black.
 */
export const CRTTurnOffFlash: React.FC<{
  frame: number;
  triggerFrame: number;
  children: React.ReactNode;
}> = ({ frame, triggerFrame, children }) => {
  const local = frame - triggerFrame;
  const active = local >= 0;

  // Core 5-frame vertical collapse: scaleY 1.0 -> 0.005
  const scaleY = active
    ? speedGraphInterpolate(local, [0, 5, 11], [1.0, 0.005, 0.003], SPEED_GRAPH.extremeEaseOut)
    : 1;

  // Rapid horizontal collapse right after vertical beam forms (frames 5 -> 16)
  const scaleX = active
    ? speedGraphInterpolate(local, [5, 16], [1.0, 0.015], SPEED_GRAPH.extremeEaseOut)
    : 1;

  // Brightness flash peak during frames 0..6
  const brightness = active
    ? speedGraphInterpolate(local, [0, 3, 12], [1.0, 4.6, 2.2], SPEED_GRAPH.extremeEaseOut)
    : 1;

  const beamOpacity = active
    ? speedGraphInterpolate(local, [0, 2, 13, 21], [0, 1, 0.95, 0], SPEED_GRAPH.extremeEaseOut)
    : 0;

  const dotSize = active
    ? speedGraphInterpolate(local, [5, 11, 20], [10, 96, 0], SPEED_GRAPH.extremeEaseOut)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: active ? `scaleY(${scaleY}) scaleX(${scaleX})` : undefined,
          filter: active ? `brightness(${brightness})` : undefined,
          opacity: local > 17 ? 0 : 1,
        }}
      >
        {children}
      </AbsoluteFill>

      {active && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          {/* Blazing Pure-White Horizontal Beam */}
          <div
            style={{
              width: `${speedGraphInterpolate(local, [0, 5, 16], [100, 100, 1.5])}%`,
              height: speedGraphInterpolate(local, [0, 5, 16], [28, 8, 3]),
              background: "#FFFFFF",
              boxShadow:
                "0 0 36px 14px rgba(255,255,255,0.98), 0 0 95px 30px rgba(0,216,255,0.88)",
              opacity: beamOpacity,
              borderRadius: 999,
            }}
          />
          {/* Phosphor Center Bloom Dot */}
          {dotSize > 1 && (
            <div
              style={{
                position: "absolute",
                width: dotSize,
                height: dotSize,
                borderRadius: "50%",
                background: "#FFFFFF",
                boxShadow: "0 0 75px 32px #FFFFFF",
                opacity: beamOpacity,
              }}
            />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

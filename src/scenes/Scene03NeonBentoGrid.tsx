import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { VideoCompositionProps } from "../config/contentConfig";
import {
  AIStudioLogo,
  AntigravityLogo,
  CodexLogo,
  GeminiLogo,
  GitHubLogo,
  GoogleLogo,
} from "../components/BrandLogos";
import { CameraRig3D } from "../engine/CameraRig3D";
import { deepBoxGlow, deepTextGlow } from "../engine/DeepGlow";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";

const ArrowIcon: React.FC<{ angleDeg: number; size?: number }> = ({
  angleDeg,
  size = 54,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ transform: `rotate(${angleDeg}deg)` }}>
    <path
      d="M10 24H36M26 14L36 24L26 34"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const NeonBentoContent: React.FC<{
  localFrame: number;
  fps: number;
  config: VideoCompositionProps;
  compact?: boolean;
}> = ({ localFrame, fps, config, compact = false }) => {
  const neonGreen = config.primaryNeonColor;
  const squash = dampedSpring(localFrame, fps, 15, "elasticBento");
  const beatB = dampedSpring(localFrame, fps, 27, "elasticBento");
  const beatC = dampedSpring(localFrame, fps, 51, "elasticBento");

  const gridScale = compact ? 0.92 : 1.06 - beatC * 0.13;
  const gridRotY = compact ? 0 : beatC * 6;
  const gridRotZ = compact ? 0 : -beatC * 3;

  const redArrowDeg = localFrame < 51 ? -135 + beatB * 45 : -90 + beatC * 90;
  const orangeArrowDeg = speedGraphInterpolate(
    localFrame,
    [52, 68, 86],
    [-45, 0, 45],
    SPEED_GRAPH.counterRoll
  );

  const whitePillWidth = 540 - beatC * 380;
  const whitePillHeight = 156 - squash * 24;
  const aiStudioWidth = beatB * 405;
  const geminiShiftX = localFrame < 51 ? beatB * 260 : 260 * (1 - beatC);
  const geminiOpacity =
    localFrame < 51
      ? Math.max(0.08, 1 - beatB * 0.92)
      : Math.min(1, 0.08 + beatC * 0.92);
  const agWidth = beatC * 470;
  const row3Y = 190 * (1 - beatC);
  const row3Opacity = Math.min(1, beatC * 1.6);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.cyberDark,
        backgroundImage:
          "radial-gradient(circle at 50% 44%, rgba(0,255,102,0.12) 0%, rgba(255,46,76,0.07) 45%, #050A0C 82%)",
        overflow: "hidden",
      }}
    >
      <CameraRig3D
        camera={{
          perspective: 1100,
          scale: gridScale,
          rotateY: gridRotY,
          rotateZ: gridRotZ,
        }}
      >
        <div style={{ width: 900, display: "flex", flexDirection: "column", gap: 28 }}>
          {/* ROW 1: AI Studio + Google + Gemini */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, height: 196 }}>
            {aiStudioWidth > 8 && (
              <div
                style={{
                  width: aiStudioWidth,
                  height: 176,
                  borderRadius: 999,
                  border: `4px solid ${neonGreen}`,
                  background: "rgba(0, 255, 102, 0.09)",
                  boxShadow: deepBoxGlow(neonGreen, 0.72),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  overflow: "hidden",
                  padding: "0 24px",
                  flexShrink: 0,
                }}
              >
                <AIStudioLogo size={64} />
                <span
                  style={{
                    fontFamily: THEME.fonts.display,
                    fontWeight: 700,
                    fontSize: 44,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                    textShadow: deepTextGlow(neonGreen, 0.7),
                  }}
                >
                  AI Studio
                </span>
              </div>
            )}

            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: "50%",
                background: neonGreen,
                boxShadow: deepBoxGlow(neonGreen, 0.95),
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
                }}
              >
                <GoogleLogo size={58} />
              </div>
              <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 26, color: "#052010" }}>
                Google
              </span>
            </div>

            <div
              style={{
                width: 158,
                height: 196,
                borderRadius: 80,
                background: "rgba(18, 24, 38, 0.94)",
                border: "3px solid rgba(155, 114, 203, 0.9)",
                boxShadow: deepBoxGlow("#9B72CB", 0.75),
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                transform: `translateX(${geminiShiftX}px)`,
                opacity: geminiOpacity,
                flexShrink: 0,
              }}
            >
              <GeminiLogo size={68} />
              <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 24, color: "#E9D5FF" }}>
                Gemini
              </span>
            </div>
          </div>

          {/* ROW 2: White Pill + Red Rotating Arrow + Antigravity */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, height: 172 }}>
            <div
              style={{
                width: whitePillWidth,
                height: whitePillHeight,
                borderRadius: 999,
                background: "#FFFFFF",
                border: `4px solid ${THEME.colors.neonRed}`,
                boxShadow: deepBoxGlow(THEME.colors.neonRed, 0.65),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: THEME.fonts.mono,
                  fontWeight: 700,
                  fontSize: whitePillWidth > 260 ? 34 : 26,
                  color: "#090B0E",
                  whiteSpace: "nowrap",
                }}
              >
                {whitePillWidth > 260 ? "$0.00 STACK" : "$0"}
              </span>
            </div>

            <div
              style={{
                width: 162,
                height: 162,
                borderRadius: "50%",
                background: THEME.colors.neonRed,
                boxShadow: deepBoxGlow(THEME.colors.neonRed, 0.95),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ArrowIcon angleDeg={redArrowDeg} size={62} />
            </div>

            {agWidth > 8 && (
              <div
                style={{
                  width: agWidth,
                  height: 164,
                  borderRadius: 999,
                  border: `4px solid ${THEME.colors.neonRed}`,
                  background: "rgba(255, 46, 76, 0.13)",
                  boxShadow: deepBoxGlow(THEME.colors.neonRed, 0.78),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  overflow: "hidden",
                  padding: "0 26px",
                  flexShrink: 0,
                }}
              >
                <AntigravityLogo size={66} />
                <span
                  style={{
                    fontFamily: THEME.fonts.display,
                    fontWeight: 700,
                    fontSize: 44,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                    textShadow: deepTextGlow(THEME.colors.neonRed, 0.7),
                  }}
                >
                  Antigravity
                </span>
              </div>
            )}
          </div>

          {/* ROW 3: Codex + Orange Rotating Arrow + GitHub */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              height: 166,
              transform: `translateY(${row3Y}px)`,
              opacity: row3Opacity,
            }}
          >
            <div
              style={{
                width: 310,
                height: 158,
                borderRadius: 999,
                border: `4px solid ${THEME.colors.neonOrange}`,
                background: "rgba(255, 107, 0, 0.12)",
                boxShadow: deepBoxGlow(THEME.colors.neonOrange, 0.72),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <CodexLogo size={62} />
              <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 42, color: "#FFFFFF" }}>
                Codex
              </span>
            </div>

            <div
              style={{
                width: 158,
                height: 158,
                borderRadius: "50%",
                background: THEME.colors.neonOrange,
                boxShadow: deepBoxGlow(THEME.colors.neonOrange, 0.95),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ArrowIcon angleDeg={orangeArrowDeg} size={60} />
            </div>

            <div
              style={{
                width: 320,
                height: 158,
                borderRadius: 999,
                border: `4px solid ${THEME.colors.neonOrange}`,
                background: "rgba(255, 107, 0, 0.12)",
                boxShadow: deepBoxGlow(THEME.colors.neonOrange, 0.72),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <GitHubLogo size={62} />
              <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 42, color: "#FFFFFF" }}>
                GitHub
              </span>
            </div>
          </div>
        </div>
      </CameraRig3D>

      <div
        style={{
          position: "absolute",
          bottom: compact ? 30 : 95,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: THEME.fonts.mono,
          fontSize: compact ? 22 : 28,
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.28)",
        }}
      >
        {config.domain}
      </div>
    </AbsoluteFill>
  );
};

export const Scene03NeonBentoGrid: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <NeonBentoContent localFrame={frame} fps={fps} config={config} />
      <FilmGrainAndVignette grainOpacity={0.05} vignetteStrength={0.48} />
    </AbsoluteFill>
  );
};

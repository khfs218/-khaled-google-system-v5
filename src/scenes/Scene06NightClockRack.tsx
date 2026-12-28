import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { DETECTED_ASSETS } from "../config/detectedAssets";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { AIStudioLogo } from "../components/BrandLogos";
import { RackFocusPlane } from "../engine/RackFocusPlane";
import { deepBoxGlow, deepTextGlow } from "../engine/DeepGlow";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene06NightClockRack: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isLocked = frame >= 108;

  // TRUE OPTICAL RACK FOCUS SWEEP: focalPlaneZ moves from Background Text (Z=-240) -> Foreground Clock (Z=+240)
  const focalPlaneZ = speedGraphInterpolate(
    frame,
    [104, 134],
    [-240, 240],
    SPEED_GRAPH.extremeEaseOut
  );

  const camScale = speedGraphInterpolate(frame, [0, 198], [1.0, 1.06], SPEED_GRAPH.counterRoll);
  const camX = speedGraphInterpolate(frame, [80, 198], [0, 42]);

  const getClockDigits = (): string => {
    if (isLocked) return "02:00";
    if (frame > 96) return "02:50";
    const totalMin = Math.floor(speedGraphInterpolate(frame, [0, 96], [9, 108]));
    const hh = String(Math.floor(totalMin / 60)).padStart(2, "0");
    const mm = String(totalMin % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  };

  const word1 = dampedSpring(frame, fps, 0, "pop");
  const word2 = dampedSpring(frame, fps, 16, "pop");
  const word3 = dampedSpring(frame, fps, 32, "pop");
  const lockPop = dampedSpring(frame, fps, 108, "slam");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0906", overflow: "hidden" }}>
      {/* BACKDROP + BOOKS PLANE (Z=-140) */}
      <RackFocusPlane
        planeZ={-140}
        focalPlaneZ={focalPlaneZ}
        aperture={0.018}
        maxBlurPx={7.2}
        style={{ position: "absolute", inset: 0 }}
      >
        <AbsoluteFill style={{ transform: `scale(${camScale}) translateX(${camX * 0.45}px)` }}>
          <Img
            src={staticFile(DETECTED_ASSETS.nightDeskImage)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(10,7,4,0.52) 0%, rgba(10,7,4,0.18) 45%, rgba(6,4,2,0.72) 100%)",
            }}
          />
        </AbsoluteFill>
      </RackFocusPlane>

      {/* BACKGROUND DEPTH TEXT PLANE (Z=-240 — Starts Sharp, Melts into Bokeh on 02:00 Lock) */}
      <RackFocusPlane
        planeZ={-240}
        focalPlaneZ={focalPlaneZ}
        aperture={0.019}
        maxBlurPx={9.2}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: 215,
          transform: `scale(${camScale * 0.96})`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 26px",
            borderRadius: 999,
            background: "rgba(255,159,46,0.14)",
            border: "1.5px solid rgba(255,159,46,0.45)",
            marginBottom: 26,
            opacity: word1,
          }}
        >
          <AIStudioLogo size={34} />
          <LTRToken style={{ fontSize: 26, fontWeight: 700, color: THEME.colors.amberGlow }}>
            Google AI Studio • -14 LUFS
          </LTRToken>
        </div>

        <DirectionalText
          dir={copy.dir}
          style={{
            textAlign: "center",
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.22,
            color: "#FFF6E5",
            textShadow: "0 0 48px rgba(255,160,55,0.65)",
            padding: "0 60px",
          }}
        >
          <div style={{ opacity: word1, transform: `translateY(${(1 - word1) * 34}px)` }}>
            {copy.nightClock.line1}
          </div>
          <div
            style={{
              opacity: word2,
              transform: `translateY(${(1 - word2) * 34}px)`,
              color: THEME.colors.amberGlow,
            }}
          >
            {copy.nightClock.line2}
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 44,
              opacity: word3,
              transform: `translateY(${(1 - word3) * 24}px)`,
              color: "rgba(255,240,210,0.88)",
            }}
          >
            {copy.nightClock.lufsPrefix}{" "}
            <LTRToken style={{ color: config.primaryNeonColor, fontWeight: 700 }}>
              -14 LUFS
            </LTRToken>
          </div>
        </DirectionalText>
      </RackFocusPlane>

      {/* FOREGROUND CLOCK PLANE (Z=+240 — Starts Blurred, Snaps 100% Sharp with Multi-Octave Deep Glow at 02:00) */}
      <RackFocusPlane
        planeZ={240}
        focalPlaneZ={focalPlaneZ}
        aperture={0.0155}
        maxBlurPx={7.5}
        style={{
          position: "absolute",
          bottom: 240,
          left: 88,
          transform: `translateX(${camX}px) scale(${isLocked ? 1.0 + (1 - lockPop) * 0.08 : 1.0}) rotateY(14deg)`,
        }}
      >
        <div
          style={{
            width: 540,
            height: 245,
            borderRadius: 30,
            background: "linear-gradient(155deg, #1E1E22 0%, #0A0A0D 100%)",
            border: "4px solid #2D2D35",
            boxShadow: isLocked
              ? deepBoxGlow(THEME.colors.neonRed, 0.72)
              : "0 36px 85px rgba(0,0,0,0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 22,
              left: 34,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: THEME.fonts.mono,
              fontSize: 18,
              color: "#FF5A6E",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: THEME.colors.neonRed,
                boxShadow: deepBoxGlow(THEME.colors.neonRed, 0.5),
              }}
            />
            AM • STUDIO READY
          </div>

          <LTRToken
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: THEME.colors.neonRed,
              textShadow: deepTextGlow(THEME.colors.neonRed, isLocked ? 1.25 : 0.6),
              marginTop: 18,
            }}
          >
            {getClockDigits()}
          </LTRToken>
        </div>
      </RackFocusPlane>

      <FilmGrainAndVignette grainOpacity={0.065} vignetteStrength={0.62} />
    </AbsoluteFill>
  );
};

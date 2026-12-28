import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { DETECTED_ASSETS } from "../config/detectedAssets";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { KhaledTechLogo } from "../components/BrandLogos";
import { CameraRig3D } from "../engine/CameraRig3D";
import { deepBoxGlow, deepDropFilter } from "../engine/DeepGlow";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene14OutroKhaledPhone: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isRTL = copy.dir === "rtl";

  const bgScale = speedGraphInterpolate(frame, [0, 240], [1.0, 1.06], SPEED_GRAPH.counterRoll);
  const notifSpring = dampedSpring(frame, fps, 20, "pop");
  const ctaSpring = dampedSpring(frame, fps, 78, "silkyUI");
  const floatY = Math.sin(frame * 0.055) * 7;
  const bookmarkPulse = 1 + Math.sin(frame * 0.14) * 0.09;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040609", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
        {DETECTED_ASSETS.outroVideo ? (
          <OffthreadVideo
            src={staticFile(DETECTED_ASSETS.outroVideo)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : DETECTED_ASSETS.outroPhoneImage ? (
          <Img
            src={staticFile(DETECTED_ASSETS.outroPhoneImage)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 52% 40%, rgba(0,195,255,0.16) 0%, #05080D 56%, #020305 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              perspective: 1100,
            }}
          >
            <div
              style={{
                width: 560,
                height: 1120,
                borderRadius: 74,
                background: "linear-gradient(155deg, #101722 0%, #05070B 52%, #0B121D 100%)",
                border: `4px solid ${config.secondaryCyanColor}7A`,
                boxShadow: `-18px 0 65px ${config.secondaryCyanColor}40, 22px 45px 110px rgba(0,0,0,0.95)`,
                transform: "translateY(-60px) rotateY(-16deg) rotateX(10deg) rotateZ(-9deg)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: 34,
              }}
            >
              <div style={{ width: 150, height: 36, borderRadius: 99, background: "#020305" }} />
            </div>
          </AbsoluteFill>
        )}

        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(4,6,9,0.12) 0%, rgba(4,6,9,0.05) 55%, rgba(4,6,9,0.92) 84%, #040609 100%)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Floating Glowing Notification matching Phone Perspective */}
      <CameraRig3D
        camera={{
          perspective: 1000,
          x: 52,
          y: -120 + (1 - notifSpring) * -56 + floatY,
          scale: 0.86 + notifSpring * 0.14,
          rotateY: 12,
          rotateX: 6,
          rotateZ: 9,
        }}
        style={{ opacity: notifSpring }}
      >
        <div style={{ position: "relative", width: 620 }}>
          <div
            style={{
              position: "absolute",
              inset: 8,
              borderRadius: 36,
              background: "rgba(0, 0, 0, 0.72)",
              filter: "blur(32px)",
              transform: "translate(18px, 46px)",
            }}
          />

          <div
            style={{
              position: "relative",
              borderRadius: 36,
              padding: "22px 28px",
              background: "rgba(12, 18, 26, 0.84)",
              backdropFilter: "blur(24px)",
              border: `2px solid ${config.secondaryCyanColor}99`,
              boxShadow: deepBoxGlow(config.secondaryCyanColor, 0.55),
              display: "flex",
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 20,
                background: `${config.secondaryCyanColor}1E`,
                boxShadow: deepBoxGlow(config.secondaryCyanColor, 0.45),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <KhaledTechLogo size={58} />
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: isRTL ? "row-reverse" : "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <LTRToken style={{ fontSize: 28, fontWeight: 700, color: config.secondaryCyanColor }}>
                  {config.brandName}
                </LTRToken>
                <DirectionalText dir={copy.dir} style={{ fontSize: 22, fontWeight: 500, color: "rgba(226, 232, 240, 0.68)" }}>
                  {copy.outro.nowLabel}
                </DirectionalText>
              </div>

              <DirectionalText
                dir={copy.dir}
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.3,
                  textShadow: `0 2px 18px ${config.secondaryCyanColor}55`,
                  whiteSpace: "nowrap",
                }}
              >
                {copy.outro.notifBody}
              </DirectionalText>
            </div>
          </div>
        </div>
      </CameraRig3D>

      {/* Clean Lower CTA Zone (ZERO camera UI, ZERO overlap) */}
      <div
        style={{
          position: "absolute",
          bottom: 135,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          opacity: ctaSpring,
          transform: `translateY(${(1 - ctaSpring) * 32}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            gap: 20,
            padding: "20px 44px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.06)",
            border: `1.5px solid ${config.secondaryCyanColor}55`,
            boxShadow: "0 16px 45px rgba(0, 0, 0, 0.72)",
          }}
        >
          <svg
            width={34}
            height={34}
            viewBox="0 0 24 24"
            fill="none"
            style={{
              transform: `scale(${bookmarkPulse})`,
              filter: deepDropFilter(config.secondaryCyanColor, 0.5),
              flexShrink: 0,
            }}
          >
            <path
              d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"
              stroke={config.secondaryCyanColor}
              strokeWidth="2.3"
              fill={`${config.secondaryCyanColor}38`}
              strokeLinejoin="round"
            />
          </svg>

          <DirectionalText
            dir={copy.dir}
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: "#F3F6FA",
              textShadow: "0 4px 20px rgba(0,0,0,0.85)",
              whiteSpace: "nowrap",
            }}
          >
            {copy.outro.ctaText}
          </DirectionalText>
        </div>

        <LTRToken style={{ fontFamily: THEME.fonts.mono, fontSize: 22, letterSpacing: "0.18em", color: "rgba(148, 163, 184, 0.75)" }}>
          {config.domain}
        </LTRToken>
      </div>

      <FilmGrainAndVignette grainOpacity={0.04} vignetteStrength={0.45} />
    </AbsoluteFill>
  );
};

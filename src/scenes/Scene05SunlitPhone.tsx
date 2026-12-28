import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { DETECTED_ASSETS } from "../config/detectedAssets";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { GeminiLogo, KhaledTechLogo } from "../components/BrandLogos";
import { RackFocusPlane } from "../engine/RackFocusPlane";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene05SunlitPhone: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  const phoneEnter = dampedSpring(frame, fps, 0, "silkyUI");
  const snapIn = speedGraphInterpolate(frame, [46, 66], [0, 1]);
  const whipOut = speedGraphInterpolate(frame, [96, 118], [0, 1]);
  const bubblePop = dampedSpring(frame, fps, 142, "pop");
  const focusBubble = speedGraphInterpolate(frame, [160, 235], [0, 1], SPEED_GRAPH.counterRoll);

  // Focal Plane sweeps from Phone (Z=0) to Floating iMessage Bubble (Z=+280)
  const focalPlaneZ = speedGraphInterpolate(frame, [155, 225], [0, 280], SPEED_GRAPH.counterRoll);

  const phoneScale =
    frame < 96 ? 1.0 + snapIn * 0.38 : frame < 160 ? 1.38 - whipOut * 0.4 : 0.98 + focusBubble * 0.17;
  const phoneX =
    frame < 96 ? 240 * (1 - phoneEnter) : frame < 160 ? whipOut * 70 : 70 - focusBubble * 360;
  const phoneRotZ = frame < 96 ? 5 - snapIn * 3.5 : 1.5 - whipOut * 5.5;

  const notifText = copy.sunlitPhone.notifText;
  const notifChars = Math.floor(speedGraphInterpolate(frame, [52, 108], [0, notifText.length]));
  const underlineDraw = speedGraphInterpolate(frame, [202, 238], [0, 1]);
  const deskKenBurns = speedGraphInterpolate(frame, [0, 270], [1.02, 1.1], SPEED_GRAPH.counterRoll);

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#2A180D" }}>
      <RackFocusPlane
        planeZ={-60}
        focalPlaneZ={focalPlaneZ}
        aperture={0.028}
        maxBlurPx={9.5}
        style={{ position: "absolute", inset: 0 }}
      >
        <AbsoluteFill style={{ transform: `scale(${deskKenBurns})` }}>
          <Img
            src={staticFile(DETECTED_ASSETS.sunlitDeskImage)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 75% 22%, rgba(255,220,145,0.24) 0%, rgba(0,0,0,0.35) 75%)",
            }}
          />
        </AbsoluteFill>
      </RackFocusPlane>

      {/* Phone Plane (Z=0) automatically blurs as focalPlaneZ shifts to +280 */}
      <RackFocusPlane
        planeZ={0}
        focalPlaneZ={focalPlaneZ}
        aperture={0.034}
        maxBlurPx={10}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            transform: `translateX(${phoneX}px) scale(${phoneScale}) rotateZ(${phoneRotZ}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 16,
              borderRadius: 68,
              background: "rgba(0,0,0,0.65)",
              filter: "blur(32px)",
              transform: "translate(24px, 34px)",
            }}
          />

          <div
            style={{
              position: "relative",
              width: 520,
              height: 1040,
              borderRadius: 66,
              background: "#0B0D12",
              border: "10px solid #222630",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "36px 28px",
            }}
          >
            <div style={{ width: 146, height: 36, borderRadius: 99, background: "#000", marginBottom: 42 }} />
            <div style={{ fontFamily: THEME.fonts.display, fontSize: 26, color: "rgba(255,255,255,0.78)" }}>
              Sun 27 Dec
            </div>
            <div
              style={{
                fontFamily: THEME.fonts.display,
                fontSize: 118,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
              }}
            >
              11:54
            </div>
            <div
              style={{
                marginTop: 58,
                padding: "16px 32px",
                borderRadius: 20,
                background: "rgba(255,255,255,0.08)",
                border: "1.5px solid rgba(255,255,255,0.22)",
                fontFamily: THEME.fonts.display,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.85)",
              }}
            >
              NAH, I&apos;D WIN.
            </div>

            {frame >= 46 && (
              <div
                style={{
                  marginTop: 52,
                  width: "100%",
                  borderRadius: 28,
                  background: "rgba(255,255,255,0.96)",
                  padding: "22px 24px",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <KhaledTechLogo size={34} />
                    <span style={{ fontFamily: THEME.fonts.display, fontWeight: 700, fontSize: 22, color: "#0F172A" }}>
                      {config.brandName}
                    </span>
                  </div>
                  <DirectionalText dir={copy.dir} style={{ fontSize: 20, color: "#64748B" }}>
                    {copy.sunlitPhone.nowLabel}
                  </DirectionalText>
                </div>
                <DirectionalText dir={copy.dir} style={{ fontSize: 29, fontWeight: 700, color: "#0F172A", lineHeight: 1.4 }}>
                  {notifText.slice(0, notifChars)}
                </DirectionalText>
              </div>
            )}
          </div>

          {frame >= 104 && frame < 138 && (
            <div
              style={{
                position: "absolute",
                left: -165,
                top: 560,
                opacity:
                  frame < 124
                    ? speedGraphInterpolate(frame, [104, 122], [0, 1])
                    : speedGraphInterpolate(frame, [124, 136], [1, 0]),
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <DirectionalText dir={copy.dir} style={{ fontSize: 32, fontWeight: 700, color: "#FFFFFF", textShadow: "0 6px 20px rgba(0,0,0,0.7)" }}>
                {copy.sunlitPhone.deskArrowText}
              </DirectionalText>
              <svg width={180} height={80} viewBox="0 0 180 80">
                <path d="M20 20 Q 95 10, 160 55" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                <path d="M142 36 L164 58 L136 62" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </div>
      </RackFocusPlane>

      {/* FLOATING Z=+280 iMESSAGE PLANE (SNAPS 100% RAZOR SHARP) */}
      {frame >= 142 && (
        <RackFocusPlane
          planeZ={280}
          focalPlaneZ={focalPlaneZ}
          aperture={0.015}
          maxBlurPx={4}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "relative",
              transform: `translate(${65 * (1 - focusBubble)}px, ${120 * (1 - focusBubble)}px) scale(${
                (0.75 + bubblePop * 0.25) * (1.0 + focusBubble * 0.16)
              })`,
              opacity: bubblePop,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 42,
                background: "rgba(0,0,0,0.52)",
                filter: "blur(36px)",
                transform: "translate(28px, 64px) scale(0.95)",
              }}
            />

            <div
              style={{
                position: "relative",
                maxWidth: 820,
                padding: "36px 48px 44px",
                borderRadius: "42px 42px 12px 42px",
                background: "linear-gradient(135deg, #0099FF 0%, #0066FF 100%)",
                boxShadow: "0 24px 65px rgba(0,115,255,0.48), inset 0 2px 1px rgba(255,255,255,0.38)",
              }}
            >
              <DirectionalText
                dir={copy.dir}
                style={{
                  fontSize: 46,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.45,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span>{copy.sunlitPhone.imessagePrefix}</span>
                <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <GeminiLogo size={42} />
                  <span style={{ position: "relative", display: "inline-block" }}>
                    <LTRToken style={{ fontWeight: 700, fontSize: 48 }}>Gemini!</LTRToken>
                    <svg width={165} height={22} viewBox="0 0 165 22" style={{ position: "absolute", bottom: -16, left: 0, overflow: "visible" }}>
                      <path
                        d="M3 12 Q 22 2, 42 12 T 82 12 T 122 12 T 162 12"
                        fill="none"
                        stroke="#FF2E4C"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={210}
                        strokeDashoffset={210 * (1 - underlineDraw)}
                      />
                    </svg>
                  </span>
                </span>
              </DirectionalText>
            </div>
          </div>
        </RackFocusPlane>
      )}

      <FilmGrainAndVignette grainOpacity={0.045} vignetteStrength={0.4} />
    </AbsoluteFill>
  );
};

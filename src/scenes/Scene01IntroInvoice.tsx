import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../theme";
import { DETECTED_ASSETS } from "../config/detectedAssets";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { CameraNullLayer, CameraRig3D } from "../engine/CameraRig3D";
import { computeDepthOfFieldBlur } from "../engine/RackFocusPlane";
import { deepBoxGlow, deepTextGlow } from "../engine/DeepGlow";
import {
  SPEED_GRAPH,
  computeRecoilShake,
  dampedSpring,
  speedGraphInterpolate,
} from "../engine/speedGraph";
import {
  CautionTape,
  FilmGrainAndVignette,
  LTRToken,
} from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene01IntroInvoice: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isPhase3D = frame >= 45;
  const phase3DFrame = Math.max(0, frame - 45);

  // Speed Graph Extreme Ease-Out animations
  const topDownScale = speedGraphInterpolate(frame, [0, 44], [1.0, 1.03]);
  const word1Spring = dampedSpring(frame, fps, 0, "pop");
  const word2Spring = dampedSpring(frame, fps, 15, "slam");
  const slamProgress = dampedSpring(frame, fps, 45, "slam");
  const shake = computeRecoilShake(frame, 45, 14, 16);

  // 3D Camera Dolly-In along translateZ (0 -> +170px)
  const dollyZ = isPhase3D
    ? speedGraphInterpolate(phase3DFrame, [0, 75], [0, 170], SPEED_GRAPH.extremeEaseOut)
    : 0;

  // Dynamic Depth-of-Field blur per Z-Plane (focal plane locked at Z=0 Mid Invoice)
  const focalPlaneZ = 0;
  const nearLeftBlur = computeDepthOfFieldBlur(160, focalPlaneZ, 0.01, 2.0);
  const fgRightBokeh = computeDepthOfFieldBlur(360, focalPlaneZ, 0.032, 11.0);

  // 2.0x Velocity Parallax on Foreground Caution Tape (sweeping cleanly across lower-right corner without hiding $0 stamp)
  const fgTapeTx = speedGraphInterpolate(phase3DFrame, [0, 75], [260, 420]);
  const fgTapeTy = speedGraphInterpolate(phase3DFrame, [0, 75], [560, 320]);
  const fgTapeScale = speedGraphInterpolate(phase3DFrame, [0, 75], [1.0, 1.42]);
  const leftPhoneTx = speedGraphInterpolate(phase3DFrame, [0, 75], [-60, -165]);

  const stampScale = speedGraphInterpolate(slamProgress, [0, 1], [2.4, 1.0]);
  const ringOpacity = speedGraphInterpolate(phase3DFrame, [0, 22], [0.95, 0]);
  const ringScale = speedGraphInterpolate(phase3DFrame, [0, 22], [0.6, 2.1]);

  if (DETECTED_ASSETS.introVideo) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: THEME.colors.pitchBlack,
          overflow: "hidden",
        }}
      >
        {/* 3D CAMERA + NULL RIG STAGE (Full-Bleed Burning Paper Invoice) */}
        <CameraRig3D
          camera={{
            perspective: isPhase3D ? 1100 : 2000,
            z: dollyZ,
            rotateY: isPhase3D ? -18 : 0,
            rotateX: isPhase3D ? 14 : 0,
            rotateZ: isPhase3D ? -11 : 0,
            scale: isPhase3D ? 1 : topDownScale,
            shakeX: shake.x,
            shakeY: shake.y,
          }}
        >
          {/* PLANE 1 (Z=0, 100% Sharp Focal Plane): Full-Bleed Video + Compact "$0" Stamp */}
          <CameraNullLayer
            z={0}
            blurPx={0}
            style={{ width: 1080, height: 1920, overflow: "visible" }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: 1080,
                height: 1920,
                transform: "scale(1.12)",
                overflow: "hidden",
              }}
            >
              <OffthreadVideo
                src={staticFile(DETECTED_ASSETS.introVideo)}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {isPhase3D && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 400,
                    height: 400,
                    borderRadius: "50%",
                    border: `4px solid ${config.primaryNeonColor}`,
                    opacity: ringOpacity,
                    transform: `translateY(255px) scale(${ringScale})`,
                  }}
                />
                <div
                  style={{
                    transform: `translateY(255px) scale(${stampScale}) rotate(-11deg)`,
                    padding: "14px 40px",
                    borderRadius: 24,
                    background: "rgba(3, 24, 14, 0.38)",
                    backdropFilter: "blur(6px)",
                    border: "3px solid #00FF66",
                    boxShadow: deepBoxGlow(config.primaryNeonColor, 1.1),
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <LTRToken
                    style={{
                      fontSize: 118,
                      fontWeight: 700,
                      lineHeight: 0.95,
                      color: config.primaryNeonColor,
                      textShadow: deepTextGlow(config.primaryNeonColor, 1.15),
                    }}
                  >
                    $0
                  </LTRToken>
                  <DirectionalText
                    dir={copy.dir}
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginTop: 6,
                      textAlign: "center",
                    }}
                  >
                    {copy.intro.stampSub}
                  </DirectionalText>
                </div>
              </div>
            )}
          </CameraNullLayer>

          {/* PLANE 2 (Z=+150px): Left Thin Caution Tape framing left edge */}
          {isPhase3D && (
            <>
              <CameraNullLayer
                z={150}
                x={-410}
                y={-60}
                rotateZ={-72}
                blurPx={1.5}
              >
                <CautionTape width={1100} height={64} />
              </CameraNullLayer>

              {/* PLANE 3 (Z=+360px, Heavy Foreground Bokeh 11px, lower-right sweep) */}
              <CameraNullLayer
                z={360}
                x={fgTapeTx}
                y={fgTapeTy}
                rotateZ={-40}
                scale={fgTapeScale}
                blurPx={fgRightBokeh}
                style={{ pointerEvents: "none" }}
              >
                <CautionTape
                  width={1850}
                  height={165}
                  text="WARNING • STOP PAYING $65/MO • GOOGLE FREE SYSTEM • "
                />
              </CameraNullLayer>
            </>
          )}
        </CameraRig3D>

        {/* Subtle Top & Bottom Readability Gradients (center paper stays 100% sharp) */}
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(4,6,9,0.78) 0%, rgba(4,6,9,0.42) 19%, rgba(4,6,9,0) 34%, rgba(4,6,9,0) 68%, rgba(4,6,9,0.46) 82%, rgba(4,6,9,0.82) 100%)",
          }}
        />

        {/* Top Hook Text (قالوا strictly on the RIGHT in RTL) */}
        <div
          dir={copy.dir}
          style={{
            position: "absolute",
            top: 165,
            left: 0,
            right: 0,
            padding: "0 64px",
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
            flexWrap: "wrap",
            gap: 18,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.25,
            fontFamily: copy.dir === "rtl" ? THEME.fonts.arabic : THEME.fonts.display,
            color: "#FFFFFF",
            textShadow: "0 6px 28px rgba(0,0,0,0.85)",
            zIndex: 30,
          }}
        >
          <span
            style={{
              display: "inline-block",
              opacity: word1Spring,
              transform: `translateY(${(1 - word1Spring) * 28}px) scale(${0.92 + word1Spring * 0.08})`,
            }}
          >
            {copy.intro.word1}
          </span>
          <span
            style={{
              display: "inline-block",
              opacity: frame >= 15 ? word2Spring : 0,
              transform: `translateY(${(1 - word2Spring) * 32}px)`,
              color: "#FFE4E6",
            }}
          >
            {copy.dir === "rtl" ? (
              <>
                تحتاج اشتراكات <LTRToken>$65</LTRToken>؟
              </>
            ) : (
              copy.intro.word2
            )}
          </span>
        </div>

        {/* Bottom Subtitle */}
        <div
          style={{
            position: "absolute",
            bottom: 165,
            left: 0,
            right: 0,
            padding: "0 72px",
            zIndex: 30,
          }}
        >
          <DirectionalText
            dir={copy.dir}
            style={{
              fontSize: 30,
              fontWeight: 600,
              lineHeight: 1.5,
              color: "#F1F5F9",
              textAlign: "center",
              textShadow: "0 4px 20px rgba(0,0,0,0.92)",
            }}
          >
            {copy.intro.subtitleBeforePrice}{" "}
            <LTRToken style={{ color: "#FFFFFF", fontWeight: 700 }}>$2,000</LTRToken>
          </DirectionalText>
        </div>

        <FilmGrainAndVignette grainOpacity={0.06} vignetteStrength={0.58} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPhase3D ? THEME.colors.pitchBlack : "#090B0E",
        overflow: "hidden",
      }}
    >
      {/* Phase 1A Flat Top-Down Editorial Collage -> Hard Cut to #000000 at Frame 45 */}
      {!isPhase3D && (
        <AbsoluteFill
          style={{
            transform: `scale(${topDownScale})`,
            background: "radial-gradient(circle at 50% 45%, #1A1F26 0%, #080A0D 75%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 120,
              left: -50,
              width: 340,
              height: 420,
              borderRadius: 24,
              background: "linear-gradient(135deg, #D9381E 0%, #7A140B 100%)",
              transform: "rotate(-14deg)",
              filter: "blur(7px)",
              opacity: 0.72,
              padding: 28,
              color: "#FFF",
              fontFamily: THEME.fonts.mono,
              fontSize: 22,
            }}
          >
            <div>SUBSCRIPTION #809</div>
            <div style={{ marginTop: 14, opacity: 0.7 }}>AUTO-RENEW ON</div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 670,
              left: -40,
              background: "#EAE5D9",
              color: "#111",
              padding: "18px 42px",
              transform: "rotate(-8deg)",
              fontFamily: THEME.fonts.display,
              fontWeight: 700,
              fontSize: 42,
              letterSpacing: "0.08em",
              boxShadow: "0 18px 40px rgba(0,0,0,0.6)",
              filter: "blur(2px)",
              opacity: 0.82,
            }}
          >
            GOODBYE $65!
          </div>

          <div
            style={{
              position: "absolute",
              top: 290,
              right: -65,
              width: 310,
              height: 460,
              background: "#161B22",
              border: "1px dashed rgba(255,255,255,0.22)",
              borderRadius: 16,
              transform: "rotate(12deg)",
              padding: 24,
              color: "#94A3B8",
              fontFamily: THEME.fonts.mono,
              fontSize: 18,
              filter: "blur(3px)",
              opacity: 0.78,
            }}
          >
            <div>MONTHLY RECEIPT</div>
            <div style={{ marginTop: 18, color: "#FF5C5C" }}>DUE: $65.00</div>
            <div style={{ marginTop: 12 }}>GPU REQ: $2,000</div>
            <div style={{ marginTop: 32, letterSpacing: "0.2em" }}>|||||||||||||||</div>
          </div>

          <AbsoluteFill
            style={{
              background:
                "repeating-linear-gradient(-32deg, rgba(0,0,0,0.38) 0px, rgba(0,0,0,0.38) 120px, transparent 120px, transparent 270px)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* 3D CAMERA + NULL RIG STAGE */}
      <CameraRig3D
        camera={{
          perspective: isPhase3D ? 1100 : 2000,
          z: dollyZ,
          rotateY: isPhase3D ? -18 : 0,
          rotateX: isPhase3D ? 14 : 0,
          rotateZ: isPhase3D ? -11 : 0,
          scale: isPhase3D ? 1 : topDownScale,
          shakeX: shake.x,
          shakeY: shake.y,
        }}
      >
        {/* PLANE 1 (Z=0, 100% Sharp Focal Plane): Hero Invoice + Deep Glow "$0" Stamp */}
        <CameraNullLayer z={0} blurPx={0}>
          <div
            style={{
              position: "relative",
              width: 780,
              minHeight: 980,
              borderRadius: 34,
              background:
                "linear-gradient(155deg, rgba(22,27,36,0.96) 0%, rgba(9,12,17,0.98) 100%)",
              border: isPhase3D
                ? "2px solid rgba(255,255,255,0.92)"
                : "1.5px solid rgba(255,255,255,0.22)",
              boxShadow: isPhase3D
                ? deepBoxGlow(config.primaryNeonColor, 0.55)
                : "0 35px 80px rgba(0,0,0,0.85)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "56px 52px",
            }}
          >
            {isPhase3D && DETECTED_ASSETS.introImage && (
              <AbsoluteFill style={{ opacity: 0.48 }}>
                <Img
                  src={staticFile(DETECTED_ASSETS.introImage)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,7,10,0.68) 0%, rgba(5,7,10,0.42) 50%, rgba(5,7,10,0.82) 100%)",
                  }}
                />
              </AbsoluteFill>
            )}

            <div style={{ position: "relative", zIndex: 2 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 34,
                  borderBottom: "1px solid rgba(255,255,255,0.14)",
                  paddingBottom: 20,
                }}
              >
                <span style={{ fontFamily: THEME.fonts.mono, fontSize: 22, color: "#94A3B8", letterSpacing: "0.14em" }}>
                  MONTHLY INVOICE
                </span>
                <span
                  style={{
                    background: "rgba(255,46,76,0.18)",
                    color: THEME.colors.neonRed,
                    border: `1px solid ${THEME.colors.neonRed}`,
                    borderRadius: 999,
                    padding: "6px 18px",
                    fontFamily: THEME.fonts.mono,
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  UNPAID
                </span>
              </div>

              <DirectionalText dir={copy.dir} style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.25, color: "#FFFFFF" }}>
                <span
                  style={{
                    display: "inline-block",
                    opacity: word1Spring,
                    transform: `translateY(${(1 - word1Spring) * 28}px) scale(${0.92 + word1Spring * 0.08})`,
                  }}
                >
                  {copy.intro.word1}
                </span>{" "}
                <span
                  style={{
                    display: "inline-block",
                    opacity: frame >= 15 ? word2Spring : 0,
                    transform: `translateY(${(1 - word2Spring) * 32}px)`,
                    color: "#FFE4E6",
                  }}
                >
                  {copy.intro.word2}
                </span>
              </DirectionalText>
            </div>

            <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 20, margin: "28px 0" }}>
              {[
                { label: "AI Script (ChatGPT)", price: "$20" },
                { label: "Voiceover (ElevenLabs)", price: "$22" },
                { label: "Editing / PC Suite", price: "$23" },
              ].map((item, idx) => {
                const rowSpring = dampedSpring(frame, fps, 6 + idx * 5, "silkyUI");
                return (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "18px 24px",
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.09)",
                      opacity: rowSpring,
                      transform: `translateY(${(1 - rowSpring) * 18}px)`,
                    }}
                  >
                    <span style={{ fontFamily: THEME.fonts.display, fontSize: 30, color: "#E2E8F0", fontWeight: 500 }}>
                      {item.label}
                    </span>
                    <LTRToken style={{ fontFamily: THEME.fonts.mono, fontSize: 32, fontWeight: 700, color: "#FFFFFF" }}>
                      {item.price}
                    </LTRToken>
                  </div>
                );
              })}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "22px 26px",
                  borderRadius: 18,
                  background: "rgba(255,46,76,0.14)",
                  border: `2px solid ${THEME.colors.neonRed}`,
                  marginTop: 6,
                }}
              >
                <DirectionalText dir={copy.dir} style={{ fontSize: 34, fontWeight: 700, color: "#FECDD3" }}>
                  {copy.intro.totalLabel}
                </DirectionalText>
                <LTRToken
                  style={{
                    fontSize: 44,
                    fontWeight: 700,
                    color: THEME.colors.neonRed,
                    textDecoration: isPhase3D ? "line-through" : "none",
                    opacity: isPhase3D ? 0.55 : 1,
                  }}
                >
                  $65/MO
                </LTRToken>
              </div>
            </div>

            <DirectionalText
              dir={copy.dir}
              style={{
                position: "relative",
                zIndex: 2,
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.55,
                color: "#CBD5E1",
                borderTop: "1px solid rgba(255,255,255,0.14)",
                paddingTop: 22,
              }}
            >
              {copy.intro.subtitleBeforePrice}{" "}
              <LTRToken style={{ color: "#FFFFFF", fontWeight: 700 }}>$2,000</LTRToken>
            </DirectionalText>

            {isPhase3D && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 440,
                    height: 440,
                    borderRadius: "50%",
                    border: `4px solid ${config.primaryNeonColor}`,
                    opacity: ringOpacity,
                    transform: `scale(${ringScale})`,
                  }}
                />
                <div
                  style={{
                    transform: `scale(${stampScale}) rotate(-11deg)`,
                    padding: "26px 64px",
                    borderRadius: 28,
                    background: "rgba(3, 24, 14, 0.88)",
                    border: `6px solid ${config.primaryNeonColor}`,
                    boxShadow: deepBoxGlow(config.primaryNeonColor, 1.1),
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <LTRToken
                    style={{
                      fontSize: 146,
                      fontWeight: 700,
                      lineHeight: 0.95,
                      color: config.primaryNeonColor,
                      textShadow: deepTextGlow(config.primaryNeonColor, 1.15),
                    }}
                  >
                    $0
                  </LTRToken>
                  <DirectionalText dir={copy.dir} style={{ fontSize: 34, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                    {copy.intro.stampSub}
                  </DirectionalText>
                </div>
              </div>
            )}
          </div>
        </CameraNullLayer>

        {/* PLANE 2 (Z=+160px): Floating Matte-Black Phone + Left Thin Caution Tape */}
        {isPhase3D && (
          <>
            <CameraNullLayer
              z={160}
              x={leftPhoneTx - 410}
              y={-420}
              rotateZ={-22}
              rotateY={24}
              blurPx={nearLeftBlur}
            >
              <div
                style={{
                  width: 280,
                  height: 540,
                  borderRadius: 46,
                  background: "linear-gradient(145deg, #1F242D 0%, #090B0E 100%)",
                  border: "4px solid #3A4250",
                  boxShadow: "0 35px 75px rgba(0,0,0,0.95)",
                  display: "flex",
                  justifyContent: "center",
                  paddingTop: 22,
                }}
              >
                <div style={{ width: 84, height: 22, borderRadius: 99, background: "#000" }} />
              </div>
            </CameraNullLayer>

            <CameraNullLayer
              z={150}
              x={-410}
              y={-60}
              rotateZ={-72}
              blurPx={1.5}
            >
              <CautionTape width={1100} height={64} />
            </CameraNullLayer>

            {/* PLANE 3 (Z=+360px, Heavy Foreground Bokeh 11px, 2.0x Velocity Parallax) */}
            <CameraNullLayer
              z={360}
              x={fgTapeTx}
              y={fgTapeTy}
              rotateZ={-40}
              scale={fgTapeScale}
              blurPx={fgRightBokeh}
              style={{ pointerEvents: "none" }}
            >
              <CautionTape
                width={1850}
                height={165}
                text="WARNING • STOP PAYING $65/MO • GOOGLE FREE SYSTEM • "
              />
            </CameraNullLayer>
          </>
        )}
      </CameraRig3D>

      <FilmGrainAndVignette grainOpacity={0.06} vignetteStrength={0.58} />
    </AbsoluteFill>
  );
};

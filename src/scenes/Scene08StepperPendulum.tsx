import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { CameraRig3D } from "../engine/CameraRig3D";
import { deepBoxGlow } from "../engine/DeepGlow";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

const StepIcon: React.FC<{ type: "bolt" | "doc" | "eye"; active: number }> = ({
  type,
  active,
}) => {
  const on = active > 0.5;
  return (
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: 28,
        background: on ? "linear-gradient(135deg, #0099FF 0%, #0066FF 100%)" : "#E5E7EB",
        boxShadow: on ? deepBoxGlow("#0088FF", 0.55 * active) : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${1 + active * 0.08})`,
        flexShrink: 0,
      }}
    >
      {type === "bolt" && (
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none">
          <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke={on ? "#FFF" : "#9CA3AF"} strokeWidth="2.3" strokeLinejoin="round" fill={on ? "#FFF" : "none"} />
        </svg>
      )}
      {type === "doc" && (
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={on ? "#FFF" : "#9CA3AF"} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M14 2v6h6M8 13h8M8 17h6" stroke={on ? "#FFF" : "#9CA3AF"} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      )}
      {type === "eye" && (
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none">
          <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7z" stroke={on ? "#FFF" : "#9CA3AF"} strokeWidth="2.3" />
          <circle cx="12" cy="12" r="3.2" fill={on ? "#FFF" : "#9CA3AF"} />
        </svg>
      )}
    </div>
  );
};

export const Scene08StepperPendulum: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isRTL = copy.dir === "rtl";

  const step1 = dampedSpring(frame, fps, 20, "pop");
  const line12 = speedGraphInterpolate(frame, [74, 110], [0, 1]);
  const step2 = dampedSpring(frame, fps, 104, "pop");
  const line23 = speedGraphInterpolate(frame, [186, 218], [0, 1]);
  const step3 = dampedSpring(frame, fps, 212, "pop");

  const camScale = speedGraphInterpolate(frame, [0, 52, 90, 290, 312], [0.98, 1.0, 1.42, 1.42, 1.25], SPEED_GRAPH.counterRoll);
  const dirSign = isRTL ? 1 : -1;
  const camX = speedGraphInterpolate(
    frame,
    [0, 55, 108, 165, 222, 285],
    [0, 0, -245 * dirSign, 185 * dirSign, -245 * dirSign, 185 * dirSign],
    SPEED_GRAPH.counterRoll
  );
  const camY = speedGraphInterpolate(frame, [0, 60, 130, 215, 295], [20, 80, 10, -140, -155], SPEED_GRAPH.counterRoll);

  const rows = [
    { type: "bolt" as const, active: step1, title: copy.stepper.step1Title, desc: copy.stepper.step1Desc, showAt: 18 },
    { type: "doc" as const, active: step2, title: copy.stepper.step2Title, ltr: "-14 LUFS", desc: copy.stepper.step2Desc, showAt: 108 },
    { type: "eye" as const, active: step3, title: copy.stepper.step3Title, desc: copy.stepper.step3Desc, showAt: 214 },
  ];

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%)", overflow: "hidden" }}>
      <CameraRig3D camera={{ perspective: 1400, x: camX, y: camY, scale: camScale }}>
        <div
          style={{
            width: 900,
            borderRadius: 48,
            background: "#FFFFFF",
            padding: "76px 64px",
            boxShadow: "0 35px 95px rgba(15, 23, 42, 0.12)",
            border: "1px solid rgba(15,23,42,0.06)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 128,
              right: isRTL ? 108 : undefined,
              left: !isRTL ? 108 : undefined,
              width: 8,
              height: 450,
              background: "#E5E7EB",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${(line12 * 0.5 + line23 * 0.5) * 100}%`,
                background: "linear-gradient(180deg, #0099FF 0%, #0055FF 100%)",
                boxShadow: "0 0 18px rgba(0,136,255,0.7)",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 88, position: "relative", zIndex: 2 }}>
            {rows.map((r) => {
              const textSpring = dampedSpring(frame, fps, r.showAt, "silkyUI");
              return (
                <div
                  key={r.type}
                  style={{
                    display: "flex",
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    gap: 40,
                  }}
                >
                  <StepIcon type={r.type} active={r.active} />
                  <div
                    style={{
                      flex: 1,
                      opacity: frame >= r.showAt ? textSpring : 0.12,
                      transform: `translateX(${(1 - textSpring) * -32 * dirSign}px)`,
                    }}
                  >
                    <DirectionalText dir={copy.dir} style={{ fontSize: 42, fontWeight: 700, color: r.active > 0.5 ? "#0F172A" : "#94A3B8" }}>
                      {r.title}
                      {r.ltr && <LTRToken style={{ color: THEME.colors.electricBlue, fontWeight: 700 }}>{r.ltr}</LTRToken>}
                    </DirectionalText>
                    <DirectionalText dir={copy.dir} style={{ marginTop: 8, fontSize: 30, fontWeight: 500, color: "#475569", lineHeight: 1.45 }}>
                      {r.desc}
                    </DirectionalText>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CameraRig3D>
      <FilmGrainAndVignette grainOpacity={0.025} vignetteStrength={0.16} />
    </AbsoluteFill>
  );
};

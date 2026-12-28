import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { AntigravityLogo } from "../components/BrandLogos";
import { dampedSpring } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene11ColdPhonePendulum: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  const stage2 = frame >= 92;
  const stage3 = frame >= 145;
  const watchPop = dampedSpring(frame, fps, 145, "slam");
  const pendulumDeg = Math.sin(frame * 0.062 - 0.5) * 8;
  const cdRot = frame * 2.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.editorialDark,
        backgroundImage: "radial-gradient(circle at 50% 42%, rgba(0,216,255,0.14) 0%, #0B161B 70%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 520,
          left: -70,
          width: 290,
          height: 290,
          borderRadius: "50%",
          background: "conic-gradient(from 0deg, #94A3B8, #E2E8F0, #38BDF8, #C084FC, #94A3B8)",
          boxShadow: "0 20px 55px rgba(0,0,0,0.7)",
          transform: `rotate(${cdRot}deg)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.78,
        }}
      >
        <div style={{ width: 82, height: 82, borderRadius: "50%", background: THEME.colors.editorialDark, border: "6px solid rgba(255,255,255,0.45)" }} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 340,
          right: 185,
          padding: "20px 28px",
          borderRadius: 24,
          background: "rgba(15, 23, 42, 0.84)",
          border: `1.5px solid ${config.secondaryCyanColor}80`,
          boxShadow: `0 0 38px ${config.secondaryCyanColor}38`,
          display: "flex",
          alignItems: "center",
          gap: 16,
          transform: `translateY(${Math.sin(frame * 0.08) * 8}px)`,
        }}
      >
        <AntigravityLogo size={46} />
        <div>
          <DirectionalText dir={copy.dir} style={{ fontSize: 26, fontWeight: 700, color: "#FFFFFF" }}>
            {copy.coldPhone.badgeTitle}
          </DirectionalText>
          <LTRToken style={{ fontFamily: THEME.fonts.mono, fontSize: 22, fontWeight: 700, color: config.secondaryCyanColor }}>
            31°C • 60FPS • 100%
          </LTRToken>
        </div>
      </div>

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 60px", zIndex: 5 }}>
        <DirectionalText
          dir={copy.dir}
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.2,
            filter: stage3 ? "blur(6px)" : "none",
            opacity: stage3 ? 0.32 : 1,
            transform: stage3 ? "rotateZ(8deg) scale(0.92)" : "none",
          }}
        >
          {!stage2 ? copy.coldPhone.stage1 : copy.coldPhone.stage2}
        </DirectionalText>

        {stage3 && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${0.62 + watchPop * 0.38}) rotate(-4deg)`,
              opacity: watchPop,
              background: THEME.colors.cautionYellow,
              border: "10px solid #090909",
              borderRadius: 28,
              padding: "18px 72px",
              boxShadow: "0 30px 90px rgba(0,0,0,0.85)",
            }}
          >
            <DirectionalText dir={copy.dir} style={{ fontSize: 136, fontWeight: 700, color: "#090909", lineHeight: 1.05 }}>
              {copy.coldPhone.watchBurst}
            </DirectionalText>
          </div>
        )}
      </AbsoluteFill>

      {/* Foreground Swinging Handset Occlusion */}
      <div
        style={{
          position: "absolute",
          top: -55,
          right: -35,
          zIndex: 20,
          transformOrigin: "50% 0%",
          transform: `rotate(${pendulumDeg}deg) scale(0.76)`,
          filter: "drop-shadow(0 30px 45px rgba(0,0,0,0.92))",
          pointerEvents: "none",
        }}
      >
        <svg width={320} height={1120} viewBox="0 0 320 1120">
          <defs>
            <linearGradient id="handsetMetal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#090D12" />
              <stop offset="35%" stopColor="#1E2633" />
              <stop offset="68%" stopColor="#2E3A4A" />
              <stop offset="90%" stopColor="#121821" />
              <stop offset="100%" stopColor="#00D8FF" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="handsetCapMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2F3B4D" />
              <stop offset="50%" stopColor="#141A24" />
              <stop offset="100%" stopColor="#080B10" />
            </linearGradient>
          </defs>
          <path d="M160 0 C130 45, 190 90, 160 135 C130 180, 190 225, 160 270 C130 315, 190 360, 160 405 C130 450, 190 495, 160 540 C130 585, 190 630, 160 675" fill="none" stroke="#161A20" strokeWidth="16" strokeLinecap="round" />
          <path d="M160 0 C130 45, 190 90, 160 135 C130 180, 190 225, 160 270 C130 315, 190 360, 160 405 C130 450, 190 495, 160 540 C130 585, 190 630, 160 675" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(55, 650) rotate(12)">
            <rect x="76" y="30" width="62" height="330" rx="30" fill="url(#handsetMetal)" stroke="#334155" strokeWidth="3.5" />
            <ellipse cx="88" cy="62" rx="66" ry="48" fill="url(#handsetCapMetal)" stroke="#3B495E" strokeWidth="3.5" />
            <ellipse cx="88" cy="332" rx="66" ry="48" fill="url(#handsetCapMetal)" stroke="#3B495E" strokeWidth="3.5" />
            <path d="M126 70 L126 320" stroke="rgba(0,216,255,0.58)" strokeWidth="4" strokeLinecap="round" />
            <path d="M88 30 C118 30, 146 44, 150 62" fill="none" stroke="rgba(0,216,255,0.35)" strokeWidth="3" strokeLinecap="round" />
            <path d="M88 300 C118 300, 146 314, 150 332" fill="none" stroke="rgba(0,216,255,0.35)" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <div style={{ position: "absolute", bottom: 120, left: 48, right: 48, fontFamily: THEME.fonts.mono, fontSize: 17, color: "rgba(255,255,255,0.34)", textAlign: "center", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
        INNOVATING MEANS SHIPPING STUDIO MOTION AT 60FPS WITH ZERO HARDWARE LIMITS
      </div>

      <FilmGrainAndVignette grainOpacity={0.07} vignetteStrength={0.55} />
    </AbsoluteFill>
  );
};

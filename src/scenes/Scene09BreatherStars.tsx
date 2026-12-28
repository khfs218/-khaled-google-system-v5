import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { deepDropFilter } from "../engine/DeepGlow";
import { dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

const NeonStar: React.FC<{
  color: string;
  size: number;
  x: number;
  y: number;
  blur?: number;
  rot: number;
  scale: number;
}> = ({ color, size, x, y, blur = 0, rot, scale }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `rotate(${rot}deg) scale(${scale})`,
      filter: `${deepDropFilter(color, 0.85)} ${blur > 0 ? `blur(${blur}px)` : ""}`,
    }}
  >
    <path fill={color} d="M32 2C32 19 19 32 2 32C19 32 32 45 32 62C32 45 45 32 62 32C45 32 32 19 32 2Z" />
  </svg>
);

export const Scene09BreatherStars: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isPart2 = frame >= 76;

  const p1Fade = speedGraphInterpolate(frame, [0, 42], [0, 1]);
  const p2Frame = Math.max(0, frame - 76);
  const starPop = dampedSpring(frame, fps, 76, "pop");
  const zoomFocus = speedGraphInterpolate(p2Frame, [34, 96], [0, 1]);
  const waveDraw = speedGraphInterpolate(p2Frame, [42, 92], [0, 1]);
  const drift = Math.sin(frame * 0.06) * 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.softLight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {!isPart2 ? (
        <DirectionalText
          dir={copy.dir}
          style={{
            fontSize: 80,
            fontWeight: 700,
            textAlign: "center",
            padding: "0 80px",
            color: `rgba(15, 23, 42, ${0.22 + p1Fade * 0.78})`,
            transform: `scale(${0.95 + p1Fade * 0.05})`,
          }}
        >
          {copy.breather.part1}
        </DirectionalText>
      ) : (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${1.0 + zoomFocus * 0.24}) translateX(${zoomFocus * (copy.dir === "rtl" ? 85 : -85)}px)`,
          }}
        >
          <NeonStar color={config.primaryNeonColor} size={280} x={-65 + drift} y={220} blur={8} rot={frame * 0.6} scale={starPop} />
          <NeonStar color={config.primaryNeonColor} size={310} x={820 - drift} y={1340} blur={9} rot={-frame * 0.5} scale={starPop} />
          <NeonStar color={config.primaryNeonColor} size={126} x={475} y={640 - drift * 0.6} blur={0} rot={frame * 0.9} scale={starPop} />
          <NeonStar color={config.primaryNeonColor} size={78} x={820} y={460 + drift * 0.5} blur={1} rot={-frame * 1.1} scale={starPop} />

          <div style={{ position: "relative", textAlign: "center", padding: "0 70px" }}>
            <DirectionalText
              dir={copy.dir}
              style={{
                fontSize: 86,
                fontWeight: 700,
                color: "#0F172A",
                lineHeight: 1.25,
                transform: `scale(${0.86 + starPop * 0.14})`,
                opacity: starPop,
              }}
            >
              {copy.breather.part2Prefix}{" "}
              <span style={{ position: "relative", display: "inline-block" }}>
                {copy.breather.part2Highlight}
                <svg width={370} height={28} viewBox="0 0 370 28" style={{ position: "absolute", bottom: -28, right: copy.dir === "rtl" ? 0 : undefined, left: copy.dir === "ltr" ? 0 : undefined, overflow: "visible" }}>
                  <path
                    d={
                      copy.dir === "rtl"
                        ? "M366 14 Q 335 2, 304 14 T 242 14 T 180 14 T 118 14 T 56 14 T 4 14"
                        : "M4 14 Q 35 2, 66 14 T 128 14 T 190 14 T 252 14 T 314 14 T 366 14"
                    }
                    fill="none"
                    stroke={config.primaryNeonColor}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={440}
                    strokeDashoffset={440 * (1 - waveDraw)}
                    style={{ filter: deepDropFilter(config.primaryNeonColor, 0.55) }}
                  />
                </svg>
              </span>
            </DirectionalText>
            <DirectionalText
              dir={copy.dir}
              style={{
                marginTop: 42,
                fontSize: 34,
                fontWeight: 600,
                color: "#475569",
                opacity: speedGraphInterpolate(p2Frame, [16, 40], [0, 1]),
              }}
            >
              {copy.breather.part2Sub}
            </DirectionalText>
          </div>
        </AbsoluteFill>
      )}
      <FilmGrainAndVignette grainOpacity={0.025} vignetteStrength={0.18} />
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";
import { DirectionalText } from "../components/UIMockups";

export const Scene10ReplicateWall: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  const zoom = speedGraphInterpolate(frame, [0, 132], [1.0, 1.28]);
  const centerPop = dampedSpring(frame, fps, 36, "slam");

  const rows = [
    { highlight: copy.replicate.w1, dir: 1 },
    { highlight: copy.replicate.w2, dir: -1 },
    { highlight: copy.replicate.center, dir: 0, isCenter: true },
    { highlight: copy.replicate.w2, dir: 1 },
    { highlight: copy.replicate.w1, dir: -1 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#EEF2F0", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36, transform: `scale(${zoom})`, width: "160%", alignItems: "center" }}>
        {rows.map((row, idx) => {
          const shiftX = row.dir * speedGraphInterpolate(frame, [0, 132], [0, 110], SPEED_GRAPH.counterRoll);
          if (row.isCenter) {
            return (
              <div key={idx} style={{ height: 126, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {frame >= 36 && (
                  <DirectionalText
                    dir={copy.dir}
                    style={{
                      fontSize: 110,
                      fontWeight: 700,
                      color: THEME.colors.neonGreenDeep,
                      transform: `scale(${0.65 + centerPop * 0.35})`,
                      opacity: centerPop,
                    }}
                  >
                    {row.highlight}
                  </DirectionalText>
                )}
              </div>
            );
          }

          return (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 44, whiteSpace: "nowrap", transform: `translateX(${shiftX}px)` }}>
              {[0, 1, 2, 3, 4].map((c) => {
                const isMid = c === 2;
                return (
                  <DirectionalText
                    key={c}
                    dir={copy.dir}
                    style={{
                      fontSize: isMid ? 76 : 64,
                      fontWeight: 700,
                      color: isMid ? THEME.colors.neonGreenDeep : "rgba(15, 23, 42, 0.14)",
                    }}
                  >
                    {isMid ? row.highlight : copy.replicate.bgPhrase}
                  </DirectionalText>
                );
              })}
            </div>
          );
        })}
      </div>
      <FilmGrainAndVignette grainOpacity={0.05} vignetteStrength={0.56} />
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { speedGraphInterpolate } from "../engine/speedGraph";
import { DirectionalText } from "../components/UIMockups";

export const Scene12WhiteReset: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const copy = COPY_BY_LANGUAGE[config.language];

  const fade1 = speedGraphInterpolate(frame, [0, 18], [0.15, 1]);
  const fade2 = speedGraphInterpolate(frame, [20, 40], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.paperWhite,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      <DirectionalText
        dir={copy.dir}
        style={{
          fontSize: 78,
          fontWeight: 700,
          color: `rgba(15,23,42,${fade1})`,
          transform: `scale(${0.95 + fade1 * 0.05})`,
        }}
      >
        {copy.whiteReset.line1}
      </DirectionalText>
      <DirectionalText
        dir={copy.dir}
        style={{
          fontSize: 88,
          fontWeight: 700,
          color: "#0F172A",
          opacity: fade2,
          transform: `translateY(${(1 - fade2) * 24}px)`,
        }}
      >
        {copy.whiteReset.line2}
      </DirectionalText>
    </AbsoluteFill>
  );
};

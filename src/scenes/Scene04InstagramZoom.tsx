import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { NeonBentoContent } from "./Scene03NeonBentoGrid";
import { CameraRig3D } from "../engine/CameraRig3D";
import { SPEED_GRAPH, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";
import { InstagramMockup } from "../components/UIMockups";

export const Scene04InstagramZoom: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  const revealOut = speedGraphInterpolate(frame, [0, 24], [0, 1], SPEED_GRAPH.extremeEaseOut);
  const diveIn = speedGraphInterpolate(frame, [30, 185], [0, 1], SPEED_GRAPH.counterRoll);

  // 4-frame Rack-Focus Defocus Pulse at Line 2 insertion
  const defocusPulse =
    frame >= 88 && frame <= 98
      ? speedGraphInterpolate(frame, [88, 92, 98], [0, 7.5, 0], SPEED_GRAPH.extremeEaseOut)
      : 0;

  const camScale = frame < 30 ? 1.92 - revealOut * 0.96 : 0.96 + diveIn * 0.42;
  const camY = frame < 30 ? 130 * (1 - revealOut) : -diveIn * 340;
  const camX = frame < 30 ? 0 : -diveIn * 35;
  const camRotZ = frame < 30 ? 0 : -diveIn * 4.5;

  const line1Full = copy.instagram.captionLine1;
  const line1Chars = Math.floor(speedGraphInterpolate(frame, [34, 82], [0, line1Full.length]));
  const showLine2 = frame >= 92;
  const line2Full = copy.instagram.captionLine2;
  const line2Chars = Math.floor(speedGraphInterpolate(frame, [95, 168], [0, line2Full.length]));
  const mediaBlur = speedGraphInterpolate(frame, [65, 175], [0, 5.5]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.igSurface, overflow: "hidden" }}>
      <CameraRig3D
        camera={{
          perspective: 1200,
          x: camX,
          y: camY,
          scale: camScale,
          rotateZ: camRotZ,
        }}
        style={{
          filter: defocusPulse > 0.1 ? `blur(${defocusPulse.toFixed(2)}px)` : undefined,
        }}
      >
        <InstagramMockup
          dir={copy.dir}
          handle={config.handle}
          domain={config.domain}
          accentColor={config.primaryNeonColor}
          mediaBlurPx={mediaBlur}
          line1Text={line1Full.slice(0, line1Chars)}
          showCursorOnLine1={!showLine2 && frame % 20 < 10}
          showLine2={showLine2}
          line2Text={line2Full.slice(0, line2Chars)}
          commentsLabel={copy.instagram.commentsLabel}
          mediaSlot={<NeonBentoContent localFrame={93} fps={fps} config={config} compact />}
        />
      </CameraRig3D>

      <FilmGrainAndVignette grainOpacity={0.03} vignetteStrength={0.22} />
    </AbsoluteFill>
  );
};

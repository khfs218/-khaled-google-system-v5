import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { CameraRig3D } from "../engine/CameraRig3D";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette, LTRToken } from "../components/CinemaLayers";
import { SpotifyMockup } from "../components/UIMockups";

export const Scene02SpotifyCamera: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  // Compound 3-Axis Camera Rig (Pan + Counter-Roll + Dolly-In)
  const phaseA = speedGraphInterpolate(frame, [6, 26], [0, 1], SPEED_GRAPH.extremeEaseOut);
  const whip = speedGraphInterpolate(frame, [26, 40], [0, 1], SPEED_GRAPH.whipPan);
  const roll = speedGraphInterpolate(frame, [34, 74], [0, 1], SPEED_GRAPH.counterRoll);

  const camRotateZ = frame < 34 ? 22 - phaseA * 2 : 20 - roll * 29; // +22deg -> +20deg -> -9deg
  const camRotateY = frame < 34 ? -6 + phaseA * 4 : -2 + roll * 8;
  const rawCamX = frame < 26 ? 50 - phaseA * 100 : -50 + whip * 85;
  const camX = Math.max(-50, Math.min(50, rawCamX));
  const camY = frame < 26 ? 120 - phaseA * 40 : 80 - whip * 180;
  const camZ = frame < 26 ? phaseA * 40 : 40 + roll * 45;
  const camScale = speedGraphInterpolate(frame, [0, 78], [0.94, 1.06], SPEED_GRAPH.counterRoll);

  const coverBlur = speedGraphInterpolate(frame, [12, 26], [0, 4.2]);
  const lowerTracksBlur = speedGraphInterpolate(frame, [34, 74], [0.5, 7.5]);
  const headlineOpacity = speedGraphInterpolate(frame, [8, 18], [0.1, 1]);

  const track1Spring = dampedSpring(frame, fps, 35, "pop");
  const track2Spring = dampedSpring(frame, fps, 49, "pop");

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1E3A2A 0%, #121212 45%, #090909 100%)",
        overflow: "hidden",
      }}
    >
      <CameraRig3D
        camera={{
          perspective: 1150,
          x: camX,
          y: camY,
          z: camZ,
          rotateY: camRotateY,
          rotateZ: camRotateZ,
          scale: camScale,
        }}
      >
        <SpotifyMockup
          dir={copy.dir}
          brandName={config.brandName}
          accentColor={config.primaryNeonColor}
          headline={copy.spotify.goodHeadline}
          headlineOpacity={headlineOpacity}
          coverBlurPx={coverBlur}
          lowerTracksBlurPx={lowerTracksBlur}
          track1Visible={frame >= 35}
          track1Spring={track1Spring}
          track1Content={
            <>
              {copy.spotify.track1Before} <LTRToken>$60</LTRToken> {copy.spotify.track1After}
            </>
          }
          track2Visible={frame >= 49}
          track2Spring={track2Spring}
          track2Content={
            <>
              {copy.spotify.track2Before} <LTRToken>Google</LTRToken> {copy.spotify.track2After}
            </>
          }
        />
      </CameraRig3D>

      <FilmGrainAndVignette grainOpacity={0.05} vignetteStrength={0.55} />
    </AbsoluteFill>
  );
};

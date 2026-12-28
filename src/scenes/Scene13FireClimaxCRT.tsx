import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { DETECTED_ASSETS } from "../config/detectedAssets";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { CameraRig3D } from "../engine/CameraRig3D";
import { FireTrackMatte } from "../engine/FireTrackMatte";
import { CRTTurnOffFlash } from "../engine/CRTTurnOffFlash";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";
import { DirectionalText, XComposerMockup } from "../components/UIMockups";

export const Scene13FireClimaxCRT: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];
  const isClimax = frame >= 240;

  const tweetText = copy.fireClimax.tweetText;
  const typedChars = Math.floor(speedGraphInterpolate(frame, [8, 108], [0, tweetText.length]));
  const zoomOutX = speedGraphInterpolate(frame, [118, 152], [0, 1]);
  const xScale = 1.14 - zoomOutX * 0.19;
  const xY = 290 * (1 - zoomOutX);
  const xPan = speedGraphInterpolate(frame, [0, 118], [-32, 24], SPEED_GRAPH.counterRoll);

  const climaxFrame = Math.max(0, frame - 240);
  const wordBurst = dampedSpring(frame, fps, 240, "slam");
  const fireZoom = speedGraphInterpolate(climaxFrame, [0, 102], [1.04, 1.32]);

  return (
    <CRTTurnOffFlash frame={frame} triggerFrame={342}>
      {!isClimax ? (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
          <CameraRig3D
            camera={{
              perspective: 1200,
              x: frame < 118 ? xPan : 0,
              y: xY,
              scale: xScale,
            }}
          >
            <XComposerMockup
              dir={copy.dir}
              domain={config.domain}
              typedText={tweetText.slice(0, typedChars)}
              showCursor={frame < 120 && frame % 20 < 12}
              mediaSlot={
                <AbsoluteFill>
                  {DETECTED_ASSETS.fireVideo ? (
                    <OffthreadVideo
                      src={staticFile(DETECTED_ASSETS.fireVideo)}
                      muted
                      startFrom={120}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: `scale(${1.08 + zoomOutX * 0.08})`,
                        filter: "contrast(1.18) saturate(1.25)",
                      }}
                    />
                  ) : (
                    <Img
                      src={staticFile(DETECTED_ASSETS.fireImage)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: `scale(${1.08 + zoomOutX * 0.08})`,
                        filter: "contrast(1.18) saturate(1.25)",
                      }}
                    />
                  )}
                  <AbsoluteFill
                    style={{
                      background: "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.72) 100%)",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                      paddingBottom: 42,
                    }}
                  >
                    {frame >= 156 && (
                      <DirectionalText
                        dir={copy.dir}
                        style={{
                          fontSize: 64,
                          fontWeight: 700,
                          color: "#FFFFFF",
                          textShadow: "0 0 36px rgba(255,120,0,0.85)",
                        }}
                      >
                        {frame < 198 ? copy.fireClimax.overlay1 : copy.fireClimax.overlay2}
                      </DirectionalText>
                    )}
                  </AbsoluteFill>
                </AbsoluteFill>
              }
            />
          </CameraRig3D>
        </AbsoluteFill>
      ) : (
        /* TRUE SVG <mask> ALPHA TRACK MATTE + hue-rotate(185deg) cyan fire */
        <FireTrackMatte
          text={copy.fireClimax.climaxWord}
          dir={copy.dir}
          fontFamily={copy.dir === "rtl" ? THEME.fonts.arabic : THEME.fonts.display}
          fontSize={copy.dir === "rtl" ? 174 : 210}
          fireVideoPath={DETECTED_ASSETS.fireVideo}
          fireImagePath={DETECTED_ASSETS.fireImage}
          fireScale={fireZoom}
          wordScale={0.72 + wordBurst * 0.34}
          hueRotateDeg={185}
        />
      )}

      <FilmGrainAndVignette grainOpacity={0.055} vignetteStrength={0.5} />
    </CRTTurnOffFlash>
  );
};

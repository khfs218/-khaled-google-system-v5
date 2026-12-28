import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { COPY_BY_LANGUAGE, VideoCompositionProps } from "../config/contentConfig";
import { CameraRig3D } from "../engine/CameraRig3D";
import { SPEED_GRAPH, dampedSpring, speedGraphInterpolate } from "../engine/speedGraph";
import { FilmGrainAndVignette } from "../components/CinemaLayers";
import {
  AppleNoteLineItem,
  AppleNotesBody,
  AppleNotesHeader,
} from "../components/UIMockups";

export const Scene07AppleNotes: React.FC<{ config: VideoCompositionProps }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = COPY_BY_LANGUAGE[config.language];

  const dollyScale = speedGraphInterpolate(frame, [0, 192], [1.0, 1.11], SPEED_GRAPH.counterRoll);
  const dollyY = speedGraphInterpolate(frame, [0, 192], [0, -24], SPEED_GRAPH.counterRoll);
  const checkSlide = dampedSpring(frame, fps, 18, "pop");

  const defs = [
    { start: 16, end: 52, prefix: "1. ", brand: "Gemini", body: copy.appleNotes.line1Body, ltrEnd: "" },
    { start: 58, end: 100, prefix: "2. ", brand: "AI Studio", body: copy.appleNotes.line2Body, ltrEnd: "-14 LUFS" },
    { start: 106, end: 152, prefix: "3. ", brand: "Antigravity", body: copy.appleNotes.line3Body, ltrEnd: "60fps" },
  ];

  const activeIdx = frame < 58 ? 0 : frame < 106 ? 1 : 2;
  const items: AppleNoteLineItem[] = defs
    .map((ln, idx) => {
      if (frame < ln.start) return null;
      const total = ln.body.length + ln.ltrEnd.length;
      const visible = Math.floor(speedGraphInterpolate(frame, [ln.start, ln.end], [0, total]));
      return {
        brand: ln.brand,
        prefix: ln.prefix,
        shownBody: ln.body.slice(0, Math.min(visible, ln.body.length)),
        shownEnd: visible > ln.body.length ? ln.ltrEnd.slice(0, visible - ln.body.length) : "",
        isActive: idx === activeIdx,
      };
    })
    .filter((x): x is AppleNoteLineItem => x !== null);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.paperWhite, overflow: "hidden" }}>
      <AppleNotesHeader
        dir={copy.dir}
        timeLabel="02:00"
        silentLabel={copy.appleNotes.silentBadge}
        checkSlide={checkSlide}
      />

      <CameraRig3D camera={{ perspective: 1400 }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            transformOrigin: copy.dir === "rtl" ? "85% 45%" : "15% 45%",
            transform: `translate3d(0px, ${dollyY}px, 0px) scale(${dollyScale})`,
          }}
        >
          <AppleNotesBody
            dir={copy.dir}
            title={copy.appleNotes.title}
            cursorVisible={frame >= 16 && frame % 26 < 16}
            items={items}
          />
        </div>
      </CameraRig3D>

      <FilmGrainAndVignette grainOpacity={0.025} vignetteStrength={0.14} />
    </AbsoluteFill>
  );
};

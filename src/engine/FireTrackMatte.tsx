import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from "remotion";
import { THEME } from "../theme";

/**
 * True Alpha Track Matte + Color Invert (`FIRE`) Component.
 * Uses a real SVG `<mask>` (with `<foreignObject>` video/image inside) so the live
 * blazing fire footage plays INSIDE the Arabic/English letters with
 * `filter: invert(1) hue-rotate(190deg) saturate(2.8)` for violent Cyan-vs-Orange contrast.
 */
export const FireTrackMatte: React.FC<{
  text: string;
  dir: "rtl" | "ltr";
  fontFamily: string;
  fontSize?: number;
  fireVideoPath: string | null;
  fireImagePath: string;
  fireScale?: number;
  wordScale?: number;
  hueRotateDeg?: number;
}> = ({
  text,
  dir,
  fontFamily,
  fontSize = 176,
  fireVideoPath,
  fireImagePath,
  fireScale = 1.15,
  wordScale = 1,
  hueRotateDeg = 185,
}) => {
  const maskId = "fire-alpha-track-matte";

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* OUTER LAYER: Blazing Orange/Gold Live Fire */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {fireVideoPath ? (
          <OffthreadVideo
            src={staticFile(fireVideoPath)}
            muted
            startFrom={120}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${fireScale})`,
              filter: "contrast(1.2) saturate(1.28)",
            }}
          />
        ) : (
          <Img
            src={staticFile(fireImagePath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${fireScale})`,
              filter: "contrast(1.2) saturate(1.28)",
            }}
          />
        )}
      </AbsoluteFill>

      {/* Subtle Radial Contrast Framing */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06) 24%, rgba(0,0,0,0.68) 100%)",
        }}
      />

      {/* INNER TRACK MATTE LAYER: Live Cyan Fire clipped strictly inside SVG <mask> letters */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          filter: `drop-shadow(0 0 38px rgba(0,216,255,0.85))`,
        }}
      >
        <svg
          width={THEME.width}
          height={THEME.height}
          viewBox={`0 0 ${THEME.width} ${THEME.height}`}
          style={{ width: "100%", height: "100%" }}
        >
          <defs>
            <mask id={maskId}>
              <rect
                x={0}
                y={0}
                width={THEME.width}
                height={THEME.height}
                fill="#000000"
              />
              <g
                transform={`translate(${THEME.width / 2}, ${
                  THEME.height / 2
                }) scale(${wordScale})`}
              >
                <text
                  x={0}
                  y={0}
                  textAnchor="middle"
                  dominantBaseline="central"
                  direction={dir}
                  fill="#FFFFFF"
                  fontFamily={fontFamily}
                  fontWeight={700}
                  fontSize={fontSize}
                >
                  {text}
                </text>
              </g>
            </mask>
          </defs>

          <foreignObject
            x={0}
            y={0}
            width={THEME.width}
            height={THEME.height}
            mask={`url(#${maskId})`}
          >
            <div
              style={{
                width: THEME.width,
                height: THEME.height,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {fireVideoPath ? (
                <OffthreadVideo
                  src={staticFile(fireVideoPath)}
                  muted
                  startFrom={120}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${fireScale * 1.06})`,
                    filter: `hue-rotate(${hueRotateDeg}deg) saturate(3.4) brightness(1.5) contrast(1.35)`,
                  }}
                />
              ) : (
                <Img
                  src={staticFile(fireImagePath)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${fireScale * 1.06})`,
                    filter: `hue-rotate(${hueRotateDeg}deg) saturate(3.4) brightness(1.5) contrast(1.35)`,
                  }}
                />
              )}
            </div>
          </foreignObject>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

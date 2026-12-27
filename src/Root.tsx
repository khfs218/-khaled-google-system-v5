import React from "react";
import { Composition } from "remotion";
import { THEME } from "./theme";
import { DEFAULT_VIDEO_PROPS } from "./config/contentConfig";
import { KhaledGoogleSystem } from "./KhaledGoogleSystem";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Default Arabic 60fps Composition (One-Click editable props in Studio & CLI) */}
      <Composition
        id="KhaledGoogleSystem60fps"
        component={KhaledGoogleSystem}
        durationInFrames={THEME.durationInFrames}
        fps={THEME.fps}
        width={THEME.width}
        height={THEME.height}
        defaultProps={DEFAULT_VIDEO_PROPS}
      />

      {/* Ready-to-Render English Twin Composition */}
      <Composition
        id="KhaledGoogleSystem60fpsEN"
        component={KhaledGoogleSystem}
        durationInFrames={THEME.durationInFrames}
        fps={THEME.fps}
        width={THEME.width}
        height={THEME.height}
        defaultProps={{
          ...DEFAULT_VIDEO_PROPS,
          language: "en",
        }}
      />
    </>
  );
};

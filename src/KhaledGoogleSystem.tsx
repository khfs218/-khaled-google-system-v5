import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TIMELINE } from "./theme";
import { DETECTED_ASSETS } from "./config/detectedAssets";
import { DEFAULT_VIDEO_PROPS, VideoCompositionProps } from "./config/contentConfig";
import { DeepGlowSvgDefs } from "./engine/DeepGlow";

import { Scene01IntroInvoice } from "./scenes/Scene01IntroInvoice";
import { Scene02SpotifyCamera } from "./scenes/Scene02SpotifyCamera";
import { Scene03NeonBentoGrid } from "./scenes/Scene03NeonBentoGrid";
import { Scene04InstagramZoom } from "./scenes/Scene04InstagramZoom";
import { Scene05SunlitPhone } from "./scenes/Scene05SunlitPhone";
import { Scene06NightClockRack } from "./scenes/Scene06NightClockRack";
import { Scene07AppleNotes } from "./scenes/Scene07AppleNotes";
import { Scene08StepperPendulum } from "./scenes/Scene08StepperPendulum";
import { Scene09BreatherStars } from "./scenes/Scene09BreatherStars";
import { Scene10ReplicateWall } from "./scenes/Scene10ReplicateWall";
import { Scene11ColdPhonePendulum } from "./scenes/Scene11ColdPhonePendulum";
import { Scene12WhiteReset } from "./scenes/Scene12WhiteReset";
import { Scene13FireClimaxCRT } from "./scenes/Scene13FireClimaxCRT";
import { Scene14OutroKhaledPhone } from "./scenes/Scene14OutroKhaledPhone";

export const KhaledGoogleSystem: React.FC<Partial<VideoCompositionProps>> = (
  incomingProps
) => {
  const config: VideoCompositionProps = {
    ...DEFAULT_VIDEO_PROPS,
    ...incomingProps,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Global Multi-Octave Optical Deep Glow SVG Filter Definitions */}
      <DeepGlowSvgDefs />

      {/* 14-Scene Hybrid Cinema Timeline */}
      <Sequence from={TIMELINE.s01_intro.start} durationInFrames={TIMELINE.s01_intro.duration}>
        <Scene01IntroInvoice config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s02_spotify.start} durationInFrames={TIMELINE.s02_spotify.duration}>
        <Scene02SpotifyCamera config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s03_bento.start} durationInFrames={TIMELINE.s03_bento.duration}>
        <Scene03NeonBentoGrid config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s04_instagram.start} durationInFrames={TIMELINE.s04_instagram.duration}>
        <Scene04InstagramZoom config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s05_sunlitPhone.start} durationInFrames={TIMELINE.s05_sunlitPhone.duration}>
        <Scene05SunlitPhone config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s06_nightClock.start} durationInFrames={TIMELINE.s06_nightClock.duration}>
        <Scene06NightClockRack config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s07_appleNotes.start} durationInFrames={TIMELINE.s07_appleNotes.duration}>
        <Scene07AppleNotes config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s08_stepper.start} durationInFrames={TIMELINE.s08_stepper.duration}>
        <Scene08StepperPendulum config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s09_breather.start} durationInFrames={TIMELINE.s09_breather.duration}>
        <Scene09BreatherStars config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s10_replicate.start} durationInFrames={TIMELINE.s10_replicate.duration}>
        <Scene10ReplicateWall config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s11_coldPhone.start} durationInFrames={TIMELINE.s11_coldPhone.duration}>
        <Scene11ColdPhonePendulum config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s12_whiteReset.start} durationInFrames={TIMELINE.s12_whiteReset.duration}>
        <Scene12WhiteReset config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s13_fireClimax.start} durationInFrames={TIMELINE.s13_fireClimax.duration}>
        <Scene13FireClimaxCRT config={config} />
      </Sequence>
      <Sequence from={TIMELINE.s14_outroPhone.start} durationInFrames={TIMELINE.s14_outroPhone.duration}>
        <Scene14OutroKhaledPhone config={config} />
      </Sequence>

      {/* Master Audio & Synchronized Procedural SFX Mix */}
      <Audio
        src={staticFile("sfx/ambient_bed.wav")}
        volume={DETECTED_ASSETS.voiceoverAudio ? 0.10 : 0.22}
      />
      {DETECTED_ASSETS.voiceoverAudio && (
        <Audio src={staticFile(DETECTED_ASSETS.voiceoverAudio)} volume={1.0} />
      )}

      <Sequence from={45} durationInFrames={45}>
        <Audio src={staticFile("sfx/stamp_slam.wav")} volume={0.92} />
      </Sequence>
      <Sequence from={TIMELINE.s02_spotify.start + 26} durationInFrames={28}>
        <Audio src={staticFile("sfx/whip_pan.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={TIMELINE.s03_bento.start + 15} durationInFrames={16}>
        <Audio src={staticFile("sfx/neon_pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={TIMELINE.s03_bento.start + 27} durationInFrames={16}>
        <Audio src={staticFile("sfx/neon_pop.wav")} volume={0.68} />
      </Sequence>
      <Sequence from={TIMELINE.s03_bento.start + 51} durationInFrames={16}>
        <Audio src={staticFile("sfx/neon_pop.wav")} volume={0.72} />
      </Sequence>
      <Sequence from={TIMELINE.s04_instagram.start} durationInFrames={26}>
        <Audio src={staticFile("sfx/whip_pan.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={TIMELINE.s04_instagram.start + 88} durationInFrames={18}>
        <Audio src={staticFile("sfx/rack_pulse.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={TIMELINE.s05_sunlitPhone.start + 46} durationInFrames={30}>
        <Audio src={staticFile("sfx/neon_pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={TIMELINE.s05_sunlitPhone.start + 142} durationInFrames={30}>
        <Audio src={staticFile("sfx/imessage_ding.wav")} volume={0.78} />
      </Sequence>
      <Sequence from={TIMELINE.s06_nightClock.start + 24} durationInFrames={10}>
        <Audio src={staticFile("sfx/clock_tick.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={TIMELINE.s06_nightClock.start + 54} durationInFrames={10}>
        <Audio src={staticFile("sfx/clock_tick.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={TIMELINE.s06_nightClock.start + 84} durationInFrames={10}>
        <Audio src={staticFile("sfx/clock_tick.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={TIMELINE.s06_nightClock.start + 108} durationInFrames={32}>
        <Audio src={staticFile("sfx/clock_lock.wav")} volume={0.26} />
      </Sequence>
      {[24, 38, 52, 78, 92, 108, 132, 148, 162].map((offset) => (
        <Sequence key={`note-key-${offset}`} from={TIMELINE.s07_appleNotes.start + offset} durationInFrames={8}>
          <Audio src={staticFile("sfx/key_click.wav")} volume={0.42} />
        </Sequence>
      ))}
      <Sequence from={TIMELINE.s08_stepper.start + 104} durationInFrames={24}>
        <Audio src={staticFile("sfx/sparkle_ping.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={TIMELINE.s08_stepper.start + 212} durationInFrames={24}>
        <Audio src={staticFile("sfx/sparkle_ping.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={TIMELINE.s09_breather.start + 76} durationInFrames={26}>
        <Audio src={staticFile("sfx/sparkle_ping.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={TIMELINE.s11_coldPhone.start + 145} durationInFrames={38}>
        <Audio src={staticFile("sfx/stamp_slam.wav")} volume={0.78} />
      </Sequence>
      <Sequence from={TIMELINE.s13_fireClimax.start + 240} durationInFrames={88}>
        <Audio src={staticFile("sfx/fire_boom.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={TIMELINE.s13_fireClimax.start + 342} durationInFrames={26}>
        <Audio src={staticFile("sfx/crt_shutdown.wav")} volume={0.88} />
      </Sequence>
      <Sequence from={TIMELINE.s14_outroPhone.start + 20} durationInFrames={55}>
        <Audio src={staticFile("sfx/outro_chime.wav")} volume={0.85} />
      </Sequence>
    </AbsoluteFill>
  );
};

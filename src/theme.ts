import { Easing } from "remotion";
import { loadFont as loadArabicFont } from "@remotion/google-fonts/IBMPlexSansArabic";
import { loadFont as loadDisplayFont } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMonoFont } from "@remotion/google-fonts/JetBrainsMono";

const arabicLoaded = loadArabicFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
});

const displayLoaded = loadDisplayFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const monoLoaded = loadMonoFont("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const THEME = {
  fps: 60,
  width: 1080,
  height: 1920,
  durationSec: 45,
  durationInFrames: 2700,

  fonts: {
    arabic: `${arabicLoaded.fontFamily}, "Noto Sans Arabic", sans-serif`,
    display: `${displayLoaded.fontFamily}, sans-serif`,
    mono: `${monoLoaded.fontFamily}, monospace`,
  },

  colors: {
    obsidian: "#05070A",
    cyberDark: "#050A0C",
    pitchBlack: "#000000",
    editorialDark: "#0B161B",
    paperWhite: "#FFFFFF",
    softLight: "#F3F4F6",
    igSurface: "#F0F0F0",
    spotifyBg: "#121212",
    spotifyGreen: "#1DB954",
    neonGreen: "#00FF66",
    neonGreenDeep: "#00551A",
    neonRed: "#FF2E4C",
    neonOrange: "#FF6B00",
    electricBlue: "#0088FF",
    cyanFire: "#00D8FF",
    cautionYellow: "#FFD500",
    amberGlow: "#FF9F2E",
    textLight: "#F8FAFC",
    textMuted: "#94A3B8",
    textDark: "#0F172A",
  },

  easings: {
    expoOut: Easing.bezier(0.16, 1, 0.3, 1),
    counterRoll: Easing.bezier(0.22, 1, 0.36, 1),
    whipInOut: Easing.bezier(0.77, 0, 0.175, 1),
    snapOut: Easing.bezier(0.12, 0.92, 0.24, 1),
  },

  springs: {
    slam: { damping: 14, stiffness: 320, mass: 0.7 },
    elasticBento: { damping: 15, stiffness: 260, mass: 0.85 },
    silkyUI: { damping: 20, stiffness: 190, mass: 0.9 },
    pop: { damping: 16, stiffness: 280, mass: 0.75 },
  },
} as const;

export const sec = (seconds: number, fps = THEME.fps): number =>
  Math.round(seconds * fps);

// Exact 14-scene timeline (00:00.000 -> 00:45.000 @ 60fps = 2700 frames)
export const TIMELINE = {
  s01_intro: { start: sec(0.0), duration: sec(2.0) },       // 00:00.000 - 00:02.000
  s02_spotify: { start: sec(2.0), duration: sec(1.3) },     // 00:02.000 - 00:03.300
  s03_bento: { start: sec(3.3), duration: sec(1.55) },      // 00:03.300 - 00:04.850
  s04_instagram: { start: sec(4.85), duration: sec(3.15) }, // 00:04.850 - 00:08.000
  s05_sunlitPhone: { start: sec(8.0), duration: sec(4.5) }, // 00:08.000 - 00:12.500
  s06_nightClock: { start: sec(12.5), duration: sec(3.3) }, // 00:12.500 - 00:15.800
  s07_appleNotes: { start: sec(15.8), duration: sec(3.2) }, // 00:15.800 - 00:19.000
  s08_stepper: { start: sec(19.0), duration: sec(5.2) },    // 00:19.000 - 00:24.200
  s09_breather: { start: sec(24.2), duration: sec(3.2) },   // 00:24.200 - 00:27.400
  s10_replicate: { start: sec(27.4), duration: sec(2.2) },  // 00:27.400 - 00:29.600
  s11_coldPhone: { start: sec(29.6), duration: sec(3.8) },  // 00:29.600 - 00:33.400
  s12_whiteReset: { start: sec(33.4), duration: sec(1.1) }, // 00:33.400 - 00:34.500
  s13_fireClimax: { start: sec(34.5), duration: sec(6.5) }, // 00:34.500 - 00:41.000
  s14_outroPhone: { start: sec(41.0), duration: sec(4.0) }, // 00:41.000 - 00:45.000
} as const;

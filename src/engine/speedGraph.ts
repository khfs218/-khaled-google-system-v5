import { Easing, interpolate, spring } from "remotion";

export const SPEED_GRAPH = {
  /** Extreme Ease-Out: rapid launch, long velvety deceleration */
  extremeEaseOut: Easing.bezier(0.16, 1, 0.3, 1),
  /** Counter-Roll / Liquid Camera curve */
  counterRoll: Easing.bezier(0.22, 1, 0.36, 1),
  /** Whip-Pan fast S-curve */
  whipPan: Easing.bezier(0.77, 0, 0.175, 1),
  /** Crisp Snap-Out for exits (faster than entrances) */
  snapExit: Easing.bezier(0.4, 0, 1, 1),
} as const;

export const SPRING_PRESETS = {
  slam: { damping: 14, stiffness: 320, mass: 0.7 },
  elasticBento: { damping: 15, stiffness: 260, mass: 0.85 },
  silkyUI: { damping: 20, stiffness: 190, mass: 0.9 },
  pop: { damping: 16, stiffness: 280, mass: 0.75 },
  counterRoll: { damping: 22, stiffness: 150, mass: 1.0 },
} as const;

/** Clamped non-linear Speed Graph interpolation (never linear) */
export const speedGraphInterpolate = (
  frame: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing: (t: number) => number = SPEED_GRAPH.extremeEaseOut
): number =>
  interpolate(frame, inputRange, outputRange, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Damped physical spring helper */
export const dampedSpring = (
  frame: number,
  fps: number,
  delayFrames = 0,
  preset: keyof typeof SPRING_PRESETS = "pop"
): number =>
  spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS[preset],
  });

/** Exponentially decaying impact recoil shake */
export const computeRecoilShake = (
  frame: number,
  impactFrame: number,
  amplitude = 14,
  durationFrames = 16
): { x: number; y: number } => {
  const local = frame - impactFrame;
  if (local < 0 || local > durationFrames) return { x: 0, y: 0 };
  const decay = Math.exp(-local * 0.24);
  return {
    x: Math.sin(local * 2.9) * amplitude * decay,
    y: Math.cos(local * 3.7) * (amplitude * 0.85) * decay,
  };
};

// All timing derives from the SRT (src/lib/cues.ts). Nothing is hand-placed in frames
// except small offsets relative to a cue.
import {cues} from "./cues";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
/** Visuals enter this many frames before the matching words. */
export const LEAD = 5;

const toFrame = (ms: number) => Math.round((ms * FPS) / 1000);
export const cueStart = (n: number) => toFrame(cues[n - 1].startMs);
export const cueEnd = (n: number) => toFrame(cues[n - 1].endMs);
export const TOTAL_FRAMES = cueEnd(cues.length);

/** First cue (1-based) of every scene. Scene boundaries always fall on cue boundaries. */
export const SCENE_FIRST_CUE = [1, 3, 6, 11, 15, 20, 26, 31, 36, 43, 50, 56] as const;
export const SCENE_COUNT = SCENE_FIRST_CUE.length;

export const sceneFrom = (i: number) =>
  i === 0 ? 0 : Math.max(0, cueStart(SCENE_FIRST_CUE[i]) - LEAD);
export const sceneTo = (i: number) => (i === SCENE_COUNT - 1 ? TOTAL_FRAMES : sceneFrom(i + 1));
export const sceneDur = (i: number) => sceneTo(i) - sceneFrom(i);

/** Absolute frame at which a visual for cue n should start (LEAD frames early). */
export const A = (cue: number, off = 0) => Math.max(0, cueStart(cue) - LEAD + off);

/** Scene-local frame for cue n (+ offset). Use inside a scene component. */
export const sceneT = (i: number) => {
  const from = sceneFrom(i);
  const t = (cue: number, off = 0) => Math.max(0, cueStart(cue) - LEAD - from + off);
  /** k items spread evenly over a cue; returns local frame of item idx (0-based). */
  t.spread = (cue: number, k: number, idx: number, off = 0) =>
    Math.max(0, Math.round(cueStart(cue) - LEAD - from + ((cueEnd(cue) - cueStart(cue)) * idx) / k) + off);
  t.len = (cue: number) => cueEnd(cue) - cueStart(cue);
  t.dur = sceneDur(i);
  return t;
};

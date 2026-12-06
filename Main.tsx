import React from "react";
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from "remotion";
import {theme} from "./theme";
import {copy} from "./copy";
import {SFX_ENABLED} from "./config";
import {A, SCENE_COUNT, TOTAL_FRAMES, cueStart, sceneDur, sceneFrom} from "./lib/timing";
import {BgMesh, Grade, Grain, Vignette} from "./components/Layers";
import {clampOpts} from "./components/kit";
import {PreviewAudio} from "./components/PreviewAudio";
import {SfxTrack} from "./sfx";
import {S1, S2, S3, S4} from "./scenes/scenes1";
import {S5, S6, S7, S8} from "./scenes/scenes2";
import {S9, S10, S11, S12} from "./scenes/scenes3";

const SCENES: React.FC[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];

/** Entry blur-free "scale-through": next scene eases in, current scene exits in ~10 frames. */
const SceneShell: React.FC<{dur: number; last: boolean; children: React.ReactNode}> = ({dur, last, children}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], {easing: theme.ease.out, ...clampOpts});
  const exit = last ? 0 : interpolate(frame, [dur - 10, dur - 1], [0, 1], {easing: theme.ease.in, ...clampOpts});
  const opacity = enter * (1 - exit);
  const scale = interpolate(enter, [0, 1], [0.97, 1]) * (1 + 0.04 * exit);
  return <AbsoluteFill style={{opacity, transform: `scale(${scale})`}}>{children}</AbsoluteFill>;
};

/** The story ends in darkness (cue 60), then a single quiet end card. */
const BlackOut: React.FC = () => {
  const frame = useCurrentFrame();
  const start = A(60, 2);
  const o = interpolate(frame, [start, start + 16], [0, 1], {easing: theme.ease.in, ...clampOpts});
  const textIn = interpolate(frame, [start + 36, start + 56], [0, 1], {easing: theme.ease.out, ...clampOpts});
  return (
    <>
      <AbsoluteFill style={{background: theme.colors.black, opacity: o}} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", opacity: textIn}}>
        <div style={{fontSize: 64, fontWeight: 500, color: theme.colors.textDim, letterSpacing: 0, transform: `translateY(${(1 - textIn) * 14}px)`}}>
          {copy.s12.end}
        </div>
      </AbsoluteFill>
    </>
  );
};

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  // red tension slowly rises through the story and peaks at the last scenes
  const tension = interpolate(frame, [0, cueStart(50), TOTAL_FRAMES], [0.1, 0.45, 1], clampOpts);
  return (
    <AbsoluteFill style={{background: theme.colors.bg, fontFamily: theme.fonts.main, color: theme.colors.text}}>
      <style>{"*{box-sizing:border-box}"}</style>
      <BgMesh tension={tension} />
      {SCENES.map((Scene, i) => (
        <Sequence key={i} from={sceneFrom(i)} durationInFrames={sceneDur(i)} name={`Scene ${i + 1}`}>
          <SceneShell dur={sceneDur(i)} last={i === SCENE_COUNT - 1}>
            <Scene />
          </SceneShell>
        </Sequence>
      ))}
      <Grade />
      <BlackOut />
      <Grain />
      <Vignette />
      <PreviewAudio />
      {SFX_ENABLED && <SfxTrack />}
    </AbsoluteFill>
  );
};

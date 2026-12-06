import React from "react";
import {Audio, Sequence, staticFile} from "remotion";
import {A, FPS, SCENE_COUNT, sceneFrom} from "./lib/timing";

type Name = "pop" | "click" | "whoosh" | "chime" | "thud";
/** Real file lengths in seconds (see scripts/make_sfx.py). */
const LEN: Record<Name, number> = {pop: 0.34, click: 0.24, whoosh: 0.8, chime: 0.5, thud: 0.5};
type Ev = {f: number; n: Name; v: number; r?: number};

const ev = (f: number, n: Name, v: number, r = 1): Ev => ({f, n, v, r});

// Every frame is derived from SRT cue starts (A = cue start − LEAD) plus a small offset that mirrors
// the delay used by the visual, so each sound lands with its picture. Only main entrances / reveals /
// transitions get a sound — not every staggered item.
const events = (): Ev[] => {
  const e: Ev[] = [];
  // scene transitions: one smooth whoosh just before every cut
  for (let i = 1; i < SCENE_COUNT; i++) e.push(ev(sceneFrom(i) - 4, "whoosh", 0.26, i % 2 ? 1 : 1.08));

  // S1 hook
  e.push(ev(2, "thud", 0.3), ev(12, "pop", 0.24, 0.95), ev(24, "pop", 0.22, 1.12), ev(A(2), "pop", 0.2, 1.05));
  // S2
  e.push(ev(A(3, 2), "pop", 0.26), ev(A(3, 8), "click", 0.28), ev(A(5), "chime", 0.28));
  // S3
  e.push(ev(A(6), "pop", 0.22), ev(A(7), "pop", 0.26), ev(A(8), "pop", 0.26, 1.1), ev(A(9), "pop", 0.2, 1.05));
  // S4 – voice chip, call cut, door, three knocks (soft thuds)
  e.push(ev(A(11), "pop", 0.22), ev(A(13), "click", 0.28), ev(A(13, 24), "pop", 0.26));
  e.push(ev(A(14, 20), "thud", 0.34, 1), ev(A(14, 46), "thud", 0.32, 0.94), ev(A(14, 72), "thud", 0.3, 0.88));
  // S5
  e.push(ev(A(15), "pop", 0.26), ev(A(16, 6), "pop", 0.2, 0.95), ev(A(19, 12), "pop", 0.2, 1.1));
  // S6
  e.push(ev(A(20), "pop", 0.2), ev(A(22), "pop", 0.26), ev(A(23, 30), "pop", 0.26, 1.12), ev(A(25, 8), "thud", 0.3), ev(A(25, 12), "chime", 0.24));
  // S7
  e.push(ev(A(26, 4), "pop", 0.26), ev(A(29), "click", 0.28), ev(A(30, 14), "chime", 0.26));
  // S8
  e.push(ev(A(31), "whoosh", 0.22, 1.1), ev(A(31, 16), "thud", 0.3, 1.05), ev(A(33, 8), "click", 0.28), ev(A(34, 30), "pop", 0.22));
  // S9
  e.push(ev(A(36), "pop", 0.22), ev(A(39, 2), "pop", 0.28, 0.95), ev(A(40, 14), "click", 0.3), ev(A(41, 24), "click", 0.26, 0.95));
  // S10
  e.push(ev(A(43, 6), "pop", 0.2), ev(A(43, 20), "whoosh", 0.2, 1.15), ev(A(45), "pop", 0.24), ev(A(47), "chime", 0.26), ev(A(49), "thud", 0.3));
  // S11
  e.push(ev(A(50), "pop", 0.2), ev(A(52), "pop", 0.26), ev(A(53), "pop", 0.26, 1.1), ev(A(54), "pop", 0.22), ev(A(55), "thud", 0.32, 0.95));
  // S12
  e.push(ev(A(57, 40), "thud", 0.32, 0.9), ev(A(58, 30), "pop", 0.26), ev(A(59, 36), "chime", 0.3, 0.95));
  return e.filter((x) => x.f >= 0).sort((a, b) => a.f - b.f);
};

export const SfxTrack: React.FC = () => {
  return (
    <>
      {events().map((x, i) => (
        <Sequence key={i} from={x.f} durationInFrames={Math.ceil((LEN[x.n] / (x.r ?? 1)) * FPS) + 2} name={`sfx-${x.n}`}>
          <Audio src={staticFile(`sfx/${x.n}.wav`)} volume={x.v} playbackRate={x.r ?? 1} />
        </Sequence>
      ))}
    </>
  );
};

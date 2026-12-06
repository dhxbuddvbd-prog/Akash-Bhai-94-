import React, {useEffect, useState} from "react";
import {Audio, getRemotionEnvironment, staticFile} from "remotion";
import {VOICEOVER_IN_PREVIEW, VOICEOVER_IN_RENDER} from "../config";

/** Plays public/voiceover.mp3 if it exists; silently skipped otherwise. Off in renders by default. */
export const PreviewAudio: React.FC = () => {
  const rendering = getRemotionEnvironment().isRendering;
  const enabled = rendering ? VOICEOVER_IN_RENDER : VOICEOVER_IN_PREVIEW;
  const [found, setFound] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let dead = false;
    fetch(staticFile("voiceover.mp3"), {method: "HEAD"})
      .then((r) => {
        const type = r.headers.get("content-type") ?? "";
        if (!dead && r.ok && (type.includes("audio") || type.includes("mpeg") || type.includes("octet"))) setFound(true);
      })
      .catch(() => undefined);
    return () => {
      dead = true;
    };
  }, [enabled]);

  if (!enabled || !found) return null;
  return <Audio src={staticFile("voiceover.mp3")} volume={1} />;
};

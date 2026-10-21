"use client";
import { useEffect, useState, type RefObject } from "react";
import { activeCueIndex, type Cue } from "@/lib/subtitles";

// Read the media clock each display frame, updating React only at cue boundaries.
// This improves display latency; it cannot correct inaccurate ASR timestamps.
export function useCueClock(ref: RefObject<HTMLVideoElement | null>, cues: Cue[], offset: number, loop: number | null, source: string) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const media = ref.current;
    if (!media) { setActive(-1); return; }
    let frame = 0;
    function sync() {
      if (!media) return;
      const cue = loop !== null ? cues[loop] : undefined;
      if (cue && !media.paused && (media.currentTime >= cue.end + offset || media.currentTime < cue.start + offset - .2)) {
        media.currentTime = Math.max(0, cue.start + offset);
      }
      setActive(activeCueIndex(cues, media.currentTime, offset));
    }
    function tick() { sync(); if (!media!.paused && !media!.ended) frame = requestAnimationFrame(tick); }
    function start() { cancelAnimationFrame(frame); tick(); }
    function stop() { cancelAnimationFrame(frame); sync(); }
    media.addEventListener("play", start);
    media.addEventListener("pause", stop);
    media.addEventListener("ended", stop);
    media.addEventListener("seeking", sync);
    media.addEventListener("seeked", sync);
    media.addEventListener("timeupdate", sync);
    media.addEventListener("loadedmetadata", sync);
    start();
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("play", start); media.removeEventListener("pause", stop); media.removeEventListener("ended", stop);
      media.removeEventListener("seeking", sync); media.removeEventListener("seeked", sync); media.removeEventListener("timeupdate", sync); media.removeEventListener("loadedmetadata", sync);
    };
  }, [ref, cues, offset, loop, source]);
  return active;
}

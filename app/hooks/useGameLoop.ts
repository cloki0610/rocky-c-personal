"use client";

import { useEffect, useRef } from "react";
import type {
  GameFrame,
  UseGameLoopOptions,
} from "@/app/games/interfaces/GamesTypes";

/* longest reported frame, so a tab switch does not make the game jump ahead */
const MAX_FRAME_SECONDS = 0.05;

/**
 * Calls `onFrame` every animation frame while `enabled`, always using the
 * handler from the latest render. The loop ends when `onFrame` returns false;
 * change `runId` to start it again for a new run.
 */
export default function useGameLoop(
  onFrame: GameFrame,
  { enabled = true, runId = 0 }: UseGameLoopOptions = {},
): void {
  const latestFrame = useRef(onFrame);

  useEffect(() => {
    latestFrame.current = onFrame;
  }, [onFrame]);

  useEffect(() => {
    if (!enabled) return;
    let raf: number;
    let last = performance.now();

    const frame = (now: number) => {
      const seconds = Math.min(MAX_FRAME_SECONDS, (now - last) / 1000);
      last = now;
      if (latestFrame.current(seconds, now) !== false)
        raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [enabled, runId]);
}

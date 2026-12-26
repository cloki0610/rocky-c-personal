"use client";

import { useCallback, useEffect, useState } from "react";
import useBoardScale from "@/app/games/hooks/useBoardScale";
import type { UseTowerStackResult } from "../interfaces/TowerStackTypes";
import {
  STAGE_WIDTH,
  dropBlock,
  initWorld,
  score,
  startGame,
  tick,
} from "../utils/game";
import useTowerStackControls from "./useTowerStackControls";

export default function useTowerStack(): UseTowerStackResult {
  const [world, setWorld] = useState(initWorld);
  const [best, setBest] = useState(0);
  const { boardRef, scale } = useBoardScale(STAGE_WIDTH);
  const playing = world.phase === "playing";
  const height = score(world);

  useEffect(() => {
    if (world.phase === "gameover") setBest((b) => Math.max(b, height));
  }, [world.phase, height]);

  /* slide the slab every animation frame while a run is in progress */
  useEffect(() => {
    if (!playing) return;
    let raf: number;
    let last = performance.now();
    const frame = (now: number) => {
      const seconds = (now - last) / 1000;
      last = now;
      setWorld((w) => tick(w, seconds));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  /* the one game action: start from the ready screen, otherwise drop */
  const act = useCallback(() => {
    setWorld((w) => (w.phase === "ready" ? startGame(w) : dropBlock(w)));
  }, []);

  const restart = useCallback(() => setWorld(initWorld()), []);

  useTowerStackControls(world.phase, act, restart);

  return { world, best, scale, boardRef, act, restart };
}

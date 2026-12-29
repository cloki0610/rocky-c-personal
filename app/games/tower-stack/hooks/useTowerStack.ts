"use client";

import { useCallback, useState } from "react";
import useBestScore from "@/app/games/hooks/useBestScore";
import useBoardScale from "@/app/games/hooks/useBoardScale";
import useGameLoop from "@/app/games/hooks/useGameLoop";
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
  const { boardRef, scale } = useBoardScale(STAGE_WIDTH);
  const best = useBestScore(score(world), world.phase === "gameover");

  /* slide the slab every animation frame while a run is in progress */
  useGameLoop((seconds) => setWorld((w) => tick(w, seconds)), {
    enabled: world.phase === "playing",
  });

  /* the one game action: start from the ready screen, otherwise drop */
  const act = useCallback(() => {
    setWorld((w) => (w.phase === "ready" ? startGame(w) : dropBlock(w)));
  }, []);

  const restart = useCallback(() => setWorld(initWorld()), []);

  useTowerStackControls(world.phase, act, restart);

  return { world, best, scale, boardRef, act, restart };
}

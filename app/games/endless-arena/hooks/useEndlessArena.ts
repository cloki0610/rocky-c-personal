"use client";

import { useState, useRef, useCallback } from "react";
import useBestScore from "@/app/games/hooks/useBestScore";
import useBoardScale from "@/app/games/hooks/useBoardScale";
import useGameLoop from "@/app/games/hooks/useGameLoop";
import useRefresh from "@/app/games/hooks/useRefresh";
import type {
  ArenaScreen,
  ClassId,
  World,
  UseEndlessArenaResult,
} from "../interfaces/EndlessArenaTypes";
import { VIEW_W } from "../utils/constants";
import { initWorld, step } from "../utils/game";
import useArenaControls from "./useArenaControls";

export default function useEndlessArena(): UseEndlessArenaResult {
  const [screen, setScreen] = useState<ArenaScreen>("select");
  const world = useRef<World | null>(null);
  const refresh = useRefresh();
  const [runId, setRunId] = useState(0);
  const active = screen === "game";
  const { keys, resetKeys } = useArenaControls(active);
  const { boardRef, scale } = useBoardScale(VIEW_W, active);

  const startGame = useCallback(
    (clsId: ClassId) => {
      world.current = initWorld(clsId);
      resetKeys();
      setScreen("game");
      setRunId((r) => r + 1);
    },
    [resetKeys],
  );

  useGameLoop(
    (seconds, now) => {
      const w = world.current;
      if (!w) return false;
      step(w, keys.current, seconds, now);
      refresh();
      return w.phase !== "lost" || w.corpses.length > 0;
    },
    { enabled: active, runId },
  );
  const best = useBestScore(
    world.current?.stage ?? 0,
    world.current?.phase === "lost",
  );

  const changeFighter = useCallback(() => setScreen("select"), []);

  return {
    screen,
    world: world.current,
    boardRef,
    scale,
    best,
    startGame,
    changeFighter,
  };
}

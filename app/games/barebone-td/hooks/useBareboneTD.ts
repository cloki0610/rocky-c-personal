"use client";

import { useCallback, useRef, useState } from "react";
import useBestScore from "@/app/games/hooks/useBestScore";
import useBoardScale from "@/app/games/hooks/useBoardScale";
import useGameLoop from "@/app/games/hooks/useGameLoop";
import useRefresh from "@/app/games/hooks/useRefresh";
import type { UseBareboneTDResult, World } from "../interfaces/BareboneTDTypes";
import { GRID_W } from "../utils/constants";
import { initWorld, step } from "../utils/game";
import useTDControls from "./useTDControls";

/**
 * Owns the world and the simulation loop; composes the board scaling and the
 * player's controls around one shared world ref.
 */
export default function useBareboneTD(): UseBareboneTDResult {
  const [initialWorld] = useState(initWorld);
  const world = useRef<World>(initialWorld);
  const simNow = useRef(0);
  const [runId, setRunId] = useState(0);
  const refresh = useRefresh();
  const { boardRef, scale } = useBoardScale(GRID_W);
  const { resetControls, ...controls } = useTDControls({ world, refresh });

  /* a simulated clock, so speed-up affects everything uniformly */
  useGameLoop(
    (seconds) => {
      const w = world.current;
      const dt = seconds * controls.speed;
      simNow.current += dt * 1000;
      step(w, dt, simNow.current);
      refresh();
      return (
        w.phase !== "gameover" ||
        w.impacts.length > 0 ||
        w.projectiles.length > 0
      );
    },
    { runId },
  );
  const best = useBestScore(
    world.current.wave,
    world.current.phase === "gameover",
  );

  const restart = useCallback(() => {
    world.current = initWorld();
    simNow.current = 0;
    resetControls();
    setRunId((r) => r + 1);
  }, [resetControls]);

  return {
    world: world.current,
    boardRef,
    scale,
    best,
    now: simNow.current,
    restart,
    ...controls,
  };
}

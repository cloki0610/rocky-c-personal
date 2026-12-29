"use client";

import { useEffect, useRef } from "react";
import useGameLoop from "@/app/games/hooks/useGameLoop";
import useRefresh from "@/app/games/hooks/useRefresh";
import type { UseDualGameLoopOptions } from "../interfaces/DrDualTypes";
import { aiStep, createBrain } from "../utils/ai";
import { AI_PROFILES } from "../utils/constants";
import { step } from "../utils/simulation";

/**
 * Drives the simulation on the shared game loop while `active`: runs the CPU
 * brain, steps the world, reports the match result once, and re-renders every
 * frame. A new `runId` restarts the loop with a fresh CPU brain.
 */
export default function useDualGameLoop({
  world,
  active,
  runId,
  onMatchOver,
}: UseDualGameLoopOptions): void {
  const brain = useRef(createBrain());
  const refresh = useRefresh();

  useEffect(() => {
    brain.current = createBrain();
  }, [active, runId]);

  useGameLoop(
    (seconds) => {
      const w = world.current;
      if (!w) return false;
      aiStep(w, "cpu", brain.current, AI_PROFILES[w.difficulty], seconds);
      step(w, seconds);
      if (w.phase === "matchOver" && !w.recorded) {
        w.recorded = true;
        onMatchOver(w.matchWinner);
      }
      refresh();
      /* keep running until the last damage numbers fade out */
      return w.phase !== "matchOver" || w.floaters.length > 0;
    },
    { enabled: active, runId },
  );
}

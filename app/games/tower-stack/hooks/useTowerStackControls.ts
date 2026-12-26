"use client";

import { useCallback } from "react";
import useKeyDown from "@/app/games/hooks/useKeyDown";
import { normalizeKey } from "@/app/games/utils/keyboard";
import type { Phase } from "../interfaces/TowerStackTypes";
import { RESTART_KEY, isDropKey } from "../utils/keyboard";

const INTERACTIVE = "button, a, input, select, textarea";

/**
 * Space/Enter/ArrowDown start the game and drop the slab. Held-key repeats
 * and modifier shortcuts are ignored, and so are keys aimed at a focused
 * control, which already fires its own click (e.g. the stage button).
 * After a topple only Enter responds, starting a new run.
 */
export default function useTowerStackControls(
  phase: Phase,
  act: () => void,
  restart: () => void,
): void {
  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey)
        return;
      const key = normalizeKey(event);
      const over = phase === "gameover";
      if (over ? key !== RESTART_KEY : !isDropKey(key)) return;
      const target = event.target;
      if (target instanceof Element && target.closest(INTERACTIVE)) return;
      event.preventDefault();
      if (over) restart();
      else act();
    },
    [phase, act, restart],
  );
  useKeyDown(onKeyDown);
}

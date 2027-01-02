"use client";

import { useCallback } from "react";
import useKeyDown from "@/app/hooks/useKeyDown";
import { normalizeKey } from "@/app/games/utils/keyboard";
import type { Pad, Phase } from "../interfaces/EchoPadsTypes";
import { RESTART_KEY, isStartKey, padForKey } from "../utils/keyboard";

const INTERACTIVE = "button, a, input, select, textarea";

/**
 * Arrow keys and WASD press the pad on that side during a run (the engine
 * ignores presses during playback). Space/Enter start from the ready screen
 * and Enter restarts after the last life. Held-key repeats and modifier
 * shortcuts are ignored, and so are Space/Enter aimed at a focused control,
 * which already fires its own click.
 */
export default function useEchoPadsControls(
  phase: Phase,
  start: () => void,
  press: (pad: Pad) => void,
  restart: () => void,
): void {
  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey)
        return;
      const key = normalizeKey(event);
      const onControl =
        event.target instanceof Element &&
        event.target.closest(INTERACTIVE) !== null;

      if (phase === "showing" || phase === "input") {
        const pad = padForKey(key);
        if (pad === null) return;
        event.preventDefault();
        press(pad);
        return;
      }
      if (onControl) return;
      if (phase === "ready" && isStartKey(key)) {
        event.preventDefault();
        start();
      } else if (phase === "gameover" && key === RESTART_KEY) {
        event.preventDefault();
        restart();
      }
    },
    [phase, start, press, restart],
  );
  useKeyDown(onKeyDown);
}

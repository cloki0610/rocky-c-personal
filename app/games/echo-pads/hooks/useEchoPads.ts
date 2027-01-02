"use client";

import { useCallback, useState } from "react";
import useBestScore from "@/app/hooks/useBestScore";
import useBoardScale from "@/app/hooks/useBoardScale";
import useTimeout from "@/app/hooks/useTimeout";
import type { Pad, UseEchoPadsResult } from "../interfaces/EchoPadsTypes";
import { STAGE_SIZE } from "../utils/constants";
import {
  advanceShow,
  beatDelay,
  initWorld,
  litPad,
  pressPad,
  score,
  startGame,
} from "../utils/game";
import useEchoPadsControls from "./useEchoPadsControls";

export default function useEchoPads(): UseEchoPadsResult {
  const [world, setWorld] = useState(initWorld);
  const { boardRef, scale } = useBoardScale(STAGE_SIZE);
  const best = useBestScore(score(world), world.phase === "gameover");

  /* playback: each beat schedules the next; a new beat restarts the wait */
  const beat = world.beat;
  const nextBeat = useCallback(
    () => setWorld((w) => advanceShow(w, beat)),
    [beat],
  );
  useTimeout(nextBeat, beatDelay(world), world.phase === "showing");

  const start = useCallback(() => setWorld((w) => startGame(w)), []);
  const press = useCallback(
    (pad: Pad) => setWorld((w) => pressPad(w, pad)),
    [],
  );
  const restart = useCallback(() => setWorld(initWorld()), []);

  useEchoPadsControls(world.phase, start, press, restart);

  return {
    world,
    best,
    scale,
    boardRef,
    litPad: litPad(world),
    start,
    press,
    restart,
  };
}

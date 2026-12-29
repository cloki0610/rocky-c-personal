"use client";

import { useCallback, useState } from "react";
import useBestScore from "@/app/games/hooks/useBestScore";
import useTimeout from "@/app/games/hooks/useTimeout";
import type {
  Side,
  UseSteppingStoneResult,
} from "../interfaces/SteppingStoneTypes";
import { HEAL_TOAST_MS } from "../utils/constants";
import {
  acknowledgeFall as acknowledgeFallAction,
  acknowledgeHeal,
  chooseStone,
  initWorld,
  landJump,
} from "../utils/game";
import useSteppingStoneControls from "./useSteppingStoneControls";

export default function useSteppingStone(): UseSteppingStoneResult {
  const [world, setWorld] = useState(initWorld);
  const best = useBestScore(world.furthest, world.phase === "gameover");

  /* the checkpoint toast is transient; clear it once it has had time to show */
  const clearToast = useCallback(() => {
    setWorld((w) => acknowledgeHeal(w));
  }, []);
  useTimeout(clearToast, HEAL_TOAST_MS, world.justHealed);

  const choose = useCallback((side: Side) => {
    setWorld((w) => chooseStone(w, side));
  }, []);

  const land = useCallback(() => {
    setWorld((w) => landJump(w));
  }, []);

  const acknowledgeFall = useCallback(() => {
    setWorld((w) => acknowledgeFallAction(w));
  }, []);

  const restart = useCallback(() => setWorld(initWorld()), []);

  useSteppingStoneControls(choose);

  return { world, best, choose, land, acknowledgeFall, restart };
}

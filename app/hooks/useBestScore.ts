"use client";

import { useEffect, useState } from "react";

/**
 * Best score of the session: records `score` once `finished` turns on. It
 * lives in React memory only and resets on reload.
 */
export default function useBestScore(score: number, finished: boolean): number {
  const [best, setBest] = useState(0);

  useEffect(() => {
    if (finished) setBest((b) => Math.max(b, score));
  }, [score, finished]);

  return best;
}

"use client";

import { useCallback, useState } from "react";

/**
 * Returns a stable function that re-renders the component, for games whose
 * world lives in a mutable ref.
 */
export default function useRefresh(): () => void {
  const [, setTick] = useState(0);
  return useCallback(() => setTick((t) => t + 1), []);
}

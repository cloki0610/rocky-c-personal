"use client";

import { useEffect } from "react";

/**
 * Calls `onTimeout` once, `delayMs` after `enabled` turns on. Pass a stable
 * (memoized) handler: a new one cancels the pending call and restarts the wait.
 */
export default function useTimeout(
  onTimeout: () => void,
  delayMs: number,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;
    const timer = window.setTimeout(onTimeout, delayMs);
    return () => window.clearTimeout(timer);
  }, [onTimeout, delayMs, enabled]);
}

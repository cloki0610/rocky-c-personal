"use client";

import { useCallback, useSyncExternalStore } from "react";

const onServer = () => false;

/**
 * Whether a CSS media query matches, re-rendering when that changes. It is
 * false on the server and while hydrating.
 */
export default function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    onServer,
  );
}

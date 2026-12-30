"use client";

import useMediaQuery from "./useMediaQuery";

/**
 * Whether the visitor asks for reduced motion. Use this instead of Framer
 * Motion's hook of the same name, which does not follow later changes.
 */
export default function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

import type { Pad } from "../interfaces/EchoPadsTypes";

/* arrow keys and WASD press the pad on that side (keys are normalized) */
const PAD_KEYS: Readonly<Record<string, Pad>> = {
  ArrowUp: 0,
  w: 0,
  ArrowRight: 1,
  d: 1,
  ArrowDown: 2,
  s: 2,
  ArrowLeft: 3,
  a: 3,
};

export const padForKey = (key: string): Pad | null => PAD_KEYS[key] ?? null;

/* Space or Enter starts from the ready screen */
export const START_KEYS: readonly string[] = [" ", "Enter"];

export const isStartKey = (key: string): boolean => START_KEYS.includes(key);

/* after the last life, Enter starts a new run */
export const RESTART_KEY = "Enter";

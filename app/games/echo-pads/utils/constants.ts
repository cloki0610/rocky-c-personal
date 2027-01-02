import type { Pad, PadStyle } from "../interfaces/EchoPadsTypes";

/* stage size in world pixels; pads are placed in a plus around the centre */
export const STAGE_SIZE = 300;
/* how long a pressed pad glows, in seconds */
export const PRESS_FLASH_S = 0.28;

export const PADS: readonly Pad[] = [0, 1, 2, 3];

/* each pad has its own colour, arrow and keys, so colour is never the only cue */
export const PAD_STYLES: Record<Pad, PadStyle> = {
  0: {
    name: "Up",
    symbol: "▲",
    keys: "↑ / W",
    shortcuts: "ArrowUp W",
    idle: "bg-emerald-800",
    lit: "bg-emerald-300",
    position: "top-[12px] left-[105px]",
  },
  1: {
    name: "Right",
    symbol: "▶",
    keys: "→ / D",
    shortcuts: "ArrowRight D",
    idle: "bg-sky-800",
    lit: "bg-sky-300",
    position: "top-[105px] left-[198px]",
  },
  2: {
    name: "Down",
    symbol: "▼",
    keys: "↓ / S",
    shortcuts: "ArrowDown S",
    idle: "bg-amber-700",
    lit: "bg-amber-300",
    position: "top-[198px] left-[105px]",
  },
  3: {
    name: "Left",
    symbol: "◀",
    keys: "← / A",
    shortcuts: "ArrowLeft A",
    idle: "bg-rose-800",
    lit: "bg-rose-300",
    position: "top-[105px] left-[12px]",
  },
};

import type { RefObject } from "react";

export type Phase = "ready" | "showing" | "input" | "gameover";

/* pads in clockwise order: 0 up, 1 right, 2 down, 3 left */
export type Pad = 0 | 1 | 2 | 3;

export type PressKind = "hit" | "cleared" | "miss";

/* a random number in [0, 1), injectable so tests can fix the sequence */
export type Random = () => number;

export interface PressResult {
  id: number;
  pad: Pad;
  kind: PressKind;
  /* the pad that was expected; differs from `pad` only on a miss */
  expected: Pad;
  /* a cleared round restored a life */
  healed: boolean;
}

export interface World {
  phase: Phase;
  /* the pads to repeat, oldest first; one more is added per cleared round */
  sequence: Pad[];
  /* playback position in half-beats: even = pause before a pad, odd = lit */
  beat: number;
  /* how many pads of the sequence the player has repeated this attempt */
  step: number;
  lives: number;
  /* rounds repeated in full; this is the score */
  cleared: number;
  misses: number;
  lastPress: PressResult | null;
}

export interface PadStyle {
  name: string;
  /* arrow shown on the pad, so colour is never the only cue */
  symbol: string;
  keys: string;
  /* aria-keyshortcuts value */
  shortcuts: string;
  /* resting and lit background classes */
  idle: string;
  lit: string;
  /* absolute position on the 300px stage */
  position: string;
}

export interface UseEchoPadsResult {
  world: World;
  best: number;
  scale: number;
  boardRef: RefObject<HTMLDivElement | null>;
  litPad: Pad | null;
  start: () => void;
  press: (pad: Pad) => void;
  restart: () => void;
}

export interface EPBoardProps {
  world: World;
  scale: number;
  boardRef: RefObject<HTMLDivElement | null>;
  litPad: Pad | null;
  start: () => void;
  press: (pad: Pad) => void;
}

export interface EPPadProps {
  pad: Pad;
  lit: boolean;
  /* the last press on this pad, replayed as a flash */
  pressId: number | null;
  missed: boolean;
  listening: boolean;
  press: (pad: Pad) => void;
}

export interface EPHeaderProps {
  world: World;
  best: number;
}

export interface EPOverlaysProps {
  world: World;
  best: number;
  restart: () => void;
}

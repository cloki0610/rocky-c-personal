import type { RefObject } from "react";

export type Phase = "ready" | "playing" | "gameover";
export type Direction = 1 | -1;
export type DropKind = "perfect" | "trim" | "miss";

/* a placed slab: left edge and width in stage pixels; its row is its index */
export interface Block {
  x: number;
  width: number;
}

/* the moving slab above the tower; always as wide as the top block */
export interface Slider extends Block {
  dir: Direction;
}

/* an overhang cut off by a drop (or the whole slab on a miss), shown falling */
export interface Debris extends Block {
  id: number;
  row: number;
}

export interface DropResult {
  id: number;
  kind: DropKind;
  /* row the slab was dropped on */
  row: number;
  /* pixels trimmed from the slab; 0 for a perfect drop */
  trimmed: number;
  /* a perfect streak widened the new block */
  grew: boolean;
}

export interface World {
  phase: Phase;
  /* blocks[0] is the base; the score is the number of blocks above it */
  blocks: Block[];
  slider: Slider;
  /* consecutive perfect drops */
  combo: number;
  perfects: number;
  drops: number;
  lastDrop: DropResult | null;
  /* most recent cut pieces, newest last */
  debris: Debris[];
}

export interface UseTowerStackResult {
  world: World;
  best: number;
  scale: number;
  boardRef: RefObject<HTMLDivElement | null>;
  act: () => void;
  restart: () => void;
}

export interface TSStageProps {
  world: World;
  scale: number;
  boardRef: RefObject<HTMLDivElement | null>;
  act: () => void;
}

export interface TSBlockProps {
  block: Block;
  row: number;
  moving?: boolean;
}

export interface TSDebrisProps {
  piece: Debris;
}

export interface TSHeaderProps {
  world: World;
  best: number;
}

export interface TSOverlaysProps {
  world: World;
  best: number;
  restart: () => void;
}

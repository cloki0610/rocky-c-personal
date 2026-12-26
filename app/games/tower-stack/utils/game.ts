import type {
  Block,
  Debris,
  Direction,
  DropResult,
  Slider,
  World,
} from "../interfaces/TowerStackTypes";

/* stage width in world pixels; slabs slide between its edges */
export const STAGE_WIDTH = 320;
/* width of the base block and the widest any block can grow back to */
export const BASE_WIDTH = 160;
/* a drop within this many pixels of the block below snaps into place */
export const PERFECT_TOLERANCE = 4;
/* every this many consecutive perfect drops widens the new block */
export const PERFECT_STREAK = 3;
export const GROW_AMOUNT = 12;
/* slab speed in pixels per second: base, gain per stacked block, cap */
export const BASE_SPEED = 140;
export const SPEED_PER_BLOCK = 6;
export const MAX_SPEED = 380;
/* longest simulated frame, so a tab switch does not skip the slab across */
export const MAX_TICK_SECONDS = 0.05;
/* falling pieces kept for the UI */
export const MAX_DEBRIS = 4;

export const score = (w: World): number => w.blocks.length - 1;

export const speedFor = (height: number): number =>
  Math.min(MAX_SPEED, BASE_SPEED + height * SPEED_PER_BLOCK);

/* new slabs enter from alternate sides: the left on even rows, else the right */
export const spawnSlider = (width: number, row: number): Slider => {
  const fromLeft = row % 2 === 0;
  return {
    x: fromLeft ? 0 : STAGE_WIDTH - width,
    width,
    dir: (fromLeft ? 1 : -1) as Direction,
  };
};

export const initWorld = (): World => {
  const base: Block = { x: (STAGE_WIDTH - BASE_WIDTH) / 2, width: BASE_WIDTH };
  return {
    phase: "ready",
    blocks: [base],
    slider: spawnSlider(BASE_WIDTH, 1),
    combo: 0,
    perfects: 0,
    drops: 0,
    lastDrop: null,
    debris: [],
  };
};

export const startGame = (w: World): World =>
  w.phase === "ready" ? { ...w, phase: "playing" } : w;

/* slides the slab, bouncing off the stage edges */
export const tick = (w: World, seconds: number): World => {
  if (w.phase !== "playing" || seconds <= 0) return w;
  const dt = Math.min(MAX_TICK_SECONDS, seconds);
  const { slider } = w;
  const maxX = STAGE_WIDTH - slider.width;
  let x = slider.x + slider.dir * speedFor(score(w)) * dt;
  let dir = slider.dir;
  if (x > maxX) {
    x = Math.max(0, maxX - (x - maxX));
    dir = -1;
  } else if (x < 0) {
    x = Math.min(maxX, -x);
    dir = 1;
  }
  return { ...w, slider: { ...slider, x, dir } };
};

const addDebris = (w: World, piece: Omit<Debris, "id">): Debris[] =>
  [...w.debris, { ...piece, id: w.drops + 1 }].slice(-MAX_DEBRIS);

/* widens a block around its centre, keeping it on the stage */
const grow = (block: Block): Block => {
  const width = Math.min(BASE_WIDTH, block.width + GROW_AMOUNT);
  const centre = block.x + block.width / 2;
  const x = Math.min(STAGE_WIDTH - width, Math.max(0, centre - width / 2));
  return { x, width };
};

/* drops the slab onto the tower: snap, trim the overhang, or miss and lose */
export const dropBlock = (w: World): World => {
  if (w.phase !== "playing") return w;
  const top = w.blocks[w.blocks.length - 1];
  const { slider } = w;
  const row = w.blocks.length;
  const id = w.drops + 1;
  const left = Math.max(slider.x, top.x);
  const right = Math.min(slider.x + slider.width, top.x + top.width);
  const overlap = right - left;

  if (overlap <= 0) {
    const lastDrop: DropResult = {
      id,
      kind: "miss",
      row,
      trimmed: slider.width,
      grew: false,
    };
    return {
      ...w,
      phase: "gameover",
      combo: 0,
      drops: id,
      lastDrop,
      debris: addDebris(w, { x: slider.x, width: slider.width, row }),
    };
  }

  const offset = slider.x - top.x;
  if (Math.abs(offset) <= PERFECT_TOLERANCE) {
    const combo = w.combo + 1;
    const grew = combo % PERFECT_STREAK === 0 && top.width < BASE_WIDTH;
    const placed = grew ? grow(top) : { x: top.x, width: top.width };
    return {
      ...w,
      blocks: [...w.blocks, placed],
      slider: spawnSlider(placed.width, row + 1),
      combo,
      perfects: w.perfects + 1,
      drops: id,
      lastDrop: { id, kind: "perfect", row, trimmed: 0, grew },
      debris: w.debris,
    };
  }

  const placed: Block = { x: left, width: overlap };
  const cut: Block =
    slider.x < top.x
      ? { x: slider.x, width: top.x - slider.x }
      : { x: right, width: slider.x + slider.width - right };
  return {
    ...w,
    blocks: [...w.blocks, placed],
    slider: spawnSlider(placed.width, row + 1),
    combo: 0,
    drops: id,
    lastDrop: { id, kind: "trim", row, trimmed: cut.width, grew: false },
    debris: addDebris(w, { ...cut, row }),
  };
};

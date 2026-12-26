import assert from "node:assert/strict";
import test from "node:test";
import {
  BASE_SPEED,
  BASE_WIDTH,
  GROW_AMOUNT,
  MAX_DEBRIS,
  MAX_SPEED,
  MAX_TICK_SECONDS,
  PERFECT_STREAK,
  PERFECT_TOLERANCE,
  STAGE_WIDTH,
  dropBlock,
  initWorld,
  score,
  spawnSlider,
  speedFor,
  startGame,
  tick,
} from "./game.ts";

const BASE_X = (STAGE_WIDTH - BASE_WIDTH) / 2;

/* a playing world whose top block is `top` and whose slab sits at `sliderX` */
function fixture({
  top = { x: BASE_X, width: BASE_WIDTH },
  sliderX,
  ...rest
} = {}) {
  const blocks = [{ x: BASE_X, width: BASE_WIDTH }, top];
  return {
    phase: "playing",
    blocks,
    slider: { x: sliderX ?? top.x, width: top.width, dir: 1 },
    combo: 0,
    perfects: 0,
    drops: 0,
    lastDrop: null,
    debris: [],
    ...rest,
  };
}

test("initWorld centres the base block and waits for a start", () => {
  const w = initWorld();
  assert.equal(w.phase, "ready");
  assert.deepEqual(w.blocks, [{ x: BASE_X, width: BASE_WIDTH }]);
  assert.equal(score(w), 0);
  assert.equal(w.slider.width, BASE_WIDTH);
  assert.equal(w.lastDrop, null);
});

test("startGame only leaves the ready phase", () => {
  const w = startGame(initWorld());
  assert.equal(w.phase, "playing");
  const over = { ...w, phase: "gameover" };
  assert.equal(startGame(over), over);
  assert.equal(startGame(w), w);
});

test("the slab does not move before the game starts or after it ends", () => {
  const ready = initWorld();
  assert.equal(tick(ready, 0.02), ready);
  const over = { ...startGame(ready), phase: "gameover" };
  assert.equal(tick(over, 0.02), over);
});

test("tick moves the slab at the current speed and caps long frames", () => {
  const w = startGame(initWorld());
  /* row 1 enters from the right, moving left */
  assert.equal(w.slider.dir, -1);
  const moved = tick(w, 0.01);
  assert.ok(Math.abs(w.slider.x - moved.slider.x - BASE_SPEED * 0.01) < 1e-9);
  const capped = tick(w, 5);
  assert.ok(
    Math.abs(w.slider.x - capped.slider.x - BASE_SPEED * MAX_TICK_SECONDS) <
      1e-9,
  );
});

test("tick bounces off both stage edges", () => {
  const right = fixture({ sliderX: STAGE_WIDTH - BASE_WIDTH - 1 });
  const bounced = tick(right, 0.05);
  assert.equal(bounced.slider.dir, -1);
  assert.ok(bounced.slider.x <= STAGE_WIDTH - BASE_WIDTH);

  const left = { ...right, slider: { x: 1, width: BASE_WIDTH, dir: -1 } };
  const back = tick(left, 0.05);
  assert.equal(back.slider.dir, 1);
  assert.ok(back.slider.x >= 0);
});

test("speed rises with height and is capped", () => {
  assert.equal(speedFor(0), BASE_SPEED);
  assert.ok(speedFor(10) > speedFor(5));
  assert.equal(speedFor(10_000), MAX_SPEED);
});

test("slabs enter from alternate sides", () => {
  assert.deepEqual(spawnSlider(100, 2), { x: 0, width: 100, dir: 1 });
  assert.deepEqual(spawnSlider(100, 3), {
    x: STAGE_WIDTH - 100,
    width: 100,
    dir: -1,
  });
});

test("a drop within the tolerance snaps into place and builds the combo", () => {
  const w = fixture({ sliderX: BASE_X + PERFECT_TOLERANCE });
  const next = dropBlock(w);
  assert.equal(next.phase, "playing");
  assert.equal(score(next), score(w) + 1);
  assert.deepEqual(next.blocks.at(-1), { x: BASE_X, width: BASE_WIDTH });
  assert.equal(next.combo, 1);
  assert.equal(next.perfects, 1);
  assert.equal(next.lastDrop.kind, "perfect");
  assert.equal(next.debris.length, 0);
  /* the next slab (row 3) matches the new top block and enters from the right */
  assert.equal(next.slider.width, BASE_WIDTH);
  assert.equal(next.slider.dir, -1);
  assert.equal(next.slider.x, STAGE_WIDTH - BASE_WIDTH);
});

test("an offset drop trims the overhang on the right", () => {
  const w = fixture({ sliderX: BASE_X + 30, combo: 2 });
  const next = dropBlock(w);
  assert.deepEqual(next.blocks.at(-1), {
    x: BASE_X + 30,
    width: BASE_WIDTH - 30,
  });
  assert.equal(next.combo, 0);
  assert.equal(next.lastDrop.kind, "trim");
  assert.equal(next.lastDrop.trimmed, 30);
  assert.deepEqual(next.debris, [
    { id: 1, x: BASE_X + BASE_WIDTH, width: 30, row: 2 },
  ]);
  assert.equal(next.slider.width, BASE_WIDTH - 30);
});

test("an offset drop trims the overhang on the left", () => {
  const next = dropBlock(fixture({ sliderX: BASE_X - 25 }));
  assert.deepEqual(next.blocks.at(-1), { x: BASE_X, width: BASE_WIDTH - 25 });
  assert.deepEqual(next.debris.at(-1), {
    id: 1,
    x: BASE_X - 25,
    width: 25,
    row: 2,
  });
});

test("missing the tower ends the game without adding a block", () => {
  const w = fixture({ sliderX: BASE_X + BASE_WIDTH });
  const next = dropBlock(w);
  assert.equal(next.phase, "gameover");
  assert.equal(next.blocks.length, w.blocks.length);
  assert.equal(next.lastDrop.kind, "miss");
  assert.deepEqual(next.debris.at(-1), {
    id: 1,
    x: BASE_X + BASE_WIDTH,
    width: BASE_WIDTH,
    row: 2,
  });
});

test("drops are ignored outside the playing phase", () => {
  const ready = initWorld();
  assert.equal(dropBlock(ready), ready);
  const over = fixture({ phase: "gameover" });
  assert.equal(dropBlock(over), over);
});

test("a perfect streak widens a trimmed block, up to the base width", () => {
  const top = { x: 100, width: 100 };
  const w = fixture({ top, combo: PERFECT_STREAK - 1 });
  const next = dropBlock(w);
  assert.equal(next.lastDrop.grew, true);
  assert.deepEqual(next.blocks.at(-1), {
    x: 100 - GROW_AMOUNT / 2,
    width: 100 + GROW_AMOUNT,
  });

  const full = fixture({ combo: PERFECT_STREAK - 1 });
  const capped = dropBlock(full);
  assert.equal(capped.lastDrop.grew, false);
  assert.equal(capped.blocks.at(-1).width, BASE_WIDTH);

  const nearlyFull = fixture({
    top: { x: BASE_X, width: BASE_WIDTH - 2 },
    combo: PERFECT_STREAK - 1,
  });
  assert.equal(dropBlock(nearlyFull).blocks.at(-1).width, BASE_WIDTH);
});

test("growing keeps the block on the stage", () => {
  const w = fixture({ top: { x: 0, width: 40 }, combo: PERFECT_STREAK - 1 });
  const placed = dropBlock(w).blocks.at(-1);
  assert.equal(placed.x, 0);
  assert.equal(placed.width, 40 + GROW_AMOUNT);
});

test("only the most recent debris pieces are kept", () => {
  let w = fixture();
  for (let i = 0; i < MAX_DEBRIS + 2; i += 1) {
    const top = w.blocks.at(-1);
    w = dropBlock({ ...w, slider: { ...w.slider, x: top.x + 6 } });
  }
  assert.equal(w.debris.length, MAX_DEBRIS);
  assert.equal(w.debris.at(-1).id, w.drops);
});

test("engine actions do not mutate the previous world", () => {
  const w = fixture({ sliderX: BASE_X + 20 });
  const snapshot = structuredClone(w);
  dropBlock(w);
  tick(w, 0.02);
  assert.deepEqual(w, snapshot);
});

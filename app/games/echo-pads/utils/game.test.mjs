import assert from "node:assert/strict";
import test from "node:test";
import {
  BASE_FLASH_MS,
  HEAL_EVERY,
  LEAD_MS,
  MAX_LIVES,
  MIN_FLASH_MS,
  advanceShow,
  beatDelay,
  flashMs,
  gapMs,
  initWorld,
  litPad,
  pressPad,
  randomPad,
  score,
  startGame,
} from "./game.ts";

/* a random source that always picks `pad` */
const always = (pad) => () => (pad + 0.5) / 4;

/* a world on the player's turn with the given sequence */
function fixture(sequence, rest = {}) {
  return {
    ...initWorld(),
    phase: "input",
    sequence,
    beat: sequence.length * 2,
    ...rest,
  };
}

/* run playback to the end, returning each lit pad in order */
function playback(w) {
  const lit = [];
  while (w.phase === "showing") {
    const pad = litPad(w);
    if (pad !== null) lit.push(pad);
    w = advanceShow(w, w.beat);
  }
  return { world: w, lit };
}

test("initWorld waits on the ready screen with full lives", () => {
  const w = initWorld();
  assert.equal(w.phase, "ready");
  assert.deepEqual(w.sequence, []);
  assert.equal(w.lives, MAX_LIVES);
  assert.equal(score(w), 0);
  assert.equal(litPad(w), null);
});

test("randomPad maps the unit interval onto the four pads", () => {
  assert.equal(
    randomPad(() => 0),
    0,
  );
  assert.equal(
    randomPad(() => 0.3),
    1,
  );
  assert.equal(
    randomPad(() => 0.6),
    2,
  );
  assert.equal(
    randomPad(() => 0.999999),
    3,
  );
  assert.equal(
    randomPad(() => 1),
    3,
  );
});

test("startGame begins playback of a one-pad sequence, only when ready", () => {
  const w = startGame(initWorld(), always(2));
  assert.equal(w.phase, "showing");
  assert.deepEqual(w.sequence, [2]);
  assert.equal(w.beat, 0);
  assert.equal(startGame(w), w);
  const over = { ...w, phase: "gameover" };
  assert.equal(startGame(over), over);
});

test("playback lights each pad in order, then hands over to the player", () => {
  const w = { ...initWorld(), phase: "showing", sequence: [3, 0, 0, 2] };
  const { world, lit } = playback(w);
  assert.deepEqual(lit, [3, 0, 0, 2]);
  assert.equal(world.phase, "input");
  assert.equal(world.step, 0);
  assert.equal(litPad(world), null);
});

test("advanceShow ignores stale beats and other phases", () => {
  const w = { ...initWorld(), phase: "showing", sequence: [1, 2], beat: 1 };
  assert.equal(advanceShow(w, 0), w);
  assert.equal(advanceShow(w, 2), w);
  const input = fixture([1]);
  assert.equal(advanceShow(input, input.beat), input);
});

test("playback speeds up with length and never drops below the minimum", () => {
  assert.equal(flashMs(1), BASE_FLASH_MS);
  assert.ok(flashMs(8) < flashMs(4));
  assert.equal(flashMs(200), MIN_FLASH_MS);
  assert.ok(gapMs(5) < flashMs(5));
  const w = { ...initWorld(), phase: "showing", sequence: [0, 1, 2] };
  assert.equal(beatDelay(w), LEAD_MS);
  assert.equal(beatDelay({ ...w, beat: 1 }), flashMs(3));
  assert.equal(beatDelay({ ...w, beat: 2 }), gapMs(3));
});

test("pressPad only counts on the player's turn", () => {
  const showing = { ...fixture([1]), phase: "showing", beat: 1 };
  assert.equal(pressPad(showing, 1), showing);
  const ready = initWorld();
  assert.equal(pressPad(ready, 0), ready);
  const over = { ...fixture([1]), phase: "gameover" };
  assert.equal(pressPad(over, 1), over);
});

test("a right pad mid-sequence moves on without ending the turn", () => {
  const w = pressPad(fixture([2, 0, 3]), 2);
  assert.equal(w.phase, "input");
  assert.equal(w.step, 1);
  assert.equal(w.lastPress.kind, "hit");
  assert.equal(w.cleared, 0);
});

test("repeating the whole sequence clears the round and adds one pad", () => {
  let w = fixture([2, 0]);
  w = pressPad(w, 2, always(1));
  w = pressPad(w, 0, always(1));
  assert.equal(w.phase, "showing");
  assert.deepEqual(w.sequence, [2, 0, 1]);
  assert.equal(w.beat, 0);
  assert.equal(w.step, 0);
  assert.equal(score(w), 1);
  assert.equal(w.lastPress.kind, "cleared");
});

test("a wrong pad costs a life and replays the same sequence", () => {
  const before = fixture([2, 0, 3], { step: 1 });
  const w = pressPad(before, 3);
  assert.equal(w.phase, "showing");
  assert.deepEqual(w.sequence, before.sequence);
  assert.equal(w.lives, MAX_LIVES - 1);
  assert.equal(w.step, 0);
  assert.equal(w.beat, 0);
  assert.equal(w.misses, 1);
  assert.equal(w.cleared, 0);
  assert.deepEqual(
    { pad: w.lastPress.pad, expected: w.lastPress.expected },
    { pad: 3, expected: 0 },
  );
  assert.deepEqual(before.sequence, [2, 0, 3], "prior world not mutated");
});

test("losing the last life ends the run and keeps the score", () => {
  const w = pressPad(fixture([1, 1], { lives: 1, cleared: 4 }), 0);
  assert.equal(w.phase, "gameover");
  assert.equal(w.lives, 0);
  assert.equal(score(w), 4);
  assert.equal(pressPad(w, 1), w);
});

test("every fifth cleared round restores one life, never above the maximum", () => {
  const damaged = fixture([0], { lives: 1, cleared: HEAL_EVERY - 1 });
  const healed = pressPad(damaged, 0, always(0));
  assert.equal(healed.lives, 2);
  assert.equal(healed.lastPress.healed, true);

  const full = pressPad(
    fixture([0], { cleared: HEAL_EVERY - 1 }),
    0,
    always(0),
  );
  assert.equal(full.lives, MAX_LIVES);
  assert.equal(full.lastPress.healed, false);

  const early = pressPad(fixture([0], { lives: 1, cleared: 1 }), 0, always(0));
  assert.equal(early.lives, 1);
});

test("a full run: watch, repeat, grow, miss out", () => {
  let w = startGame(initWorld(), always(3));
  for (let round = 1; round <= 3; round++) {
    const shown = playback(w);
    assert.equal(shown.lit.length, round);
    w = shown.world;
    for (const pad of shown.lit) w = pressPad(w, pad, always(round % 4));
  }
  assert.equal(score(w), 3);
  assert.deepEqual(w.sequence, [3, 1, 2, 3]);
  for (let life = MAX_LIVES; life > 0; life--) {
    w = playback(w).world;
    w = pressPad(w, 0);
  }
  assert.equal(w.phase, "gameover");
  assert.equal(score(w), 3);
});

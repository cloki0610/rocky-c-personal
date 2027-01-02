import type {
  Pad,
  PressResult,
  Random,
  World,
} from "../interfaces/EchoPadsTypes";

export const PAD_COUNT = 4;
export const MAX_LIVES = 3;
/* every this many cleared rounds restores one life, up to MAX_LIVES */
export const HEAL_EVERY = 5;
/* playback timing in milliseconds: how long a pad stays lit */
export const BASE_FLASH_MS = 560;
export const FLASH_STEP_MS = 24;
export const MIN_FLASH_MS = 240;
/* pause between lit pads, as a share of the flash */
export const GAP_RATIO = 0.5;
/* pause before the first pad of a playback */
export const LEAD_MS = 800;

export const score = (w: World): number => w.cleared;

export const randomPad = (rand: Random): Pad =>
  Math.min(PAD_COUNT - 1, Math.floor(rand() * PAD_COUNT)) as Pad;

/* pads light faster as the sequence grows, down to MIN_FLASH_MS */
export const flashMs = (length: number): number =>
  Math.max(MIN_FLASH_MS, BASE_FLASH_MS - (length - 1) * FLASH_STEP_MS);

export const gapMs = (length: number): number =>
  Math.round(flashMs(length) * GAP_RATIO);

/* the wait before the current playback beat moves on */
export const beatDelay = (w: World): number => {
  if (w.beat === 0) return LEAD_MS;
  return w.beat % 2 === 1
    ? flashMs(w.sequence.length)
    : gapMs(w.sequence.length);
};

/* the pad lit on the current beat, or null between pads and outside playback */
export const litPad = (w: World): Pad | null =>
  w.phase === "showing" && w.beat % 2 === 1
    ? w.sequence[(w.beat - 1) / 2]
    : null;

export const initWorld = (): World => ({
  phase: "ready",
  sequence: [],
  beat: 0,
  step: 0,
  lives: MAX_LIVES,
  cleared: 0,
  misses: 0,
  lastPress: null,
});

/* start a run with a one-pad sequence; only from the ready screen */
export const startGame = (w: World, rand: Random = Math.random): World =>
  w.phase === "ready"
    ? { ...w, phase: "showing", sequence: [randomPad(rand)], beat: 0 }
    : w;

/**
 * Move playback on by one half-beat. `expectedBeat` guards against stale
 * timers: a call for any other beat, or outside playback, changes nothing.
 * After the last pad the player's turn begins.
 */
export const advanceShow = (w: World, expectedBeat: number): World => {
  if (w.phase !== "showing" || w.beat !== expectedBeat) return w;
  const beat = w.beat + 1;
  if (beat >= w.sequence.length * 2) {
    return { ...w, phase: "input", beat, step: 0 };
  }
  return { ...w, beat };
};

const nextId = (w: World): number => (w.lastPress?.id ?? 0) + 1;

/**
 * The player presses a pad. Only counts on the player's turn. The right pad
 * moves on; the last right pad clears the round, adds a pad to the sequence
 * and plays it back. A wrong pad costs a life and replays the same sequence,
 * or ends the run at zero lives.
 */
export const pressPad = (
  w: World,
  pad: Pad,
  rand: Random = Math.random,
): World => {
  if (w.phase !== "input") return w;
  const expected = w.sequence[w.step];
  const id = nextId(w);

  if (pad !== expected) {
    const lives = w.lives - 1;
    const lastPress: PressResult = {
      id,
      pad,
      kind: "miss",
      expected,
      healed: false,
    };
    return {
      ...w,
      phase: lives <= 0 ? "gameover" : "showing",
      beat: 0,
      step: 0,
      lives: Math.max(0, lives),
      misses: w.misses + 1,
      lastPress,
    };
  }

  const step = w.step + 1;
  if (step < w.sequence.length) {
    return {
      ...w,
      step,
      lastPress: { id, pad, kind: "hit", expected, healed: false },
    };
  }

  const cleared = w.cleared + 1;
  const healed = cleared % HEAL_EVERY === 0 && w.lives < MAX_LIVES;
  return {
    ...w,
    phase: "showing",
    sequence: [...w.sequence, randomPad(rand)],
    beat: 0,
    step: 0,
    lives: healed ? w.lives + 1 : w.lives,
    cleared,
    lastPress: { id, pad, kind: "cleared", expected, healed },
  };
};

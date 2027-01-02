"use client";

import OverlayBanner from "@/app/games/components/OverlayBanner";
import ScaledStage from "@/app/games/components/ScaledStage";
import type { EPBoardProps, World } from "../../interfaces/EchoPadsTypes";
import { PADS, PAD_STYLES, STAGE_SIZE } from "../../utils/constants";
import EPPad from "./EPPad";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/* what happened on the last press, said before the next playback */
const pressNote = (w: World): string => {
  const last = w.lastPress;
  if (!last) return "";
  if (last.kind === "miss")
    return `Wrong pad, it was ${PAD_STYLES[last.expected].name}. ${w.lives === 1 ? "1 life" : `${w.lives} lives`} left. `;
  if (last.kind === "cleared")
    return `Round cleared.${last.healed ? " One life restored." : ""} `;
  return "";
};

const statusText = (w: World): string => {
  const n = w.sequence.length;
  switch (w.phase) {
    case "ready":
      return "Press Space or the Start button to begin.";
    case "showing": {
      if (w.beat === 0)
        return `${pressNote(w)}Watch the sequence of ${plural(n, "pad")}.`;
      const shown = Math.floor((w.beat - 1) / 2);
      return `Pad ${shown + 1} of ${n}: ${PAD_STYLES[w.sequence[shown]].name}.`;
    }
    case "input":
      return w.step === 0
        ? `Your turn. Repeat ${plural(n, "pad")}.`
        : `${w.step} of ${n}.`;
    case "gameover":
      return `Wrong pad, it was ${
        w.lastPress ? PAD_STYLES[w.lastPress.expected].name : "another"
      }. Game over after ${plural(w.cleared, "round")}.`;
  }
};

/* the centre label: what the player should do now */
const centreLabel = (w: World): { title: string; detail: string } => {
  if (w.phase === "showing")
    return { title: "WATCH", detail: `${w.sequence.length} pads` };
  if (w.phase === "input")
    return { title: "REPEAT", detail: `${w.step} / ${w.sequence.length}` };
  return { title: "", detail: "" };
};

export default function EPBoard({
  world,
  scale,
  boardRef,
  litPad,
  start,
  press,
}: EPBoardProps) {
  const listening = world.phase === "input";
  const last = world.lastPress;
  const centre = centreLabel(world);

  const overlay =
    world.phase === "ready" ? (
      <OverlayBanner className="z-20 gap-3 bg-slate-950/60 text-center">
        <p className="text-2xl font-black tracking-wide text-white">READY?</p>
        <p className="max-w-[16rem] font-mono text-xs text-slate-200">
          Watch the pads light up, then repeat the sequence.
        </p>
        <button
          type="button"
          onClick={start}
          className="pointer-events-auto rounded-lg bg-emerald-600 px-6 py-2 font-bold tracking-wide text-white transition hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 active:scale-95"
        >
          START
        </button>
      </OverlayBanner>
    ) : null;

  return (
    <div className="w-full">
      <p role="status" aria-live="polite" className="sr-only">
        {statusText(world)}
      </p>
      <ScaledStage
        boardRef={boardRef}
        scale={scale}
        width={STAGE_SIZE}
        height={STAGE_SIZE}
        overlay={overlay}
        className="bg-gradient-to-b from-slate-900 to-violet-950 ring-violet-400/30"
      >
        <div
          aria-hidden
          className="absolute top-[105px] left-[105px] flex h-[90px] w-[90px] flex-col items-center justify-center rounded-full bg-slate-950/70 ring-1 ring-white/10"
        >
          <span
            className={`text-sm font-black tracking-widest ${
              world.phase === "input" ? "text-emerald-300" : "text-violet-200"
            }`}
          >
            {centre.title}
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {centre.detail}
          </span>
        </div>
        {PADS.map((pad) => (
          <EPPad
            key={pad}
            pad={pad}
            lit={litPad === pad}
            pressId={last && last.pad === pad ? last.id : null}
            missed={last?.kind === "miss" && last.pad === pad}
            listening={listening}
            press={press}
          />
        ))}
      </ScaledStage>
    </div>
  );
}

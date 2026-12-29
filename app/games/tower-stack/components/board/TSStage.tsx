"use client";

import { AnimatePresence, motion } from "framer-motion";
import useReducedMotion from "@/app/hooks/useReducedMotion";
import OverlayBanner from "@/app/games/components/OverlayBanner";
import ScaledStage from "@/app/games/components/ScaledStage";
import type { TSStageProps, World } from "../../interfaces/TowerStackTypes";
import {
  BLOCK_HEIGHT,
  CAMERA_DURATION_S,
  CAMERA_ROW,
  STAGE_HEIGHT,
} from "../../utils/constants";
import { STAGE_WIDTH, score } from "../../utils/game";
import TSBlock from "./TSBlock";
import TSDebris from "./TSDebris";

const statusText = (w: World): string => {
  const height = score(w);
  if (w.phase === "ready")
    return "Press Space or tap the stage to start stacking.";
  if (w.phase === "gameover")
    return `The slab missed the tower. Game over at height ${height}.`;
  const drop = w.lastDrop;
  if (!drop) return "The slab is moving. Drop it onto the tower.";
  if (drop.kind === "perfect")
    return `Perfect drop. Height ${height}, ${w.combo} in a row.${
      drop.grew ? " The tower grew wider." : ""
    }`;
  return `Trimmed ${Math.round(drop.trimmed)} pixels. Height ${height}.`;
};

export default function TSStage({ world, scale, boardRef, act }: TSStageProps) {
  const reduceMotion = useReducedMotion();
  const sliderRow = world.blocks.length;
  /* first row on screen: the camera rises once the slab passes CAMERA_ROW */
  const viewBase = Math.max(0, sliderRow - CAMERA_ROW);
  const firstVisible = Math.max(0, viewBase - 1);
  const perfect = world.lastDrop?.kind === "perfect" ? world.lastDrop : null;
  const finished = world.phase === "gameover";

  const overlay = (
    <>
      <button
        type="button"
        onClick={act}
        disabled={finished}
        aria-label={world.phase === "ready" ? "Start stacking" : "Drop slab"}
        className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-300 disabled:cursor-default"
      />
      {world.phase === "ready" && (
        <OverlayBanner className="z-20 gap-2 bg-slate-950/40 text-center">
          <p className="text-2xl font-black tracking-wide text-white">READY?</p>
          <p className="font-mono text-xs text-slate-200">
            Press Space or tap to start
          </p>
        </OverlayBanner>
      )}
      <AnimatePresence>
        {perfect && world.phase === "playing" && (
          <motion.p
            key={perfect.id}
            aria-hidden
            className="pointer-events-none absolute top-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400/20 px-3 py-1 font-mono text-xs font-bold tracking-wide text-amber-200 ring-1 ring-amber-300/50"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            ★ PERFECT ×{world.combo}
            {perfect.grew ? " — WIDER" : ""}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );

  return (
    <div className="w-full">
      <p role="status" aria-live="polite" className="sr-only">
        {statusText(world)}
      </p>
      <ScaledStage
        boardRef={boardRef}
        scale={scale}
        width={STAGE_WIDTH}
        height={STAGE_HEIGHT}
        overlay={overlay}
        className="bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 ring-indigo-400/30"
      >
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ y: viewBase * BLOCK_HEIGHT }}
          transition={{ duration: reduceMotion ? 0 : CAMERA_DURATION_S }}
        >
          {world.blocks.slice(firstVisible).map((block, i) => {
            const row = firstVisible + i;
            return <TSBlock key={row} block={block} row={row} />;
          })}
          {!finished && <TSBlock block={world.slider} row={sliderRow} moving />}
          {world.debris.map((piece) => (
            <TSDebris key={piece.id} piece={piece} />
          ))}
        </motion.div>
      </ScaledStage>
    </div>
  );
}

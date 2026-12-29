"use client";

import { motion } from "framer-motion";
import useReducedMotion from "@/app/hooks/useReducedMotion";
import type { TSDebrisProps } from "../../interfaces/TowerStackTypes";
import { STAGE_WIDTH } from "../../utils/game";
import {
  BLOCK_HEIGHT,
  DEBRIS_DURATION_S,
  DEBRIS_FALL,
  blockColor,
} from "../../utils/constants";

/* a trimmed overhang tumbling off the tower; reduced motion just fades it */
export default function TSDebris({ piece }: TSDebrisProps) {
  const reduceMotion = useReducedMotion();
  const centre = piece.x + piece.width / 2;
  const spin = centre < STAGE_WIDTH / 2 ? -40 : 40;

  return (
    <motion.div
      aria-hidden
      className="absolute rounded-sm ring-1 ring-inset ring-black/25"
      style={{
        left: piece.x,
        width: piece.width,
        bottom: piece.row * BLOCK_HEIGHT,
        height: BLOCK_HEIGHT,
        backgroundColor: blockColor(piece.row),
      }}
      initial={{ y: 0, rotate: 0, opacity: 1 }}
      animate={
        reduceMotion
          ? { opacity: 0 }
          : { y: DEBRIS_FALL, rotate: spin, opacity: 0 }
      }
      transition={{ duration: DEBRIS_DURATION_S, ease: "easeIn" }}
    />
  );
}

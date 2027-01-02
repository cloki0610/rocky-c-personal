"use client";

import { AnimatePresence, motion } from "framer-motion";
import useReducedMotion from "@/app/hooks/useReducedMotion";
import type { EPPadProps } from "../../interfaces/EchoPadsTypes";
import { PAD_STYLES, PRESS_FLASH_S } from "../../utils/constants";

/* one coloured pad: lights during playback and glows when pressed */
export default function EPPad({
  pad,
  lit,
  pressId,
  missed,
  listening,
  press,
}: EPPadProps) {
  const reduceMotion = useReducedMotion();
  const style = PAD_STYLES[pad];

  return (
    <motion.button
      type="button"
      onClick={() => press(pad)}
      aria-label={`${style.name} pad`}
      aria-keyshortcuts={style.shortcuts}
      className={`absolute ${style.position} flex h-[90px] w-[90px] items-center justify-center overflow-hidden rounded-2xl text-3xl font-black shadow-lg ring-2 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${
        lit
          ? `${style.lit} ring-white text-slate-900`
          : `${style.idle} text-white/90 ring-white/10`
      } ${listening ? "cursor-pointer" : "cursor-default"}`}
      animate={{ scale: lit && !reduceMotion ? 1.08 : 1 }}
      transition={{ duration: 0.1 }}
      whileTap={listening && !reduceMotion ? { scale: 0.94 } : undefined}
    >
      <span aria-hidden className="relative z-10">
        {style.symbol}
      </span>
      <AnimatePresence>
        {pressId !== null && (
          <motion.span
            key={pressId}
            aria-hidden
            className={`absolute inset-0 ${missed ? "bg-red-500" : style.lit}`}
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : PRESS_FLASH_S }}
          />
        )}
      </AnimatePresence>
      {missed && (
        <span
          aria-hidden
          className="absolute top-1 right-2 z-10 text-base font-black text-red-200"
        >
          ✕
        </span>
      )}
    </motion.button>
  );
}

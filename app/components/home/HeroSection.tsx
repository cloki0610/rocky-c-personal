"use client";
import { ViewTransition } from "react";
import { motion } from "framer-motion";

import ButtonLink from "@/app/components/ui/ButtonLink";
import { ArrowRightIcon } from "@/app/components/icons";
import { games } from "@/app/games/utils/constants";
import { homeAnimations } from "@/app/utils/home";
import BearMascot from "./BearMascot";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-12 px-6 pt-16 pb-20 sm:pt-24 sm:pb-22"
    >
      <motion.div
        variants={homeAnimations.heroCopy}
        initial={false}
        animate="show"
        className="flex min-w-0 flex-[999_1_520px] flex-col gap-6"
      >
        <p className="m-0 inline-flex items-center gap-2 self-start rounded-full border border-[#e0d4cc] bg-white px-3 py-1.5 text-[13px] font-semibold text-bark-dark">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#5e9e6e]"
          />
          {games.length} games you can play right now
        </p>
        <h1
          id="hero-heading"
          className="m-0 font-display text-[clamp(44px,6vw,80px)] leading-[1.02] font-extrabold tracking-tight select-none"
        >
          Hi, I&apos;m{" "}
          <ViewTransition name="site-title">
            <span className="inline-block text-bark">Rocky</span>
          </ViewTransition>{" "}
          — And here is my mini game hub.
        </h1>
        <p className="m-0 max-w-[560px] text-lg leading-[1.55] text-muted sm:text-[19px]">
          Software engineer at WorkL. This site is my playground: browser games,
          half-finished experiments and ideas worth trying.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/games">
            Play a game
            <ArrowRightIcon />
          </ButtonLink>
          <ButtonLink href="/about" variant="outline">
            About me
          </ButtonLink>
        </div>
      </motion.div>
      <motion.div
        variants={homeAnimations.heroArt}
        initial="hidden"
        animate="show"
        className="flex flex-[1_1_320px] justify-center"
      >
        <BearMascot />
      </motion.div>
    </section>
  );
}

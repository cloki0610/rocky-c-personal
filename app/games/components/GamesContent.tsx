"use client";
import { motion } from "framer-motion";

import SectionHeading from "@/app/components/ui/SectionHeading";
import { games, gamesAnimations } from "@/app/games/utils/constants";
import GameCard from "./GameCard";

export default function GamesContent() {
  return (
    <div className="flex flex-col gap-9">
      <motion.header
        variants={gamesAnimations.intro}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4"
      >
        <SectionHeading
          as="h1"
          eyebrow="Games"
          title="Prototypes worth playing."
        />
        <p className="m-0 text-[17px] leading-relaxed text-muted">
          {games.length} mini-games built to try out ideas. Pick one below.
        </p>
      </motion.header>
      <motion.div
        variants={gamesAnimations.grid}
        initial="hidden"
        animate="show"
        className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-6"
      >
        {games.map((game) => (
          <GameCard key={game.href} {...game} />
        ))}
      </motion.div>
    </div>
  );
}

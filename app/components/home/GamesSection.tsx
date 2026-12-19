import { Fragment } from "react";
import { Link } from "next-transition-router";

import SectionHeading from "@/app/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/app/components/icons";
import { games } from "@/app/games/utils/constants";
import { featuredGameCards, otherGames } from "@/app/utils/home";
import GameCard from "./GameCard";

const textLink =
  "font-semibold text-bark-dark hover:text-bark-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bark";

export default function GamesSection() {
  return (
    <section
      aria-labelledby="games-heading"
      className="border-y border-[#efe6df] bg-white"
    >
      <div className="mx-auto flex max-w-[1180px] flex-col gap-9 px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            id="games-heading"
            eyebrow="Games"
            title="Prototypes worth playing."
          />
          <Link
            href="/games"
            className={`inline-flex min-h-11 items-center gap-1.5 text-[15px] ${textLink}`}
          >
            See all {games.length} games
            <ArrowRightIcon size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
          {featuredGameCards.map((game) => (
            <GameCard key={game.href} {...game} />
          ))}
        </div>
        {otherGames.length > 0 && (
          <p className="m-0 text-[15px] text-muted">
            Also on the shelf:{" "}
            {otherGames.map((game, i) => (
              <Fragment key={game.href}>
                {i > 0 && (i === otherGames.length - 1 ? " and " : ", ")}
                <Link href={game.href} className={textLink}>
                  {game.name}
                </Link>
              </Fragment>
            ))}
            .
          </p>
        )}
      </div>
    </section>
  );
}

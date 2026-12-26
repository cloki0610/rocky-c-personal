import { Link } from "next-transition-router";

import Tag from "@/app/components/ui/Tag";
import type { GameEntry } from "@/app/games/interfaces/GamesTypes";
import GameArt from "./GameArt";

export default function GameCard({
  name,
  href,
  description,
  tags = [],
  art,
}: GameEntry) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-cream text-ink no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:-rotate-[0.6deg] hover:shadow-[0_14px_30px_rgba(60,40,30,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bark motion-reduce:transition-none motion-reduce:hover:transform-none"
    >
      <GameArt art={art} />
      <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
        <h2 className="m-0 font-display text-2xl font-extrabold">{name}</h2>
        <p className="m-0 text-[15px] leading-normal text-muted">
          {description}
        </p>
        <span className="mt-auto pt-2 text-[15px] font-semibold text-bark-dark">
          Play{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

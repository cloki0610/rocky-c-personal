import { games } from "@/app/games/utils/constants";
import { fadeIn } from "@/app/utils/motion";

export type GameArtKey = "office-politics" | "dr-dual" | "endless-arena";

export type FeaturedGame = {
  href: string;
  tags: string[];
  blurb: string;
  art: GameArtKey;
};

export type TimelineEntry = {
  when: string;
  what: string;
};

export const featuredGames: FeaturedGame[] = [
  {
    href: "/games/office-politics",
    tags: ["Strategy", "3 players"],
    blurb:
      "Play the Boss, Manager or Staff and fight for control of the office — against friends or the computer.",
    art: "office-politics",
  },
  {
    href: "/games/dr-dual",
    tags: ["Arena duel", "Mouse + QWER"],
    blurb:
      "Doctor versus Doctor. Cast four abilities and outlast a computer rival in a best-of-three duel.",
    art: "dr-dual",
  },
  {
    href: "/games/endless-arena",
    tags: ["Survival", "Keyboard"],
    blurb:
      "Pick a Warrior or Ranger and survive wave after wave of enemies and bosses.",
    art: "endless-arena",
  },
];

const gameName = (href: string) =>
  games.find((game) => game.href === href)?.name ?? href;

export const featuredGameCards = featuredGames.map((game) => ({
  ...game,
  name: gameName(game.href),
}));

export const otherGames = games.filter(
  (game) => !featuredGames.some((featured) => featured.href === game.href),
);

export const timeline: TimelineEntry[] = [
  { when: "Now", what: "Bringing AI into small web experiments" },
  {
    when: "Oct 2026",
    what: "Office Politics alpha 2.0 — computer opponents for every role",
  },
  { when: "Sep 2026", what: "Shipped Dr. Dual and Stepping Stone" },
];

export const homeAnimations = {
  heroCopy: fadeIn("left", "spring", 0, 1, 0),
  heroArt: fadeIn("", "spring", 0.3, 1, 0),
};

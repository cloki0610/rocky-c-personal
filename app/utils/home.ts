import { games } from "@/app/games/utils/constants";
import { fadeIn } from "@/app/utils/motion";
import {
  buildUpdateLog,
  type Milestone,
  type TimelineEntry,
} from "@/app/utils/updateLog";

export type GameArtKey = "office-politics" | "dr-dual" | "endless-arena";

export type FeaturedGame = {
  href: string;
  tags: string[];
  blurb: string;
  art: GameArtKey;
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

const UPDATE_LOG_ROWS = 6;

// New games are added to the log from their `addedOn` date in the games list;
// only list updates that are not a new game here.
const milestones: Milestone[] = [
  {
    date: "2026-10-09",
    what: "Office Politics alpha 2.0 — computer opponents for every role",
  },
];

export const timeline: TimelineEntry[] = [
  { when: "Now", what: "Bringing AI into small web experiments" },
  ...buildUpdateLog(games, milestones, UPDATE_LOG_ROWS),
];

export const homeAnimations = {
  heroCopy: fadeIn("left", "spring", 0, 1, 0),
  heroArt: fadeIn("", "spring", 0.3, 1, 0),
};

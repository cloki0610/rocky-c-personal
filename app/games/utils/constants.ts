import type { GameEntry } from "@/app/games/interfaces/GamesTypes";
import { fadeIn } from "@/app/utils/motion";

export const games: GameEntry[] = [
  {
    name: "Office Politics",
    description:
      "Play the Boss, Manager or Staff and fight for control of the office — against friends or the computer.",
    href: "/games/office-politics",
    tags: ["Strategy", "3 players"],
    art: "office-politics",
    addedOn: "2025-04-09",
  },
  {
    name: "Endless Arena",
    description:
      "Pick a Warrior or Ranger and survive wave after wave of enemies and bosses.",
    href: "/games/endless-arena",
    tags: ["Survival", "Keyboard"],
    art: "endless-arena",
    addedOn: "2026-09-13",
  },
  {
    name: "Tower Defense",
    description:
      "Build turrets to hold the line through endless waves in this classic tower defense game.",
    href: "/games/barebone-td",
    tags: ["Tower defense", "Mouse"],
    art: "barebone-td",
    addedOn: "2026-09-20",
  },
  {
    name: "Stepping Stone",
    description:
      "Cross an endless bridge by picking the stable stone. Guess wrong and you'll fall back to your last checkpoint — reach one every ten stones to recover full health.",
    href: "/games/stepping-stone",
    tags: ["Endless", "Keyboard or mouse"],
    art: "stepping-stone",
    addedOn: "2026-09-24",
  },
  {
    name: "Dr. Dual",
    description:
      "Doctor versus Doctor. Cast four abilities and outlast a computer rival in a best-of-three duel.",
    href: "/games/dr-dual",
    tags: ["Arena duel", "Mouse + QWER"],
    art: "dr-dual",
    addedOn: "2026-09-30",
  },
  {
    name: "Tower Stack",
    description:
      "Drop sliding slabs onto a growing tower. Anything that overhangs is sliced off, so time each drop — land three perfect drops in a row to win some width back.",
    href: "/games/tower-stack",
    tags: ["Timing", "One button"],
    art: "tower-stack",
    addedOn: "2026-12-26",
  },
  {
    name: "Echo Pads",
    description:
      "Four pads light up in a growing sequence — watch, then play it back from memory. The tempo rises every round, and three slips end the run.",
    href: "/games/echo-pads",
    tags: ["Memory", "Keyboard or tap"],
    art: "echo-pads",
    addedOn: "2027-01-02",
  },
];

export const gamesAnimations = {
  intro: fadeIn("right", "spring", 0, 1, 0),
  grid: fadeIn("", "spring", 0.3, 1, 0),
};

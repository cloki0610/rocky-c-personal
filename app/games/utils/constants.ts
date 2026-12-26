import type { GameEntry } from "@/app/games/interfaces/GamesTypes";
import { fadeIn } from "@/app/utils/motion";

export const games: GameEntry[] = [
  {
    name: "Office Politics",
    description:
      "A three-player strategy game for people or computer opponents. Play as the Boss, Manager, or Staff and compete for control of the office.",
    href: "/games/office-politics",
    addedOn: "2025-04-09",
  },
  {
    name: "Endless Arena",
    description:
      "Choose a Warrior or Ranger and survive endless waves of enemies and bosses in this keyboard-controlled arena game.",
    href: "/games/endless-arena",
    addedOn: "2026-09-13",
  },
  {
    name: "Tower Defense",
    description:
      "Build turrets to hold the line through endless waves in this classic tower defense game.",
    href: "/games/barebone-td",
    addedOn: "2026-09-20",
  },
  {
    name: "Stepping Stone",
    description:
      "Cross an endless bridge by picking the stable stone. Guess wrong and you'll fall back to your last checkpoint — reach one every ten stones to recover full health.",
    href: "/games/stepping-stone",
    addedOn: "2026-09-24",
  },
  {
    name: "Dr. Dual",
    description:
      "Doctor versus Doctor. Move with the mouse, cast Q W E R, and outlast a computer-controlled Dr. Doctor in a best-of-three arena duel.",
    href: "/games/dr-dual",
    addedOn: "2026-09-30",
  },
  {
    name: "Tower Stack",
    description:
      "Drop sliding slabs onto a growing tower. Anything that overhangs is sliced off, so time each drop — land three perfect drops in a row to win some width back.",
    href: "/games/tower-stack",
    addedOn: "2026-12-26",
  },
];

export const gamesAnimations = {
  intro: fadeIn("right", "spring", 0, 1, 0),
  grid: fadeIn("", "spring", 0.3, 1, 0),
};

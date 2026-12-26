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
  },
  {
    name: "Endless Arena",
    description:
      "Pick a Warrior or Ranger and survive wave after wave of enemies and bosses.",
    href: "/games/endless-arena",
    tags: ["Survival", "Keyboard"],
    art: "endless-arena",
  },
  {
    name: "Tower Defense",
    description:
      "Build turrets to hold the line through endless waves in this classic tower defense game.",
    href: "/games/barebone-td",
    tags: ["Tower defense", "Mouse"],
    art: "barebone-td",
  },
  {
    name: "Stepping Stone",
    description:
      "Cross an endless bridge by picking the stable stone. Guess wrong and you'll fall back to your last checkpoint — reach one every ten stones to recover full health.",
    href: "/games/stepping-stone",
    tags: ["Endless", "Keyboard or mouse"],
    art: "stepping-stone",
  },
  {
    name: "Dr. Dual",
    description:
      "Doctor versus Doctor. Cast four abilities and outlast a computer rival in a best-of-three duel.",
    href: "/games/dr-dual",
    tags: ["Arena duel", "Mouse + QWER"],
    art: "dr-dual",
  },
];

export const gamesAnimations = {
  intro: fadeIn("right", "spring", 0, 1, 0),
  grid: fadeIn("", "spring", 0.3, 1, 0),
};

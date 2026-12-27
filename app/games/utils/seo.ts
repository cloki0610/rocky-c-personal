import type { Metadata } from "next";
import { gameSlug, pageMetadata } from "@/app/utils/seo";
import { games } from "./constants";

/** Finds a game by its link; an unlisted game fails the build. */
export function getGame(href: string) {
  const game = games.find((entry) => entry.href === href);
  if (!game) {
    throw new Error(`${href} is missing from app/games/utils/constants.ts`);
  }
  return game;
}

/**
 * Search and social metadata for a game page, from its games list entry.
 * Pass a description only when the page needs a different one from its card.
 */
export function gameMetadata(href: string, description?: string): Metadata {
  const game = getGame(href);
  return pageMetadata({
    title: `${game.name} – Free Browser Game`,
    description: description ?? game.description,
    path: href,
    shareImage: gameSlug(href),
    shareImageAlt: `${game.name}, a free browser game`,
  });
}

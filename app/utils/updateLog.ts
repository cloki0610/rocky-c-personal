import type { GameEntry, ReleaseDate } from "@/app/games/interfaces/GamesTypes";

export type TimelineEntry = {
  when: string;
  what: string;
};

export type Milestone = {
  date: ReleaseDate;
  what: string;
};

const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const listFormat = new Intl.ListFormat("en-GB", { type: "conjunction" });

const newestFirst = (a: string, b: string) => b.localeCompare(a);

/**
 * Builds the About section's update log: one "Shipped ..." row per month that
 * had new games, mixed with hand-written milestones, newest first.
 */
export function buildUpdateLog(
  games: Pick<GameEntry, "name" | "addedOn">[],
  milestones: Milestone[],
  limit = Infinity,
): TimelineEntry[] {
  const gamesByMonth = new Map<string, typeof games>();
  for (const game of [...games].sort((a, b) =>
    newestFirst(a.addedOn, b.addedOn),
  )) {
    const month = game.addedOn.slice(0, 7);
    gamesByMonth.set(month, [...(gamesByMonth.get(month) ?? []), game]);
  }

  const releases = [...gamesByMonth.values()].map((group) => ({
    date: group[0].addedOn,
    what: `Shipped ${listFormat.format(group.map((game) => game.name))}`,
  }));

  return [...releases, ...milestones]
    .sort((a, b) => newestFirst(a.date, b.date))
    .slice(0, limit)
    .map(({ date, what }) => ({
      when: monthFormat.format(new Date(date)),
      what,
    }));
}

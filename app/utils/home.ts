import { games } from "@/app/games/utils/constants";
import { fadeIn } from "@/app/utils/motion";
import {
  buildUpdateLog,
  type Milestone,
  type TimelineEntry,
} from "@/app/utils/updateLog";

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

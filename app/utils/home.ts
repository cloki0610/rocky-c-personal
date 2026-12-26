import { fadeIn } from "@/app/utils/motion";

export type TimelineEntry = {
  when: string;
  what: string;
};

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

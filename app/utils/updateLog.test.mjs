import assert from "node:assert/strict";
import test from "node:test";
import { buildUpdateLog } from "./updateLog.ts";

const game = (name, addedOn) => ({ name, addedOn });

test("a newly added game appears at the top of the log", () => {
  const before = [game("Old", "2026-09-30")];
  const log = buildUpdateLog([...before, game("New", "2026-12-26")], []);
  assert.deepEqual(log, [
    { when: "Dec 2026", what: "Shipped New" },
    { when: "Sep 2026", what: "Shipped Old" },
  ]);
});

test("games from the same month share a row, newest first", () => {
  const log = buildUpdateLog(
    [game("A", "2026-09-01"), game("C", "2026-09-30"), game("B", "2026-09-15")],
    [],
  );
  assert.deepEqual(log, [{ when: "Sep 2026", what: "Shipped C, B and A" }]);
});

test("the same month in different years stays separate", () => {
  const log = buildUpdateLog(
    [game("A", "2025-09-01"), game("B", "2026-09-01")],
    [],
  );
  assert.deepEqual(
    log.map(({ when }) => when),
    ["Sep 2026", "Sep 2025"],
  );
});

test("milestones are sorted in with games and the limit keeps the newest", () => {
  const log = buildUpdateLog(
    [game("A", "2026-09-01"), game("B", "2026-11-01")],
    [{ date: "2026-10-09", what: "Big update" }],
    2,
  );
  assert.deepEqual(log, [
    { when: "Nov 2026", what: "Shipped B" },
    { when: "Oct 2026", what: "Big update" },
  ]);
});

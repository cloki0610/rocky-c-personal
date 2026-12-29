# Repository guide

## Application overview

Rocky.C is a personal website and playground for frontend prototypes. It uses Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, and Framer Motion. Check `package.json` and `yarn.lock` for dependency versions.

- `/`: landing page with a hero (cursor-watching bear), about/timeline, and a contact footer.
- `/about`: profile and contact links.
- `/games`: the only place that lists the games, as illustrated cards built from `app/games/utils/constants.ts`; the navigation bar links to it instead of listing each game.
- `/games/office-politics`: a same-device strategy game for three roles (Boss, Manager, Staff) on 7×7 to 10×10 boards; any role can be handed to a computer opponent.
- `/games/endless-arena`: a keyboard-controlled survival game with Warrior and Ranger classes.
- `/games/barebone-td`: an endless-wave tower defense game with three tower types, upgrades, selling, and 1x-10x speed control.
- `/games/stepping-stone`: an endless bridge-crossing game where the player picks the stable top or bottom stone, loses health on wrong guesses, and heals at checkpoints every ten stones.
- `/games/dr-dual`: a best-of-three Doctor Fighter mirror duel against a computer opponent (Easy/Normal/Hard). The mouse moves and attacks; Q/W/E/R cast abilities toward the cursor. Only player-vs-computer exists; the engine is player-agnostic so a local two-player mode can reuse it.
- `/games/tower-stack`: a one-button timing game where a slab slides across the top of a tower; dropping it trims any overhang, a miss ends the run, and three perfect drops in a row widen the tower again.

The application currently has no API routes, database, authentication, or saved game persistence. Office Politics state, the Barebone TD best-wave score, the Stepping Stone best distance, the Dr. Dual win/loss record, and the Tower Stack best height live in React memory and reset on reload.

## Project map

| Location                                                       | Responsibility                                                                                                                                                                                                         |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/layout.tsx`                                               | Shared layout, self-hosted Inter and Bricolage Grotesque, site navigation, metadata                                                                                                                                    |
| `app/fonts/`                                                   | Self-hosted latin woff2 files (Inter variable 100-900, Bricolage Grotesque 800) and their OFL licences                                                                                                                 |
| `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`   | 404 page, page-crash screen with retry (navigation stays usable), and last-resort screen for a root layout crash                                                                                                       |
| `app/page.tsx`                                                 | Landing page composing the home sections inside its own scroll container                                                                                                                                               |
| `app/globals.css`                                              | Tailwind import, theme tokens (`cream`, `ink`, `bark`, `font-display`), global styles, view-transition detection                                                                                                       |
| `app/components/`                                              | Shared navigation, logo, and page transition components                                                                                                                                                                |
| `app/components/StatusPage.tsx`                                | Full-height message page shared by the not-found and error screens                                                                                                                                                     |
| `app/components/PageTransition.tsx`                            | next-transition-router page fades with reduced-motion support; browser Back/Forward navigation is unanimated                                                                                                           |
| `app/components/SiteMenu.tsx`                                  | Cream 6rem navigation (page layouts subtract it), current-page state, overlay mobile menu, title ViewTransition                                                                                                        |
| `app/components/home/`                                         | Landing sections (Hero, About, Contact) and parts: `BearMascot`, `TimelineCard`                                                                                                                                        |
| `app/components/ui/`                                           | Reusable site UI: `ButtonLink` (internal/external variants), `SectionHeading`/`Eyebrow`, `Tag`                                                                                                                         |
| `app/components/icons/`                                        | Inline stroke SVG icons (arrow, email, GitHub, Instagram, menu, close)                                                                                                                                                 |
| `app/types/react-view-transition.d.ts`                         | Types React's stable `ViewTransition` export, which installed types lack                                                                                                                                               |
| `app/hooks/`                                                   | Site-wide hooks: `useMediaQuery` and `useReducedMotion` (built on it)                                                                                                                                                  |
| `app/utils/menu.ts`                                            | Navigation destinations                                                                                                                                                                                                |
| `app/utils/motion.ts`                                          | Typed, reusable Framer Motion variants                                                                                                                                                                                 |
| `app/utils/home.ts`                                            | Landing data: update-log milestones, hero animations                                                                                                                                                                   |
| `app/utils/updateLog.ts`                                       | Builds the About section update log from the games list and milestones                                                                                                                                                 |
| `app/utils/seo.ts`                                             | Site address, name and description; page metadata, sitemap, and structured data builders                                                                                                                               |
| `app/utils/seo.test.mjs`                                       | Node tests for the SEO builders, plus a check that every game folder is listed and uses them                                                                                                                           |
| `app/sitemap.ts`, `app/robots.ts`                              | `/sitemap.xml` (fixed pages plus the games list) and `/robots.txt`                                                                                                                                                     |
| `app/og/[slug]/route.tsx`                                      | Share images drawn at build time: one per game from its cover art, and `site` for the rest                                                                                                                             |
| `app/components/JsonLd.tsx`                                    | Renders structured data in a script tag                                                                                                                                                                                |
| `app/games/page.tsx`                                           | Server-rendered game list page and metadata                                                                                                                                                                            |
| `app/games/components/`                                        | Reusable game UI: `ScaledStage`, `GameOverDialog`, `OverlayBanner`, `ProgressBar`, `DiamondPips`, `ControlHints`                                                                                                       |
| `app/games/components/GamesContent.tsx`                        | The /games section: heading and a `GameCard` (with `GameArt` cover) for every entry in the game list                                                                                                                   |
| `app/games/hooks/`                                             | Reusable hooks: `useKeyDown`, `useHeldKeys` (held-key ref), `useBoardScale` (fit a fixed-size board), `useGameLoop` (animation-frame loop), `useRefresh` (re-render a mutable world), `useBestScore`, and `useTimeout` |
| `app/games/interfaces/GamesTypes.ts`                           | Types for the game list entries and the shared game hooks and components                                                                                                                                               |
| `app/games/utils/keyboard.ts`                                  | Shared `normalizeKey` keyboard normalization                                                                                                                                                                           |
| `app/games/utils/constants.ts`                                 | Game list entries (name, description, href, addedOn, optional tags and art) and list animations; add games here                                                                                                        |
| `app/games/utils/seo.ts`                                       | `gameMetadata`: search and social metadata for a game page from its games list entry                                                                                                                                   |
| `app/games/components/GameJsonLd.tsx`                          | Structured data for a game page from its games list entry                                                                                                                                                              |
| `app/games/endless-arena/page.tsx`                             | Client-rendered arena using the game hook                                                                                                                                                                              |
| `app/games/endless-arena/layout.tsx`                           | Server layout and arena route metadata                                                                                                                                                                                 |
| `app/games/endless-arena/components/character-select/`         | Fighter selection and class stat pips                                                                                                                                                                                  |
| `app/games/endless-arena/components/battlefield/`              | Arena board, combat visuals, enemies, and particles                                                                                                                                                                    |
| `app/games/endless-arena/components/hud/`                      | Header, health bars, status, controls, and game-state overlays                                                                                                                                                         |
| `app/games/endless-arena/hooks/useEndlessArena.ts`             | Arena state and screen flow; composes `useArenaControls`, `useGameLoop`, and `useBoardScale`                                                                                                                           |
| `app/games/endless-arena/hooks/useArenaControls.ts`            | Player controls: held arrow/A/S keys in a ref read by the simulation step                                                                                                                                              |
| `app/games/endless-arena/hooks/useCharacterSelectControls.ts`  | Fighter-select controls: ←/→ cycle classes, Enter/Space start                                                                                                                                                          |
| `app/games/endless-arena/utils/constants.ts`                   | Arena dimensions, fighter classes, enemy stats, and keyboard bindings                                                                                                                                                  |
| `app/games/endless-arena/utils/game.ts`                        | World initialization, progression, combat, geometry, and simulation helpers                                                                                                                                            |
| `app/games/endless-arena/interfaces/EndlessArenaTypes.ts`      | All custom arena types, including game state and component props                                                                                                                                                       |
| `app/games/office-politics/page.tsx`                           | Server-rendered page shell, metadata, and game provider                                                                                                                                                                |
| `app/games/office-politics/components/board/`                  | Board with move/placement highlights, protected-Staff shields, and accessible square labels                                                                                                                            |
| `app/games/office-politics/components/icons/`                  | Decorative SVG icon components (e.g. the protected-Staff shield); keep inline SVGs here                                                                                                                                |
| `app/games/office-politics/assets/`                            | SVG game pieces, imported by `PoliticsPiece` so they get hashed, long-cached URLs                                                                                                                                      |
| `app/games/office-politics/components/settings/`               | Board size, square size, Senior/round/performance targets, human/computer players, new game                                                                                                                            |
| `app/games/office-politics/components/game/`                   | Game layout and status chips (round, survival, Seniors, performance, turn)                                                                                                                                             |
| `app/games/office-politics/components/instructions/`           | Renders the how-to-play sections from `utils/instructions.ts`                                                                                                                                                          |
| `app/games/office-politics/context/PoliticsContext.tsx`        | Exposes game state and display settings to components                                                                                                                                                                  |
| `app/games/office-politics/hooks/useOfficePolitics.ts`         | React adapter around the pure game engine and settings; composes the AI and controls hooks                                                                                                                             |
| `app/games/office-politics/hooks/useOfficePoliticsAI.ts`       | Human/computer seat selection and the delayed timer that plays computer turns                                                                                                                                          |
| `app/games/office-politics/hooks/useOfficePoliticsControls.ts` | Human board input: square clicks and legal move/placement checks, ignored on computer turns                                                                                                                            |
| `app/games/office-politics/utils/game.ts`                      | Pure engine: moves, protection, placement, promotion, performance, outcomes, presets                                                                                                                                   |
| `app/games/office-politics/utils/game.test.mjs`                | Node regression tests for game rules                                                                                                                                                                                   |
| `app/games/office-politics/utils/ai.ts`                        | Pure computer opponent: scores legal moves and placements, then plays them through `clickSquare`                                                                                                                       |
| `app/games/office-politics/utils/ai.test.mjs`                  | Node regression tests for the computer opponent                                                                                                                                                                        |
| `app/games/office-politics/utils/instructions.ts`              | How-to-play rules text grouped by topic; per-size defaults are read from `BOARD_PRESETS`                                                                                                                               |
| `app/games/office-politics/interfaces/OfficePoliticsTypes.ts`  | Shared game types                                                                                                                                                                                                      |
| `app/games/barebone-td/page.tsx`                               | Client-rendered tower defense page composing the board and HUD from the game hook                                                                                                                                      |
| `app/games/barebone-td/layout.tsx`                             | Server layout with route metadata and the dark full-height game frame                                                                                                                                                  |
| `app/games/barebone-td/components/board/`                      | Grid, tower, enemy, and projectile rendering                                                                                                                                                                           |
| `app/games/barebone-td/components/hud/`                        | Header, tower toolbar, selected-tower panel (upgrade/sell), and game-state overlays                                                                                                                                    |
| `app/games/barebone-td/hooks/useBareboneTD.ts`                 | Mutable world ref on a speed-scaled clock; composes `useTDControls`, `useGameLoop`, `useBoardScale`                                                                                                                    |
| `app/games/barebone-td/hooks/useTDControls.ts`                 | Player controls: tower selection/placement, upgrade, sell, start wave, and game speed                                                                                                                                  |
| `app/games/barebone-td/utils/constants.ts`                     | Grid size, enemy path, economy, speed steps, and tower definitions                                                                                                                                                     |
| `app/games/barebone-td/utils/game.ts`                          | Wave planning, tower placement, upgrades, selling, and the simulation step                                                                                                                                             |
| `app/games/barebone-td/interfaces/BareboneTDTypes.ts`          | Tower, enemy, projectile, and world types                                                                                                                                                                              |
| `app/games/stepping-stone/page.tsx`                            | Client-rendered crossing page composing the scene, header, overlays, and controls from the game hook                                                                                                                   |
| `app/games/stepping-stone/layout.tsx`                          | Server layout with route metadata and the full-height game frame                                                                                                                                                       |
| `app/games/stepping-stone/components/board/`                   | Crossing scene, stone columns and buttons, and reduced-motion-aware Framer Motion player jump/fall animation                                                                                                           |
| `app/games/stepping-stone/components/hud/`                     | Header with score and health, keyboard hints, and the game-over overlay                                                                                                                                                |
| `app/games/stepping-stone/hooks/useSteppingStone.ts`           | React adapter around the pure engine: world state, best score, and checkpoint-toast timer                                                                                                                              |
| `app/games/stepping-stone/hooks/useSteppingStoneControls.ts`   | Player controls: ArrowUp/W and ArrowDown/S choose a stone                                                                                                                                                              |
| `app/games/stepping-stone/hooks/useSceneColumns.ts`            | Responsive visible-column count (three narrow, five at `lg`) via `useMediaQuery`                                                                                                                                       |
| `app/games/stepping-stone/utils/constants.ts`                  | Animation durations, column counts, and scene layout anchors                                                                                                                                                           |
| `app/games/stepping-stone/utils/game.ts`                       | Health and checkpoint constants, jump resolution, falls, checkpoint rewinds, and healing                                                                                                                               |
| `app/games/stepping-stone/utils/game.test.mjs`                 | Node regression tests for the crossing engine                                                                                                                                                                          |
| `app/games/stepping-stone/utils/keyboard.ts`                   | ArrowUp/W, ArrowDown/S stone bindings                                                                                                                                                                                  |
| `app/games/stepping-stone/interfaces/SteppingStoneTypes.ts`    | World, phase, and component prop types                                                                                                                                                                                 |
| `app/games/dr-dual/page.tsx`                                   | Client-rendered duel page composing the header, status bars, arena, and ability bar from the game hook                                                                                                                 |
| `app/games/dr-dual/layout.tsx`                                 | Server layout with route metadata and the scrollable full-height game frame                                                                                                                                            |
| `app/games/dr-dual/components/arena/`                          | Arena board with pointer handlers, Doctor sprites, burn aura, cleavers, aim guide, and damage numbers                                                                                                                  |
| `app/games/dr-dual/components/hud/`                            | Header, health/round/status bars, Q/W/E/R ability buttons with cooldowns, and round/match overlays                                                                                                                     |
| `app/games/dr-dual/components/setup/`                          | Ability overview and CPU difficulty selection                                                                                                                                                                          |
| `app/games/dr-dual/hooks/useDrDual.ts`                         | Screen flow, match start, session record; composes the loop, board scale, and controls hooks                                                                                                                           |
| `app/games/dr-dual/hooks/useDualGameLoop.ts`                   | Duel step on `useGameLoop`: per-run CPU brain, simulation step, match-over report                                                                                                                                      |
| `app/games/dr-dual/hooks/usePlayerControls.ts`                 | Player controls: mouse move/attack orders, cursor aim, Q/W/E/R keys, ability buttons                                                                                                                                   |
| `app/games/dr-dual/utils/game.ts`                              | World setup and the move/attack/cast commands                                                                                                                                                                          |
| `app/games/dr-dual/utils/simulation.ts`                        | Simulation `step`: timers, regen, burn, movement, melee, cleavers, and round resolution                                                                                                                                |
| `app/games/dr-dual/utils/ai.ts`                                | CPU opponent that issues the same commands as the player, tuned per difficulty                                                                                                                                         |
| `app/games/dr-dual/utils/constants.ts`                         | Arena, fighter, and ability constants; ability descriptions, cooldown display values, and CPU difficulty profiles                                                                                                      |
| `app/games/dr-dual/utils/helpers.ts`                           | Vector math, ability damage/heal formulas, move speed, ability readiness, and damage-number floaters                                                                                                                   |
| `app/games/dr-dual/utils/keyboard.ts`                          | Q/W/E/R key mapping that ignores repeats and modifier shortcuts                                                                                                                                                        |
| `app/games/dr-dual/utils/game.test.mjs`                        | Node regression tests for the duel engine                                                                                                                                                                              |
| `app/games/dr-dual/interfaces/DrDualTypes.ts`                  | World, fighter, CPU, and component prop types                                                                                                                                                                          |
| `app/games/tower-stack/page.tsx`                               | Client-rendered stacking page composing the header, stage, overlays, and control hints from the game hook                                                                                                              |
| `app/games/tower-stack/layout.tsx`                             | Server layout with route metadata and the scrollable full-height game frame                                                                                                                                            |
| `app/games/tower-stack/components/board/`                      | `ScaledStage` stage with the camera, blocks, falling debris, perfect toast, ready banner, and the stage drop button                                                                                                    |
| `app/games/tower-stack/components/hud/`                        | Header with height/best, perfect-streak pips, speed meter, control hints, and the game-over dialog                                                                                                                     |
| `app/games/tower-stack/hooks/useTowerStack.ts`                 | World state and slab sliding; composes `useTowerStackControls`, `useGameLoop`, and `useBoardScale`                                                                                                                     |
| `app/games/tower-stack/hooks/useTowerStackControls.ts`         | Player controls: Space/Enter/ArrowDown start and drop, Enter restarts after a topple                                                                                                                                   |
| `app/games/tower-stack/utils/constants.ts`                     | Stage height, block height, camera row, animation durations, and block colors                                                                                                                                          |
| `app/games/tower-stack/utils/game.ts`                          | Stage width, perfect/grow/speed constants, slab movement, drops, trimming, growth, and game over                                                                                                                       |
| `app/games/tower-stack/utils/game.test.mjs`                    | Node regression tests for the stacking engine                                                                                                                                                                          |
| `app/games/tower-stack/utils/keyboard.ts`                      | Drop and restart key bindings                                                                                                                                                                                          |
| `app/games/tower-stack/interfaces/TowerStackTypes.ts`          | World, block, debris, drop result, and component prop types                                                                                                                                                            |
| `public/`                                                      | Not present; create it only for files that need a fixed URL. Import images from the code instead (see conventions)                                                                                                     |

## Development and verification

Run commands from the repository root. `yarn.lock` is the tracked lockfile; use Yarn Classic when installing or changing dependencies (`yarn install --frozen-lockfile` for an unchanged dependency set). Avoid introducing a second lockfile. `package-lock.json` is currently ignored.

The following commands use installed local dependencies:

```sh
npm run dev                                               # Development server on localhost:3000
npm test                                                  # Every test file, as CI does
npm run lint                                              # Lint
npm run typecheck                                         # Generate route types, then type check
npm run format                                            # Format source and documentation files with Prettier
node --test app/utils/updateLog.test.mjs                  # Update log tests
node --test app/utils/seo.test.mjs                        # SEO tests, including that every game has metadata
node --test app/games/office-politics/utils/game.test.mjs # Office Politics engine regression tests
node --test app/games/office-politics/utils/ai.test.mjs   # Office Politics computer opponent tests
node --test app/games/stepping-stone/utils/game.test.mjs  # Stepping Stone engine regression tests
node --test app/games/dr-dual/utils/game.test.mjs         # Dr. Dual engine regression tests
node --test app/games/tower-stack/utils/game.test.mjs     # Tower Stack engine regression tests
npm run build                                             # Production compilation and static generation
npm run start                                             # Serve the completed production build
```

- The engine test files import TypeScript directly from `.mjs`, so they need native TypeScript stripping. `engines` in `package.json` requires Node 22.18 or newer for this.
- `.github/workflows/ci.yml` runs all tests, lint, type check, and build on every pull request and on pushes to `master`.
- On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.
- Fonts load through `next/font/local` from `app/fonts/`, so a build needs no network access. Bricolage Grotesque ships only weight 800; add a file before using `font-display` with another weight.
- Keep `react` and `react-dom` on the same version when upgrading either.
- For game-logic changes, run that game's engine tests, type check, lint, and build. Add regression coverage for changed behavior rather than duplicating implementation details.
- While working on a game, only run the test file for the game folder you are working on (for example, `node --test app/games/<name>/utils/game.test.mjs`). Do not run, edit, or otherwise touch test files belonging to other games.
- For UI changes, check desktop and narrow mobile layouts, keyboard interaction, game status announcements, and browser runtime errors. Large boards should scroll inside their panel without overflowing the page.
- No browser-test runner is declared in `package.json`; do not assume a committed end-to-end suite exists.
- Documentation-only changes need factual and diff review, not an application rebuild.

## Office Politics invariants

Keep `game.ts`, `ai.ts`, their tests, and the rules text in `utils/instructions.ts` consistent when changing rules.

### Turns and movement

- Each round runs one Boss move (A), two consecutive Manager moves (B), then Staff placement (C). Invalid moves do not consume a move; a blocked Manager skips any remaining moves, and a single blocked leader skips their turn. Leaders move one square horizontally or vertically; Staff cannot move.
- Both leaders can capture Junior Staff. The Boss can always capture the Manager and can capture Senior Staff only when fewer than three Seniors are on the board. The Manager cannot capture Senior Staff and can capture the Boss only with at least three Seniors on the board.
- The Boss cannot capture Staff orthogonally adjacent to the Manager (`isGuarded`). Legal-move and draw detection include this rule, so protected Staff can block the Boss.

### Staff placement and promotion

- Staff places a new Junior on an empty square orthogonally adjacent to an existing Staff piece (`canPlace`); with no Staff on the board, it must be orthogonally adjacent to the Manager. If no such square exists, the round completes without placement or aging.
- Each valid Staff placement ages existing Staff by one and adds a new Junior at age zero. Staff become Senior at age two. Invalid input must not age pieces or advance the round. Because one Junior is placed per round, at most two Juniors exist at once.

### Outcomes

- The Boss wins by capturing the Manager or by surviving the selected number of complete rounds; a round completes after valid Staff placement (or a placement skipped because none is legal).
- The Manager wins by capturing the Boss or when `performance` reaches the selected target. Performance counts Staff within `PERFORMANCE_REACH` (2) steps of the Manager by Manhattan distance, so diagonal neighbours count: 1 per Junior, 3 per Senior. Counting the whole board instead lets the target numbers alone decide Manager versus Staff, because Seniors and Juniors rise on a fixed schedule.
- Staff wins at the selected Senior target or when neither leader has a legal move.
- `advance` resolves outcomes on the updated board in this order: captured leader, Staff Senior target, Manager performance target, both leaders blocked, Boss survival. Draw detection uses actual legal moves, not a bounded path search or speculative future captures.

### Settings and balance

- Supported board sizes are 7–10; 5×5 and 6×6 were removed because the Boss won every simulated game there. The engine accepts Senior targets of 3–10 (settings offer 5–10), Boss rounds of 1–100 (settings offer 10, then 12–30 in steps of three), and performance targets of 3–40 (settings offer 8–15). Defaults are a 9×9 board, 40px squares, and a Senior target of five.
- `BOARD_PRESETS` in `game.ts` holds the recommended Boss rounds and performance target per board size (7×7: 12/12, 8×8: 12/11, 9×9: 10/11, 10×10: 10/10). `createGame` uses them when those targets are omitted, and changing the board size applies them while keeping the Senior target; changing any other target keeps the current values.
- The presets were tuned with computer-only simulations (300 games per size, Boss / Manager / Staff win rates: 8×8 38/35/28, 9×9 41/24/35, 10×10 37/36/27). Staff stays weak on 7×7 (43/48/9). 7×7 and 8×8 use 12 rounds because at 10 the Boss wins about two thirds of games there; on 9×9 and 10×10, 12 rounds drops the Boss to about a quarter or less. No simulation script is committed; re-check balance with a throwaway script that plays `takeAiTurn` games when changing rules or the AI.
- Changes to board size or any victory target start a new game. Square-size and human/computer changes preserve gameplay. Finished games ignore board input and clear selection.

### Computer players

- Each role (A, B, C) is Human or Computer; all start as Human. The computer chooses with `utils/ai.ts` and plays through `clickSquare`, so it follows the same rules; `useOfficePoliticsAI` plays computer turns after a short delay and board clicks are ignored on computer turns. Keep AI logic in `utils/ai.ts` and `hooks/useOfficePoliticsAI.ts`, not in the engine.
- The computer Boss hunts Juniors close to promotion (and Seniors while fewer than three exist), discounts protected Staff, and crowds the team's edge to use up Staff's legal placement squares. The computer Manager spares Staff unless Staff is one placement from its Senior target, guards the Staff the Boss is closing in on, keeps direct reports within reach for performance, and hunts the Boss once three Seniors exist. Computer Staff places away from the Boss, treats protected squares as safe, keeps room to grow, and avoids feeding the Manager's performance.

## Stepping Stone invariants

Keep `game.ts`, its tests, and the board animations consistent when changing rules.

- Each step offers a top and bottom stone; one side, chosen at random, is stable. Choosing a stone only starts the jump (`jumping`), and the outcome is decided in `landJump` when the player's landing animation finishes.
- A stable landing advances `stonesCrossed`, updates `furthest`, and picks a new stable side. Every tenth stone since the last checkpoint is a checkpoint: health refills to five and `justHealed` shows a brief toast.
- A wrong landing costs one health and enters `falling`. After the fall animation, zero health ends the game; otherwise the player goes back to the last checkpoint (or the starting bank), loses progress made since then, and gets a new stable side.
- The score is the furthest stone reached, not the current position. The best score is kept in React memory only.
- Engine actions called in the wrong phase return the world unchanged, so repeated key presses mid-animation have no effect.

## Dr. Dual invariants

Keep `game.ts`, `simulation.ts`, their tests, the ability descriptions in `constants.ts`, and the CPU in `ai.ts` consistent when changing rules. Gameplay constants live in `constants.ts` and pure formulas in `helpers.ts`. Node loads these files in tests, so the engine files import each other with explicit `.ts` extensions (enabled by `allowImportingTsExtensions` in `tsconfig.json`) and must not import React or browser-only modules.

- Both fighters are identical Dr. Mundos-like fighters with 600 HP and slow passive regeneration. Orders and casts are rejected outside the `fighting` phase.
- Clicking (left or right) on the opponent orders a chase-and-melee attack; clicking elsewhere moves there, and holding the button keeps steering. Positions stay inside the arena and bodies cannot overlap.
- Q throws a cleaver toward the cursor for an HP cost; it deals a base amount plus a share of the target's current HP and slows on hit. W toggles a burning aura that drains the caster and damages an opponent within range; it switches itself off at low HP. E costs HP and empowers the next melee hit, with bonus damage that grows as the caster's HP falls. Melee swings on a fixed 1.75-second cooldown that nothing shortens. R heals over time, with a larger heal the lower the caster's HP, and grants bonus speed while healing.
- Health costs can never reduce the caster to zero; an ability that cannot be paid is not cast.
- A knockout ends the round; a double knockout is a draw that awards no round. The first fighter to two round wins takes the match. Each round starts with a countdown and full health, cooldowns, and positions.
- The CPU acts only through `commandMove`, `commandAttack`, and `castAbility`, so it follows the same rules as the player.

## Tower Stack invariants

Keep `game.ts`, its tests, and the control hints consistent when changing rules.

- The base block is 160px wide, centred on a 320px stage. The run starts in `ready`; the first press starts sliding and later presses drop. Engine actions called in the wrong phase return the world unchanged.
- The moving slab is always as wide as the top block, bounces between the stage edges, and enters from the left on even rows and from the right on odd rows. Its speed rises with height up to `MAX_SPEED`; `tick` caps a frame at `MAX_TICK_SECONDS`.
- A drop within `PERFECT_TOLERANCE` (4px) of the block below snaps into place and adds to the combo. Every `PERFECT_STREAK` (3) consecutive perfect drops widens the new block by `GROW_AMOUNT`, never beyond the base width or off the stage.
- Any other overlapping drop keeps only the overlap, resets the combo, and turns the overhang into debris. A drop with no overlap ends the run without adding a block.
- The score is the number of blocks above the base. The best height is kept in React memory only.

## Change conventions

- Inspect the working tree before editing and preserve unrelated user changes.
- Keep player input in a dedicated controls hook per game (for example `useTDControls`), built on the shared hooks in `app/games/hooks/`, and compose it from the game's main hook. Put UI used by more than one game in `app/games/components/`.
- Do not write `requestAnimationFrame` loops, `matchMedia` listeners, best-score state, or one-shot effect timers inside a game or component: use the shared hooks in `app/games/hooks/` and `app/hooks/`. When a second place needs the same hook logic, move it there. Import `useReducedMotion` from `app/hooks/`, not from Framer Motion.
- Keep rules in the pure engine and UI concerns in components. Use functional React state updates; do not mutate prior boards, rows, or pieces, or maintain duplicate piece-count and staff-location state.
- Keep route metadata in server components. Add `"use client"` at interactive boundaries that need hooks, context, or browser APIs.
- New games live under `app/games/<name>/` with their own `layout.tsx` or `page.tsx` metadata, and need an entry in `app/games/utils/constants.ts` to appear on `/games`. Set its required `addedOn` to the date the game is added (`"YYYY-MM-DD"`): the update log in the landing page's About section is built from it, so do not write log rows for new games by hand. The type check and build fail when `addedOn` is missing. Log other notable updates as `milestones` in `app/utils/home.ts`. In a game list entry, `tags` and `art` are optional; to give a game its own cover, add a key to `GameArtKey` and an illustration in `app/games/components/GameArt.tsx`, otherwise a generic cover is shown. The navigation bar (`app/utils/menu.ts`) lists only Games and About.
- Every page sets its metadata through `pageMetadata` (`app/utils/seo.ts`), so it gets a canonical link and social card. A game page exports `gameMetadata("/games/<name>")` and renders `<GameJsonLd href="/games/<name>" />` in its server `layout.tsx` or `page.tsx`; the sitemap entry and share image then come from the games list. Run `app/utils/seo.test.mjs` after adding a game: it fails when a game misses one of these. Give each page exactly one `h1`. If the site moves to another domain, change `siteUrl`. Add new non-game pages to `buildSitemap`.
- Follow existing TypeScript and Tailwind conventions. The `@/` alias resolves from the repository root. Prefer existing components and SVG assets before adding dependencies.
- Do not use `dangerouslySetInnerHTML`. For structured data, use `JsonLd`, which passes escaped JSON as the script's text.
- Keep image files beside the code that uses them and import them (`import boss from "../../assets/boss.svg"`), so Next.js serves them from a hashed URL that browsers cache for a year; files in `public/` are revalidated on every visit. Run new SVGs through SVGO, use the shared inline icons in `app/components/icons/` for UI icons, and keep `app/favicon.ico` to the 16, 32, and 48px sizes.
- Preserve semantic buttons, accessible square labels, visible focus, and live game-status updates. Do not make color the only indication of an available action.
- Keep animation helpers typed against Framer Motion. Use next-transition-router links for internal navigation and preserve reduced-motion support in the page transition provider.
- Save source files as UTF-8. Avoid unrelated formatting, dependency upgrades, or generated-file changes; do not commit `.next/`, `node_modules/`, or TypeScript build caches.
- Summarize behavior changes, verification performed, and any remaining limitations. Update this guide when architecture, commands, or game rules change.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

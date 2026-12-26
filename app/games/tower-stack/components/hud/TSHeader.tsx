import DiamondPips from "@/app/games/components/DiamondPips";
import ProgressBar from "@/app/games/components/ProgressBar";
import type { TSHeaderProps } from "../../interfaces/TowerStackTypes";
import {
  BASE_SPEED,
  MAX_SPEED,
  PERFECT_STREAK,
  score,
  speedFor,
} from "../../utils/game";

export default function TSHeader({ world, best }: TSHeaderProps) {
  const height = score(world);
  const bestScore = Math.max(best, height);
  /* pips fill with each perfect drop and reset when the block grows */
  const streak = world.combo % PERFECT_STREAK;
  const speed = speedFor(height);

  return (
    <div className="mb-3 w-full">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-black tracking-wide text-indigo-100 sm:text-2xl">
            TOWER STACK
          </h1>
          <p className="font-mono text-xs text-indigo-300/80">
            Height {height} · Best {bestScore}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-[10px] tracking-wide text-slate-400">
            PERFECT STREAK
          </span>
          <DiamondPips
            label={`${streak} of ${PERFECT_STREAK} perfect drops toward a wider block`}
            total={PERFECT_STREAK}
            filled={streak}
            pipClassName="h-3 w-3 rounded-sm"
            filledClassName="bg-amber-400"
            emptyClassName="bg-slate-700"
          />
        </div>
      </div>
      <div className="mt-2">
        <ProgressBar
          label="Slab speed"
          value={speed - BASE_SPEED}
          max={MAX_SPEED - BASE_SPEED}
          color="bg-gradient-to-r from-sky-500 to-rose-500"
          height={10}
        >
          SPEED
        </ProgressBar>
      </div>
    </div>
  );
}

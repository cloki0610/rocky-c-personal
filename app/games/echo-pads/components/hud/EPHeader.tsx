import DiamondPips from "@/app/games/components/DiamondPips";
import ProgressBar from "@/app/games/components/ProgressBar";
import type { EPHeaderProps } from "../../interfaces/EchoPadsTypes";
import {
  BASE_FLASH_MS,
  MAX_LIVES,
  MIN_FLASH_MS,
  flashMs,
  score,
} from "../../utils/game";

export default function EPHeader({ world, best }: EPHeaderProps) {
  const rounds = score(world);
  const bestScore = Math.max(best, rounds);
  /* the tempo meter fills as pads flash faster */
  const length = Math.max(1, world.sequence.length);
  const tempo = BASE_FLASH_MS - flashMs(length);

  return (
    <div className="mb-3 w-full">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-black tracking-wide text-violet-100 sm:text-2xl">
            ECHO PADS
          </h1>
          <p className="font-mono text-xs text-violet-300/80">
            Rounds {rounds} · Best {bestScore}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-[10px] tracking-wide text-slate-400">
            LIVES
          </span>
          <DiamondPips
            label={`${world.lives} of ${MAX_LIVES} lives`}
            total={MAX_LIVES}
            filled={world.lives}
            pipClassName="h-3 w-3 rounded-sm"
            filledClassName="bg-rose-400"
            emptyClassName="bg-slate-700"
          />
        </div>
      </div>
      <div className="mt-2">
        <ProgressBar
          label="Playback tempo"
          value={tempo}
          max={BASE_FLASH_MS - MIN_FLASH_MS}
          color="bg-gradient-to-r from-violet-500 to-fuchsia-500"
          height={10}
        >
          TEMPO
        </ProgressBar>
      </div>
    </div>
  );
}

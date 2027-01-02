import GameOverDialog from "@/app/games/components/GameOverDialog";
import type { EPOverlaysProps } from "../../interfaces/EchoPadsTypes";
import { PAD_STYLES } from "../../utils/constants";
import { score } from "../../utils/game";

export default function EPOverlays({ world, best, restart }: EPOverlaysProps) {
  if (world.phase !== "gameover") return null;
  const rounds = score(world);
  const bestScore = Math.max(best, rounds);
  const newBest = rounds > 0 && rounds >= bestScore;
  const expected = world.lastPress
    ? PAD_STYLES[world.lastPress.expected]
    : null;

  return (
    <GameOverDialog
      className="rounded-xl"
      title="OUT OF SYNC"
      titleClassName="text-fuchsia-400"
      message={`You repeated ${rounds} ${rounds === 1 ? "round" : "rounds"}.`}
      detail={
        expected
          ? `The next pad was ${expected.symbol} ${expected.name}`
          : undefined
      }
      highlight={newBest ? "NEW BEST" : `BEST — ${bestScore} ROUNDS`}
      primaryAction={{ label: "PLAY AGAIN", onClick: restart }}
    />
  );
}

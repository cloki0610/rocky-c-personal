import GameOverDialog from "@/app/games/components/GameOverDialog";
import type { TSOverlaysProps } from "../../interfaces/TowerStackTypes";
import { score } from "../../utils/game";

export default function TSOverlays({ world, best, restart }: TSOverlaysProps) {
  if (world.phase !== "gameover") return null;
  const height = score(world);
  const bestScore = Math.max(best, height);
  const newBest = height > 0 && height >= bestScore;

  return (
    <GameOverDialog
      className="rounded-xl"
      title="TOPPLED"
      titleClassName="text-rose-400"
      message={`Your tower reached ${height} ${height === 1 ? "block" : "blocks"}.`}
      detail={`${world.perfects} perfect ${world.perfects === 1 ? "drop" : "drops"}`}
      highlight={newBest ? "NEW BEST" : `BEST — ${bestScore} BLOCKS`}
      primaryAction={{ label: "STACK AGAIN", onClick: restart }}
    />
  );
}

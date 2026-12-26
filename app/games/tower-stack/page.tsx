"use client";

import TSStage from "./components/board/TSStage";
import TSControls from "./components/hud/TSControls";
import TSHeader from "./components/hud/TSHeader";
import TSOverlays from "./components/hud/TSOverlays";
import useTowerStack from "./hooks/useTowerStack";

export default function TowerStack() {
  const { world, best, scale, boardRef, act, restart } = useTowerStack();

  return (
    <div className="flex w-full max-w-xs flex-col items-center">
      <TSHeader world={world} best={best} />
      <div className="relative w-full">
        <TSStage world={world} scale={scale} boardRef={boardRef} act={act} />
        <TSOverlays world={world} best={best} restart={restart} />
      </div>
      <TSControls />
    </div>
  );
}

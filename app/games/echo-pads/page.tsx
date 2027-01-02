"use client";

import EPBoard from "./components/board/EPBoard";
import EPControls from "./components/hud/EPControls";
import EPHeader from "./components/hud/EPHeader";
import EPOverlays from "./components/hud/EPOverlays";
import useEchoPads from "./hooks/useEchoPads";

export default function EchoPads() {
  const { world, best, scale, boardRef, litPad, start, press, restart } =
    useEchoPads();

  return (
    <div className="flex w-full max-w-xs flex-col items-center">
      <EPHeader world={world} best={best} />
      <div className="relative w-full">
        <EPBoard
          world={world}
          scale={scale}
          boardRef={boardRef}
          litPad={litPad}
          start={start}
          press={press}
        />
        <EPOverlays world={world} best={best} restart={restart} />
      </div>
      <EPControls />
    </div>
  );
}

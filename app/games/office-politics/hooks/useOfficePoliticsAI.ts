import { useCallback, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import useTimeout from "@/app/games/hooks/useTimeout";
import { chooseAiAction, playAiAction } from "../utils/ai";
import type { PoliticsGame } from "../utils/game";
import type {
  Controller,
  Controllers,
  Player,
} from "../interfaces/OfficePoliticsTypes";

const AI_TURN_DELAY_MS = 700;
const DEFAULT_CONTROLLERS: Controllers = { A: "human", B: "human", C: "human" };

// Plays computer-controlled seats after a short pause so people can follow
// each move. Changing the game or the seats cancels a pending computer move.
export default function useOfficePoliticsAI(
  game: PoliticsGame,
  setGame: Dispatch<SetStateAction<PoliticsGame>>,
) {
  const [controllers, setControllers] =
    useState<Controllers>(DEFAULT_CONTROLLERS);
  const isComputerTurn =
    !game.gameOver && controllers[game.currentPlayer] === "computer";

  const playTurn = useCallback(() => {
    const action = chooseAiAction(game);
    if (action)
      setGame((previous) =>
        previous === game ? playAiAction(previous, action) : previous,
      );
  }, [game, setGame]);
  useTimeout(playTurn, AI_TURN_DELAY_MS, isComputerTurn);

  return {
    controllers,
    isComputerTurn,
    setController: (player: Player, controller: Controller) =>
      setControllers((previous) => ({ ...previous, [player]: controller })),
  };
}

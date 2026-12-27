import GameJsonLd from "@/app/games/components/GameJsonLd";
import { gameMetadata } from "@/app/games/utils/seo";
import { PoliticsProvider } from "./context/PoliticsContext";
import OfficePoliticsGame from "./components/game/OfficePoliticsGame";

export const metadata = gameMetadata(
  "/games/office-politics",
  "A three-player strategy game for people or computer opponents. Play as the Boss, Manager, or Staff and compete for control of the office.",
);

export default function OfficePoliticsPage() {
  return (
    <main className="mx-auto w-full h-[calc(100vh-6rem)] max-w-6xl px-4 py-8 sm:px-6">
      <GameJsonLd href="/games/office-politics" />
      <PoliticsProvider>
        <OfficePoliticsGame />
      </PoliticsProvider>
    </main>
  );
}

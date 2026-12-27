import JsonLd from "@/app/components/JsonLd";
import { gameListStructuredData, pageMetadata } from "@/app/utils/seo";
import GamesContent from "./components/GamesContent";
import { games } from "./utils/constants";

export const metadata = pageMetadata({
  title: "Free Browser Mini Games",
  description:
    "Browse Rocky.C's free browser games, from strategy and tower defense to survival and quick timing challenges. Pick one and play, with nothing to download.",
  path: "/games",
});

const GamesPage = () => {
  return (
    <main className="h-[calc(100vh-6rem)] w-full overflow-y-auto bg-cream text-ink">
      <JsonLd data={gameListStructuredData(games)} />
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16">
        <GamesContent />
      </div>
    </main>
  );
};

export default GamesPage;

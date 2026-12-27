import JsonLd from "@/app/components/JsonLd";
import { getGame } from "@/app/games/utils/seo";
import { gameStructuredData } from "@/app/utils/seo";

/** Structured data for one game page, from its games list entry. */
export default function GameJsonLd({ href }: { href: string }) {
  return <JsonLd data={gameStructuredData(getGame(href))} />;
}

import type { ReactNode } from "react";

import GameJsonLd from "@/app/games/components/GameJsonLd";
import { gameMetadata } from "@/app/games/utils/seo";

export const metadata = gameMetadata("/games/stepping-stone");

export default function SteppingStoneLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex h-[calc(100vh-6rem)] w-full select-none flex-col items-center justify-center bg-gradient-to-b from-sky-900 to-slate-950 px-4 py-8 text-white">
      <GameJsonLd href="/games/stepping-stone" />
      {children}
    </div>
  );
}

import type { ReactNode } from "react";

import GameJsonLd from "@/app/games/components/GameJsonLd";
import { gameMetadata } from "@/app/games/utils/seo";

export const metadata = gameMetadata("/games/barebone-td");

export default function BareboneTDLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="w-full h-[calc(100vh-6rem)] bg-gradient-to-b from-slate-950 to-slate-900 text-white flex flex-col items-center justify-center select-none py-8 px-4">
    <GameJsonLd href="/games/barebone-td" />
    {children}
  </div>;
}

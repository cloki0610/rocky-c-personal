import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Rocky.C - Tower Stack",
  description:
    "Drop sliding slabs onto a growing tower. Anything that overhangs is sliced off, so time each drop — land three perfect drops in a row to win some width back.",
};

export default function TowerStackLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex h-[calc(100vh-6rem)] w-full select-none flex-col items-center overflow-y-auto bg-gradient-to-b from-slate-950 to-indigo-950 px-4 py-6 text-white">
      <div className="my-auto flex w-full justify-center">{children}</div>
    </div>
  );
}

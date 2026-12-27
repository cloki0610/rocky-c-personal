import { Fragment, isValidElement, type ReactNode } from "react";
import { ImageResponse } from "next/og";
import { getArtwork } from "@/app/games/components/GameArt";
import { games } from "@/app/games/utils/constants";
import {
  gameSlug,
  shareImageSize,
  siteName,
  siteShareImage,
} from "@/app/utils/seo";

// One share image per game plus one for the site, all drawn at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: siteShareImage },
    ...games.map(({ href }) => ({ slug: gameSlug(href) })),
  ];
}

/** The image renderer cannot draw fragments inside an SVG, so unwrap them. */
const unwrapFragment = (node: ReactNode) =>
  isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment
    ? node.props.children
    : node;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const game = games.find(({ href }) => gameSlug(href) === slug);
  // The site image shows the three newest games in the list.
  const covers = (game ? [game] : games.slice(-3)).map(({ art }) =>
    getArtwork(art),
  );

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#faf7f4",
        color: "#1f1a17",
      }}
    >
      <div style={{ display: "flex", height: 410 }}>
        {covers.map(({ background, art }, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              background,
            }}
          >
            <svg
              width={game ? 600 : 380}
              height={game ? 360 : 228}
              viewBox="0 0 200 120"
            >
              {unwrapFragment(art)}
            </svg>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          padding: "0 64px",
        }}
      >
        <div style={{ fontSize: 80 }}>{game?.name ?? siteName}</div>
        <div style={{ fontSize: 34, color: "#6e5248" }}>
          {game
            ? `Free browser game by ${siteName}`
            : "Free mini-games to play in your browser"}
        </div>
      </div>
    </div>,
    shareImageSize,
  );
}

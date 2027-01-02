import type { GameArtKey } from "@/app/games/interfaces/GamesTypes";

type Artwork = { background: string; art: React.ReactNode };

/** Shown for games that have no illustration of their own yet. */
const defaultArtwork: Artwork = {
  background: "#4a362f",
  art: (
    <>
      <rect x="46" y="32" width="108" height="60" rx="30" fill="#c9b2a8" />
      <path
        d="M76 50 v24 M64 62 h24"
        stroke="#4a362f"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="118" cy="70" r="6" fill="#4a362f" />
      <circle cx="134" cy="54" r="6" fill="#4a362f" />
    </>
  ),
};

/** Decorative cover illustrations for game cards. */
const artwork: Record<GameArtKey, Artwork> = {
  "office-politics": {
    background: "#2f3b52",
    art: (
      <>
        <rect x="20" y="60" width="44" height="44" rx="8" fill="#e9b872" />
        <rect x="78" y="30" width="44" height="74" rx="8" fill="#f2e3c9" />
        <rect x="136" y="72" width="44" height="32" rx="8" fill="#9fb8d8" />
        <circle cx="100" cy="18" r="10" fill="#e9b872" />
      </>
    ),
  },
  "dr-dual": {
    background: "#5b3a57",
    art: (
      <>
        <circle cx="50" cy="66" r="26" fill="#f2c6de" />
        <circle cx="150" cy="66" r="26" fill="#9fd8c8" />
        <path
          d="M78 60 L122 72"
          stroke="#ffe08a"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M92 44 l8 8 l-8 8"
          fill="none"
          stroke="#ffe08a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M108 80 l-8 8 l8 8"
          fill="none"
          stroke="#ffe08a"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  "barebone-td": {
    background: "#34505c",
    art: (
      <>
        <path
          d="M10 92 H76 V38 H190"
          fill="none"
          stroke="#e6d3ae"
          strokeWidth="18"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="92" r="7" fill="#c95b48" />
        <circle cx="56" cy="92" r="7" fill="#c95b48" />
        <rect x="104" y="66" width="34" height="34" rx="8" fill="#9fd8c8" />
        <path
          d="M121 83 L96 62"
          stroke="#f2e3c9"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="121" cy="83" r="8" fill="#f2e3c9" />
      </>
    ),
  },
  "stepping-stone": {
    background: "#2f6472",
    art: (
      <>
        <ellipse cx="36" cy="38" rx="20" ry="11" fill="#d9ccc4" />
        <ellipse cx="36" cy="86" rx="20" ry="11" fill="#7f9ea6" />
        <ellipse cx="100" cy="38" rx="20" ry="11" fill="#7f9ea6" />
        <ellipse cx="100" cy="86" rx="20" ry="11" fill="#d9ccc4" />
        <ellipse cx="164" cy="38" rx="20" ry="11" fill="#d9ccc4" />
        <ellipse cx="164" cy="86" rx="20" ry="11" fill="#d9ccc4" />
        <path
          d="M44 22 Q84 14 98 64"
          fill="none"
          stroke="#ffe08a"
          strokeWidth="3"
          strokeDasharray="4 6"
        />
        <circle cx="100" cy="72" r="9" fill="#e9b872" />
      </>
    ),
  },
  "tower-stack": {
    background: "#6b4a3a",
    art: (
      <>
        <rect x="56" y="96" width="88" height="18" rx="4" fill="#e9b872" />
        <rect x="56" y="74" width="80" height="18" rx="4" fill="#f2e3c9" />
        <rect x="66" y="52" width="70" height="18" rx="4" fill="#9fd8c8" />
        <rect x="104" y="14" width="70" height="18" rx="4" fill="#e98a72" />
        <path
          d="M92 23 H64"
          stroke="#f2e3c9"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 6"
        />
      </>
    ),
  },
  "endless-arena": {
    background: "#3d5a45",
    art: (
      <>
        <circle cx="100" cy="60" r="16" fill="#f2e3c9" />
        <circle cx="40" cy="30" r="9" fill="#e98a72" />
        <circle cx="160" cy="36" r="9" fill="#e98a72" />
        <circle cx="52" cy="96" r="9" fill="#e98a72" />
        <circle cx="156" cy="92" r="12" fill="#c95b48" />
        <circle
          cx="100"
          cy="60"
          r="38"
          fill="none"
          stroke="#f2e3c9"
          strokeWidth="2"
          strokeDasharray="4 6"
        />
      </>
    ),
  },
  "echo-pads": {
    background: "#3b2f5c",
    art: (
      <>
        <rect x="82" y="6" width="36" height="36" rx="8" fill="#9fd8b0" />
        <rect x="124" y="42" width="36" height="36" rx="8" fill="#9fc4e8" />
        <rect x="82" y="78" width="36" height="36" rx="8" fill="#e9b872" />
        <rect x="40" y="42" width="36" height="36" rx="8" fill="#f2f0e6" />
        <circle
          cx="58"
          cy="60"
          r="28"
          fill="none"
          stroke="#f2f0e6"
          strokeWidth="2"
          strokeDasharray="4 6"
        />
        <circle cx="100" cy="60" r="8" fill="#c9b2e8" />
      </>
    ),
  },
};

/** Cover for a game, also drawn on its share image. */
export const getArtwork = (art?: GameArtKey): Artwork =>
  art ? artwork[art] : defaultArtwork;

export default function GameArt({ art }: { art?: GameArtKey }) {
  const { background, art: shapes } = getArtwork(art);
  return (
    <div
      className="flex h-[180px] items-center justify-center"
      style={{ background }}
    >
      <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
        {shapes}
      </svg>
    </div>
  );
}

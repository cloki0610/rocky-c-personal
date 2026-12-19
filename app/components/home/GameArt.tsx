import type { GameArtKey } from "@/app/utils/home";

/** Decorative cover illustrations for featured game cards. */
const artwork: Record<
  GameArtKey,
  { background: string; art: React.ReactNode }
> = {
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
};

export default function GameArt({ art }: { art: GameArtKey }) {
  const { background, art: shapes } = artwork[art];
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

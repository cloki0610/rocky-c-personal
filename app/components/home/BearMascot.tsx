"use client";
import { useEffect, useState } from "react";

const PUPIL_TRAVEL = 5;

type Offset = { x: number; y: number };

/** Rocky the bear; its pupils follow the cursor unless reduced motion is on. */
export default function BearMascot() {
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const track = (event: MouseEvent) => {
      if (reducedMotion.matches) return;
      const axis = (value: number, size: number) =>
        Math.round(
          Math.max(-1, Math.min(1, (value / size) * 2 - 1)) * PUPIL_TRAVEL,
        );
      const x = axis(event.clientX, window.innerWidth);
      const y = axis(event.clientY, window.innerHeight);
      setOffset((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
    };
    const recenter = () => {
      if (reducedMotion.matches) setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("mousemove", track);
    reducedMotion.addEventListener("change", recenter);
    return () => {
      window.removeEventListener("mousemove", track);
      reducedMotion.removeEventListener("change", recenter);
    };
  }, []);

  return (
    <div className="relative flex aspect-square w-[340px] max-w-full items-center justify-center rounded-[40px] bg-sand">
      <svg
        viewBox="0 0 200 200"
        className="h-auto w-[78%]"
        role="img"
        aria-label="Rocky the bear, watching your cursor"
      >
        <circle cx="46" cy="52" r="30" className="fill-bark" />
        <circle cx="154" cy="52" r="30" className="fill-bark" />
        <circle cx="46" cy="52" r="15" className="fill-fur" />
        <circle cx="154" cy="52" r="15" className="fill-fur" />
        <circle cx="100" cy="112" r="78" className="fill-bark" />
        <ellipse cx="100" cy="138" rx="34" ry="26" className="fill-fur" />
        <circle cx="72" cy="100" r="13" fill="#ffffff" />
        <circle cx="128" cy="100" r="13" fill="#ffffff" />
        <g
          className="transition-transform duration-150 ease-out"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
        >
          <circle cx="72" cy="100" r="7" className="fill-ink" />
          <circle cx="128" cy="100" r="7" className="fill-ink" />
        </g>
        <rect
          x="58"
          y="86"
          width="84"
          height="28"
          className="fill-bark origin-center scale-y-0 animate-bear-blink [transform-box:fill-box] motion-reduce:animate-none"
        />
        <ellipse cx="100" cy="128" rx="10" ry="7" className="fill-bark-deep" />
        <path
          d="M90 146 Q100 154 110 146"
          fill="none"
          className="stroke-bark-deep"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute right-[18px] -bottom-3.5 rounded-full border border-[#e0d4cc] bg-white px-3.5 py-2 text-[13px] font-semibold text-muted shadow-[0_4px_12px_rgba(60,40,30,0.08)]">
        psst — I&apos;m watching your cursor
      </span>
    </div>
  );
}

import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  variant?: "pill" | "chip";
};

export default function Tag({ children, variant = "pill" }: TagProps) {
  return (
    <span
      className={
        variant === "pill"
          ? "rounded-full bg-chip px-2.5 py-1 text-xs font-semibold text-muted"
          : "rounded-[10px] bg-sand px-3.5 py-2 text-sm font-semibold text-ink"
      }
    >
      {children}
    </span>
  );
}

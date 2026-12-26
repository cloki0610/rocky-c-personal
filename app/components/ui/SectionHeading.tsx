import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title?: ReactNode;
  size?: "lg" | "md";
  /* use h1 when the heading titles the whole page */
  as?: "h1" | "h2";
};

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 text-[13px] font-semibold tracking-[0.12em] text-bark-dark uppercase">
      {children}
    </p>
  );
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  size = "lg",
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <Eyebrow>{eyebrow}</Eyebrow>
      {title && (
        <Heading
          id={id}
          className={`m-0 font-display font-extrabold tracking-tight ${
            size === "lg"
              ? "text-4xl leading-[1.05] sm:text-[44px]"
              : "text-3xl leading-[1.1] sm:text-4xl"
          }`}
        >
          {title}
        </Heading>
      )}
    </div>
  );
}

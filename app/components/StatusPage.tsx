import type { ReactNode } from "react";

import SectionHeading from "./ui/SectionHeading";

type StatusPageProps = {
  eyebrow: string;
  title: string;
  message: string;
  /* links and buttons that lead the visitor out of the dead end */
  children: ReactNode;
};

/** Full-height message page shared by the not-found and error screens. */
export default function StatusPage({
  eyebrow,
  title,
  message,
  children,
}: StatusPageProps) {
  return (
    <main className="h-[calc(100vh-6rem)] w-full overflow-y-auto bg-cream text-ink">
      <div className="mx-auto flex min-h-full w-full max-w-[1180px] flex-col justify-center gap-6 px-6 py-16">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} />
        <p className="m-0 max-w-[560px] text-lg leading-[1.55] text-muted">
          {message}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">{children}</div>
      </div>
    </main>
  );
}

import type { ReactNode } from "react";
import { Link } from "next-transition-router";

type ButtonVariant = "primary" | "outline" | "light" | "outline-dark";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-bark text-white hover:bg-bark-dark",
  outline: "border-[1.5px] border-ink text-ink hover:bg-sand",
  light: "bg-fur text-ink hover:bg-sand",
  "outline-dark":
    "border-[1.5px] border-muted text-cream hover:border-fur hover:bg-white/5",
};

/* shared by ButtonLink and real <button> elements */
export const buttonClass = (variant: ButtonVariant = "primary") =>
  `inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bark ${variants[variant]}`;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: ButtonLinkProps) {
  const className = buttonClass(variant);

  if (external) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

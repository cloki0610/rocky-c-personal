import type { ComponentType } from "react";

import ButtonLink from "@/app/components/ui/ButtonLink";
import { EmailIcon, GitHubIcon, InstagramIcon } from "@/app/components/icons";
import { contacts } from "@/app/about/utils/constants";

const contactIcons: Record<string, ComponentType> = {
  Email: EmailIcon,
  GitHub: GitHubIcon,
  Instagram: InstagramIcon,
};

export default function ContactSection() {
  return (
    <footer aria-labelledby="contact-heading" className="bg-ink text-cream">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-6 pt-18 pb-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2
              id="contact-heading"
              className="m-0 font-display text-4xl leading-[1.05] font-extrabold sm:text-[44px]"
            >
              Have a weird idea?
            </h2>
            <p className="m-0 text-[17px] text-[#d9ccc4]">
              Share it, ask about a project, or just say hello.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {contacts.map(({ label, href }, i) => {
              const Icon = contactIcons[label];
              return (
                <ButtonLink
                  key={label}
                  href={href}
                  external
                  variant={i === 0 ? "light" : "outline-dark"}
                >
                  {Icon && <Icon />}
                  {label}
                </ButtonLink>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#3a322e] pt-6 text-sm text-[#b8a9a0]">
          <span>© {new Date().getFullYear()} Rocky.C</span>
        </div>
      </div>
    </footer>
  );
}

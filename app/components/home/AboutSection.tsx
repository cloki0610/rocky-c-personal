import { Link } from "next-transition-router";

import SectionHeading from "@/app/components/ui/SectionHeading";
import Tag from "@/app/components/ui/Tag";
import { skills } from "@/app/about/utils/constants";
import { timeline } from "@/app/utils/home";
import TimelineCard from "./TimelineCard";

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto flex max-w-[1180px] flex-wrap gap-8 px-6 py-20"
    >
      <TimelineCard title="Currently tinkering on" entries={timeline} />
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] py-2">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Learning by building."
          size="md"
        />
        <p className="m-0 text-[17px] leading-relaxed text-muted">
          I&apos;m a software engineer who likes finding out how things work and
          what I can build next. I turn ideas into small interactive things, and
          learn something new each time.
        </p>
        <ul
          aria-label="Skills"
          className="m-0 flex list-none flex-wrap gap-2 p-0"
        >
          {skills.map((skill) => (
            <li key={skill}>
              <Tag variant="chip">{skill}</Tag>
            </li>
          ))}
        </ul>
        <Link
          href="/about"
          className="inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-bark-dark hover:text-bark-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bark"
        >
          More about me →
        </Link>
      </div>
    </section>
  );
}

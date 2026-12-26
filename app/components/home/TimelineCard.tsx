import { Eyebrow } from "@/app/components/ui/SectionHeading";
import type { TimelineEntry } from "@/app/utils/updateLog";

type TimelineCardProps = {
  title: string;
  entries: TimelineEntry[];
};

export default function TimelineCard({ title, entries }: TimelineCardProps) {
  return (
    <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] rounded-[20px] border border-line bg-white p-6 sm:p-8">
      <Eyebrow>{title}</Eyebrow>
      <ol className="m-0 flex list-none flex-col p-0">
        {entries.map(({ when, what }) => (
          <li
            key={`${when}-${what}`}
            className="flex gap-4 border-b border-[#efe6df] py-3.5 last:border-b-0"
          >
            <span className="flex-[0_0_72px] text-[13px] leading-6 font-semibold text-bark-dark">
              {when}
            </span>
            <span className="text-base leading-normal">{what}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

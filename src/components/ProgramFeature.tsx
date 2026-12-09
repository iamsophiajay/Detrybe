import Link from "next/link";
import type { Program } from "@/content/programs";
import { Prices } from "./ProgramCard";
import { btnOutline, btnPrimary, card, chip } from "./ui";

/** Full program block for the programs page. */
export function ProgramFeature({ program }: { program: Program }) {
  const facts = [
    ["Duration", program.duration],
    ["Classes", program.schedule],
    ["Format", program.format],
    ["Start", program.start],
  ];
  return (
    <article className={`${card} grid overflow-hidden md:grid-cols-2`}>
      <div className="flex flex-col gap-3 p-5 md:p-8">
        <span className={`${chip} self-start bg-chip text-plum`}>{program.part} · with {program.tutor}</span>
        <h2 className="text-2xl leading-tight md:text-[30px]">{program.name}</h2>
        <p className="text-[15px] leading-relaxed text-[#3E3650] md:text-base">{program.summary}</p>
        <dl className="grid grid-cols-2 gap-2">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-line p-2.5">
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="text-sm font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Prices program={program} />
        <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
          <Link href={`/apply?program=${program.slug}`} className={btnPrimary}>
            Apply now
          </Link>
          <Link href={`/programs/${program.slug}`} className={btnOutline}>
            See full details
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-line bg-mist p-5 md:border-l md:border-t-0 md:p-8">
        <h3 className="text-lg">What you’ll learn</h3>
        <ol className="flex flex-col gap-2.5">
          {program.modules.map((m, i) => (
            <li key={m} className="flex items-start gap-2.5 text-[15px] leading-snug">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-purple text-[13px] font-bold text-white">{i + 1}</span>
              <span className="pt-0.5">{m}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

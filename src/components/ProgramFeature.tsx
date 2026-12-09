import Image from "next/image";
import Link from "next/link";
import { categoryStyle, type Program } from "@/content/programs";
import { CheckIcon } from "./icons";
import { btnOutline, btnPrimary, card, chip } from "./ui";

/** Large program block for the home and programs pages. */
export function ProgramFeature({ program }: { program: Program }) {
  const facts = [
    ["Duration", program.duration],
    ["Classes", program.schedule],
    ["Format", program.format],
    ["Start", program.nextCohort],
  ];
  return (
    <article className={`${card} grid overflow-hidden md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]`}>
      {program.image && (
        <Image
          src={program.image.src}
          alt={program.image.alt}
          width={program.image.width}
          height={program.image.height}
          className="h-full w-full object-cover"
          sizes="(min-width: 768px) 45vw, 100vw"
        />
      )}
      <div className="flex flex-col gap-3 p-5 md:p-8">
        <span className={`${chip} self-start ${categoryStyle[program.category]}`}>{program.category}</span>
        <h3 className="text-2xl md:text-[32px]">{program.name}</h3>
        <p className="text-[15px] leading-relaxed text-[#3E3650] md:text-lg">{program.summary}</p>
        <dl className="grid grid-cols-2 gap-2.5">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-tint p-3">
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="text-sm font-semibold md:text-[15px]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-1 font-semibold text-plum">By the end you’ll be able to:</p>
        <ul className="flex flex-col gap-2">
          {program.outcomes.map((o) => (
            <li key={o} className="flex gap-2.5 text-[15px] leading-snug">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-purple" />
              {o}
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
          <Link href={`/apply?program=${program.slug}`} className={btnPrimary}>
            Apply now
          </Link>
          <Link href={`/programs/${program.slug}`} className={btnOutline}>
            See the full course outline
          </Link>
        </div>
      </div>
    </article>
  );
}

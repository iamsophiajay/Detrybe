import Link from "next/link";
import { coachingPlans, type CoachingPlan, type Program } from "@/content/programs";
import { formatNaira } from "@/content/site";
import { CheckIcon } from "./icons";
import { btnOutline, btnPrimary, card, chip } from "./ui";

/** Text-only program card for the home page. */
export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className={`${card} flex flex-col gap-3 p-5 md:p-6`}>
      <span className={`${chip} self-start bg-chip text-plum`}>{program.part}</span>
      <h3 className="text-xl leading-snug md:text-[22px]">{program.name}</h3>
      <p className="text-[15px] leading-relaxed text-[#3E3650]">{program.summary}</p>
      <p className="text-sm text-muted">
        {program.duration} · {program.format} · {program.schedule}
      </p>
      <ul className="flex flex-col gap-1.5 border-t border-line pt-3">
        {program.modules.map((m) => (
          <li key={m} className="flex gap-2 text-sm leading-snug">
            <CheckIcon className="mt-px size-4 shrink-0 text-purple" />
            {m}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-2 pt-1">
        <Prices program={program} />
        <Link href={`/apply?program=${program.slug}`} className={btnPrimary}>
          Apply now
        </Link>
        <Link href={`/programs/${program.slug}`} className={`${btnOutline} h-11`}>
          See details
          <span className="sr-only">: {program.name}</span>
        </Link>
      </div>
    </article>
  );
}

/** The two coaching prices side by side. */
export function Prices({ program }: { program: Program }) {
  return (
    <dl className="grid grid-cols-2 gap-2 md:max-w-md">
      {(Object.keys(coachingPlans) as CoachingPlan[]).map((plan) => (
        <div key={plan} className="rounded-xl bg-tint p-3">
          <dt className="text-xs text-muted">{coachingPlans[plan].label}</dt>
          <dd className="text-lg font-semibold text-plum">{formatNaira(program.prices[plan])}</dd>
        </div>
      ))}
    </dl>
  );
}

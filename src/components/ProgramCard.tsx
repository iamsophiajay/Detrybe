import Link from "next/link";
import { categoryStyle, type Program } from "@/content/programs";
import { formatNaira } from "@/content/site";
import { card, chip } from "./ui";

export function ProgramCard({ program, withImage = false }: { program: Program; withImage?: boolean }) {
  const tint = categoryStyle[program.category];
  return (
    <article className={`${card} flex flex-col overflow-hidden`}>
      {withImage && (
        <div className={`hidden h-40 items-center md:flex justify-center text-sm ${tint}`} aria-hidden="true">
          {program.category}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1.5 p-4 md:p-5">
        <span className={`${chip} self-start ${tint}`}>{program.category}</span>
        <h3 className="text-lg text-ink md:text-xl">{program.name}</h3>
        <p className="text-sm text-muted">
          {program.duration} · {program.format} · Next cohort {program.nextCohort}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-semibold text-plum">{program.fee ? formatNaira(program.fee) : "Fee coming soon"}</span>
          <Link href={`/programs/${program.slug}`} className="text-[15px] font-semibold text-purple hover:text-plum">
            View program <span aria-hidden="true">→</span>
            <span className="sr-only">: {program.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

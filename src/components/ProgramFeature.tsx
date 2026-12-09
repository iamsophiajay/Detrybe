import Image from "next/image";
import Link from "next/link";
import type { Program } from "@/content/programs";
import { Prices } from "./ProgramCard";
import { btnOutline, btnPrimary, card, chip } from "./ui";

/** Program block with its flyer beside it, for the programs page. */
export function ProgramFeature({ program, flip = false }: { program: Program; flip?: boolean }) {
  const facts = [
    ["Duration", program.duration],
    ["Classes", program.schedule],
    ["Format", program.format],
    ["Start", program.start],
  ];
  return (
    <article className={`${card} grid overflow-hidden md:grid-cols-2`}>
      {/* The flyer fills its half of the box; the dark blue matches the flyer's background */}
      <div className={`flex items-center justify-center bg-[#16357a] ${flip ? "md:order-2" : ""}`}>
        <Image
          src={program.image.src}
          alt={program.image.alt}
          width={program.image.width}
          height={program.image.height}
          className="h-auto w-full"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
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
    </article>
  );
}

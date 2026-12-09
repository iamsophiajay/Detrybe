import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckIcon } from "@/components/icons";
import { btnPrimary, chip, container } from "@/components/ui";
import { categoryStyle, getProgram, programs } from "@/content/programs";
import { formatNaira } from "@/content/site";
import mentoring from "../../../../public/images/mentoring.jpg";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const program = getProgram(slug);
  return program ? { title: program.name, description: program.summary } : {};
}

const audience = [
  "Women aged 18–30 starting out in tech",
  "Anyone who wants skills that earn an income",
  "You want mentors and a community behind you",
];

export default async function ProgramPage(props: PageProps<"/programs/[slug]">) {
  const { slug } = await props.params;
  const program = getProgram(slug);
  if (!program) notFound();

  const facts = [
    ["Duration", program.duration],
    ["Classes", program.schedule],
    ["Format", program.format],
    ["Start", program.nextCohort],
  ];

  return (
    <>
      <div className={`${container} py-3`}>
        <Link href="/programs" className="inline-flex items-center gap-1 text-sm font-semibold text-purple hover:text-plum">
          <ArrowLeft className="size-4" /> All programs
        </Link>
      </div>

      <section className={`${container} grid gap-8 pb-28 md:grid-cols-2 md:gap-12 md:pb-20`}>
        {program.image ? (
          <Image src={program.image.src} alt={program.image.alt} width={program.image.width} height={program.image.height} className="w-full rounded-2xl md:rounded-3xl" preload sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <Image src={mentoring} alt="Women in a mentoring session" className="-mx-5 h-[180px] w-[calc(100%+2.5rem)] max-w-none object-cover md:mx-0 md:h-full md:max-h-[460px] md:w-full md:rounded-3xl" preload sizes="(min-width: 768px) 50vw, 100vw" />
        )}

        <div className="flex flex-col gap-3">
          <span className={`${chip} self-start ${categoryStyle[program.category]}`}>{program.category}</span>
          <h1 className="text-[26px] leading-tight md:text-[40px]">{program.name}</h1>
          <p className="text-[15px] leading-relaxed text-[#3E3650] md:text-lg">{program.summary}</p>
          <dl className="mt-1 grid grid-cols-2 gap-2.5">
            {facts.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-tint p-3">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 font-semibold text-plum">By the end you’ll be able to:</p>
          <ul className="flex flex-col gap-2">
            {program.outcomes.map((o) => (
              <li key={o} className="flex gap-2.5 text-[15px] leading-snug">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-purple" />
                {o}
              </li>
            ))}
          </ul>
          <div className="mt-3 hidden items-center gap-4 md:flex">
            <Link href={`/apply?program=${program.slug}`} className={btnPrimary}>
              Apply for this program
            </Link>
            <span className="text-muted">{program.fee ? `Fee: ${formatNaira(program.fee)}` : program.nextCohort}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-[19px] md:text-2xl">Course outline</h2>
          <ol className="flex flex-col gap-2">
            {program.modules.map((m, i) => (
              <li key={m} className="flex items-start gap-2.5 text-[15px] leading-snug">
                <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-purple text-[13px] font-bold text-white">{i + 1}</span>
                {m}
              </li>
            ))}
          </ol>
          <h2 className="mt-4 text-[19px] md:text-2xl">Who it’s for</h2>
          <ul className="flex flex-col gap-2">
            {audience.map((a) => (
              <li key={a} className="flex gap-2.5 text-[15px]">
                <CheckIcon className="size-5 shrink-0 text-purple" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h2 className="text-[19px] md:text-2xl">Questions</h2>
          {program.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-line bg-white px-3.5 open:bg-[#FAF9FF]">
              <summary className="flex h-12 cursor-pointer list-none items-center justify-between text-[15px]">
                {f.q}
                <span aria-hidden="true" className="text-xl text-purple group-open:rotate-45">+</span>
              </summary>
              <p className="pb-3 text-sm leading-relaxed text-[#3E3650]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Pinned apply bar on phones */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-[#EEE9F7] bg-white px-4 py-3 pr-20 md:hidden">
        <div className="flex-1">
          <p className="text-xs text-muted">{program.duration} · {program.format}</p>
          <p className="font-semibold text-plum">{program.fee ? formatNaira(program.fee) : program.nextCohort}</p>
        </div>
        <Link href={`/apply?program=${program.slug}`} className={btnPrimary}>
          Apply
        </Link>
      </div>
    </>
  );
}

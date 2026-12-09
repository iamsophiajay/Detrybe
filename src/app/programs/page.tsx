import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProgramFeature } from "@/components/ProgramFeature";
import { container } from "@/components/ui";
import { programs } from "@/content/programs";

export const metadata: Metadata = {
  title: "Programs",
  description: "Master VA with Dera: online virtual assistant training in three parts, with general or personal coaching.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageIntro
        title="Programs"
        lead="Master VA with Dera, in three parts. Each runs online for 8 weeks, on Fridays, Saturdays and Sundays, and you start as soon as you register."
      />
      <section className={`${container} flex flex-col gap-6 py-8 md:gap-10 md:py-14`}>
        {programs.map((p, i) => (
          <ProgramFeature key={p.slug} program={p} flip={i % 2 === 1} />
        ))}
      </section>
    </>
  );
}

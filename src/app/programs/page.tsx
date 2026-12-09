import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProgramFeature } from "@/components/ProgramFeature";
import { programs } from "@/content/programs";
import { ProgramsList } from "./ProgramsList";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Programs",
  description: "Practical digital and soft-skills training, plus coaching and mentorship, for young women.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageIntro title="Programs" lead="Practical training plus coaching, so you leave with skills and confidence." />
      <section className={`${container} py-8 md:py-14`}>
        {/* One program: show it in full. Several: show the filterable list. */}
        {programs.length > 1 ? <ProgramsList /> : programs.map((p) => <ProgramFeature key={p.slug} program={p} />)}
      </section>
    </>
  );
}

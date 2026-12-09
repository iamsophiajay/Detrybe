import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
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
        <ProgramsList />
      </section>
    </>
  );
}

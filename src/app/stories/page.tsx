import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { QuoteCard } from "@/components/QuoteCard";
import { btnOutline, card, container } from "@/components/ui";
import { stories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Success stories",
  description: "Stories from De’trybe Academy graduates: from silence to voice.",
};

export default function StoriesPage() {
  return (
    <>
      <PageIntro title="Success stories" lead="From silence to voice: what changed for women who joined the tribe." />
      <section className={`${container} flex flex-col gap-5 py-8 md:gap-8 md:py-14`}>
        {/* TO DO: swap this box for a graduate video embed when one is ready */}
        <div className="flex h-[170px] items-center justify-center rounded-2xl bg-chip text-sm text-plum md:h-[360px]">Graduate video coming soon</div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {stories.map((s, i) => (
            <QuoteCard key={i} story={s} tone={i % 2 ? "pink" : "purple"} />
          ))}
        </div>
        <div className={`${card} flex flex-col gap-2 p-5 md:flex-row md:items-center md:justify-between md:p-7`}>
          <div>
            <h2 className="text-lg md:text-2xl">Sponsor a woman’s journey</h2>
            <p className="text-sm text-muted md:text-base">For companies and NGOs.</p>
          </div>
          <Link href="/contact?topic=partner" className={`${btnOutline} self-start md:self-auto`}>
            Partner with us
          </Link>
        </div>
      </section>
    </>
  );
}

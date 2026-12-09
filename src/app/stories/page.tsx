import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { QuoteCard } from "@/components/QuoteCard";
import { btnOutline, card, container } from "@/components/ui";
import { stories, wins } from "@/content/stories";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Success stories",
  description: "Stories from De’trybe Academy graduates: from silence to voice.",
};

export default function StoriesPage() {
  return (
    <>
      <PageIntro title="Success stories" lead="From silence to voice: what changed for women who joined the tribe." />
      <section className={`${container} flex flex-col gap-5 py-8 md:gap-8 md:py-14`}>
        {stories.length === 0 && <p className="rounded-2xl bg-tint p-5 text-plum">Graduate stories are coming soon.</p>}
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {stories.map((s, i) => (
            <QuoteCard key={i} story={s} tone={i % 2 ? "pink" : "purple"} />
          ))}
        </div>
        {wins.length > 0 && (
          <div className="rounded-2xl bg-plum p-5 text-white md:p-8">
            <h2 className="text-xl text-white md:text-2xl">Student wins</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {wins.map((w) => (
                <li key={w.text} className="flex gap-3 text-[15px] md:text-base">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-sky" />
                  <span>
                    <strong>{w.name}:</strong> {w.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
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

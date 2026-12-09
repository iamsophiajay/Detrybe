import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { PageIntro } from "@/components/PageIntro";
import { QuoteCard } from "@/components/QuoteCard";
import { btnOutline, btnPrimary, card, container } from "@/components/ui";
import { proofShots, stories, videos, wins } from "@/content/stories";

export const metadata: Metadata = {
  title: "Success stories",
  description: "Hear from De’trybe Academy students in their own words: videos, messages and the jobs they landed.",
};

export default function StoriesPage() {
  return (
    <>
      <PageIntro title="Success stories" lead="From silence to voice: hear from the women who joined the tribe, in their own words." />

      {/* Video testimonials */}
      {videos.length > 0 && (
        <section className={`${container} flex flex-col gap-4 py-8 md:gap-6 md:py-14`}>
          <h2 className="text-[22px] md:text-[32px]">In their own words</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <figure key={v.src} className={`${card} overflow-hidden`}>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={v.poster}
                  className="aspect-[9/16] w-full bg-night object-contain"
                  aria-label={`Video testimonial from ${v.name}`}
                >
                  <source src={v.src} type="video/mp4" />
                </video>
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <span className="font-semibold text-plum">{v.name}</span>
                  <span className="rounded-md bg-chip px-2 py-0.5 text-xs font-bold text-plum">{v.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="bg-mist">
        <div className={`${container} flex flex-col gap-5 py-8 md:gap-8 md:py-14`}>
          {/* Student wins */}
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

          {/* Written messages */}
          {stories.length > 0 && (
            <>
              <h2 className="text-[22px] md:text-[32px]">What students say</h2>
              <div className="grid gap-4 md:grid-cols-3 md:gap-6">
                {stories.map((s, i) => (
                  <QuoteCard key={i} story={s} tone={i % 2 ? "pink" : "purple"} />
                ))}
              </div>
            </>
          )}

          {/* Screenshots of real messages and offers */}
          {proofShots.length > 0 && (
            <>
              <h2 className="mt-2 text-[22px] md:text-[32px]">The receipts</h2>
              <p className="-mt-2 text-[15px] text-muted">Real messages and offers our students shared with us.</p>
              <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
                {proofShots.map((p) => (
                  <figure key={p.src} className="mb-3 break-inside-avoid overflow-hidden rounded-xl border border-line bg-white md:mb-4">
                    <a href={p.src} target="_blank" rel="noopener" aria-label={`Open full size: ${p.alt}`}>
                      <Image src={p.src} alt={p.alt} width={p.width} height={p.height} className="w-full" sizes="(min-width: 768px) 25vw, 50vw" />
                    </a>
                    <figcaption className="px-3 py-2 text-[13px] font-semibold text-plum">{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className={`${container} flex flex-col gap-4 py-8 md:flex-row md:py-14`}>
        <div className="flex flex-1 flex-col gap-3 rounded-2xl bg-tint p-5 md:p-7">
          <h2 className="text-lg md:text-2xl">Ready to write your own story?</h2>
          <Link href="/apply" className={`${btnPrimary} self-start`}>
            Apply now
          </Link>
        </div>
        <div className={`${card} flex flex-1 flex-col gap-3 p-5 md:p-7`}>
          <h2 className="text-lg md:text-2xl">Sponsor a woman’s journey</h2>
          <p className="-mt-1 text-sm text-muted md:text-base">For companies and NGOs.</p>
          <Link href="/contact?topic=partner" className={`${btnOutline} self-start`}>
            Partner with us
          </Link>
        </div>
      </section>
    </>
  );
}

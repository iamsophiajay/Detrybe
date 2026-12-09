import Image from "next/image";
import Link from "next/link";
import { CircleIcon, NetworkPattern, PeopleIcon, ScreenIcon } from "@/components/icons";
import { ProgramCard } from "@/components/ProgramCard";
import { QuoteCard } from "@/components/QuoteCard";
import { btnOutline, btnPrimary, btnWhatsApp, card, chip, container } from "@/components/ui";
import { programs } from "@/content/programs";
import { site, whatsappLink } from "@/content/site";
import { stories, videos } from "@/content/stories";
import { values } from "@/content/values";
import hero from "../../public/images/hero-laptop.jpg";

const offers = [
  { title: "Digital skills training", text: "Hands-on courses that build income-generating digital and soft skills.", Icon: ScreenIcon, tint: "bg-chip text-purple" },
  { title: "Coaching & mentorship", text: "Guidance and emotional tools to rebuild confidence and find your voice.", Icon: PeopleIcon, tint: "bg-blush text-blush-ink" },
  { title: "Community", text: "A circle of like-minded women who grow together and lift each other.", Icon: CircleIcon, tint: "bg-sky-tint text-sky-ink" },
];


const steps = [
  { title: "Choose a program", text: "See what you’ll learn and when classes run." },
  { title: "Apply in minutes", text: "A short form, CV link optional." },
  { title: "We confirm your place", text: "We reply on WhatsApp or email with next steps." },
  { title: "Start right away", text: "No waiting for a start date: begin when you register." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist">
        <div className="md:hidden">
          <Image src={hero} alt="Three young women smiling at a laptop" className="h-[210px] w-full object-cover" preload sizes="100vw" />
        </div>
        <div className={`${container} flex flex-wrap items-center gap-14 py-6 md:py-[72px]`}>
          <div className="flex flex-[1_1_440px] flex-col gap-4 md:gap-5">
            <span className={`${chip} self-start bg-chip text-plum md:px-3 md:py-1 md:text-sm`}>De’trybe Academy<span className="hidden md:inline"> · for young women in tech</span></span>
            <h1 className="text-[28px] leading-[1.15] md:text-[56px] md:leading-[1.08]">Find your voice. Build your future in tech.</h1>
            <p className="max-w-[520px] text-[15px] leading-relaxed text-[#3E3650] md:text-xl">
              Coaching, mentorship, community and practical digital skills, so you can earn, grow and thrive, whatever your background.
            </p>
            <div className="mt-1 flex flex-col gap-2.5 sm:flex-row md:mt-2 md:gap-3">
              <Link href="/apply" className={`${btnPrimary} md:h-[54px] md:px-7 md:text-[17px]`}>
                Apply now <span aria-hidden="true">→</span>
              </Link>
              <Link href="/programs" className={`${btnOutline} md:h-[54px] md:px-7 md:text-[17px]`}>
                View programs
              </Link>
            </div>
            <a href={site.instagramUrl} className="flex items-center gap-2.5 self-start text-sm text-muted hover:text-purple md:text-base">
              <span className="size-2 rounded-full bg-sky md:size-2.5" aria-hidden="true" />
              Join our community on Instagram {site.instagramHandle}
            </a>
          </div>
          <div className="relative hidden flex-[1_1_420px] md:block">
            <Image src={hero} alt="Three young women smiling at a laptop" className="h-[420px] w-full rounded-3xl object-cover" preload sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="absolute -bottom-6 -left-5 max-w-[260px] rounded-2xl bg-plum px-5 py-4 text-white">
              <span aria-hidden="true" className="text-4xl font-semibold leading-[0.5] text-lavender">“</span>
              <p className="mt-1 text-[15px] leading-snug">The right community to write your path.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className={`${container} flex flex-col gap-4 py-10 md:gap-8 md:pb-[72px] md:pt-[88px]`}>
        <h2 className="text-[22px] md:text-[38px]">What we offer</h2>
        <div className="grid gap-3 md:grid-cols-3 md:gap-6">
          {offers.map(({ title, text, Icon, tint }) => (
            <div key={title} className={`${card} flex gap-3 p-3.5 md:flex-col md:p-7`}>
              <div className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] md:size-[52px] md:rounded-[14px] ${tint}`}>
                <Icon className="size-5 md:size-[26px]" />
              </div>
              <div>
                <h3 className="text-base text-ink md:text-[22px]">{title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted md:mt-3 md:text-base md:leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="bg-mist">
        <div className={`${container} flex flex-col gap-4 py-10 md:gap-8 md:py-[72px]`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[22px] md:text-[38px]">Our programs</h2>
            {programs.length > 1 && (
              <Link href="/programs" className="font-semibold text-purple hover:text-plum md:text-[17px]">
                See all programs <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {programs.map((p) => (
              <ProgramCard key={p.slug} program={p} />
            ))}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className={`${container} flex flex-col gap-5 py-10 md:gap-8 md:py-[72px]`}>
        <h2 className="text-[22px] md:text-[38px]">How to join</h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2.5">
              <span className="flex size-12 items-center justify-center rounded-full bg-plum text-xl font-semibold text-white">{i + 1}</span>
              <span className="text-lg font-semibold">{s.title}</span>
              <span className="text-[15px] text-muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Core values */}
      <section className="relative overflow-hidden bg-plum text-white">
        <NetworkPattern className="pointer-events-none absolute right-0 top-0 w-[220px] opacity-30 md:w-[420px]" />
        <div className={`${container} relative flex flex-wrap gap-8 py-12 md:gap-12 md:py-20`}>
          <div className="flex flex-[1_1_380px] flex-col gap-4">
            <p className="text-sm font-bold tracking-wider text-lavender">OUR CORE</p>
            <h2 className="text-[26px] leading-tight text-white md:text-[40px]">More than a bootcamp. A family that stands the test of time.</h2>
          </div>
          <div className="grid flex-[1_1_420px] gap-4 sm:grid-cols-3 md:gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-lavender/35 p-5 md:p-6">
                <p className="text-xl font-semibold md:text-[22px]">{v.title}</p>
                <p className="mt-2 text-[15px] text-[#E2DCF5]">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story: shows once stories are added in src/content/stories.ts */}
      {stories[0] && (
      <section className={`${container} flex flex-wrap items-center gap-8 py-12 md:gap-12 md:py-20`}>
        {videos[0] && (
          <figure className="mx-auto w-full max-w-[320px] shrink-0 overflow-hidden rounded-3xl bg-night">
            <video controls playsInline preload="none" poster={videos[0].poster} className="aspect-[9/16] w-full object-contain" aria-label={`Video testimonial from ${videos[0].name}`}>
              <source src={videos[0].src} type="video/mp4" />
            </video>
            <figcaption className="px-4 py-3 text-sm font-semibold text-white">{videos[0].name} · {videos[0].label}</figcaption>
          </figure>
        )}
        <div className="flex flex-[1_1_420px] flex-col gap-4">
          <h2 className="text-[22px] md:text-[38px]">From silence to voice</h2>
          <QuoteCard story={stories[0]} large />
          <Link href="/stories" className="font-semibold text-purple hover:text-plum md:text-[17px]">
            Read more success stories <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      )}

      {/* Partner + join */}
      <section className="bg-mist">
        <div className={`${container} flex flex-wrap gap-6 py-12 md:py-16`}>
          <div className={`${card} flex flex-[1_1_420px] flex-col gap-3 rounded-[20px] p-6 md:p-8`}>
            <h2 className="text-[22px] md:text-[26px]">Partner with us</h2>
            <p className="leading-relaxed text-muted">Companies and NGOs: sponsor a cohort, hire our graduates or run a session.</p>
            <Link href="/contact?topic=partner" className={`${btnOutline} self-start`}>
              Become a partner
            </Link>
          </div>
          <div className={`${card} flex flex-[1_1_420px] flex-col gap-3 rounded-[20px] p-6 md:p-8`}>
            <h2 className="text-[22px] md:text-[26px]">Join the tribe</h2>
            <p className="leading-relaxed text-muted">Tips, new classes and events. Follow us on Instagram or chat with us on WhatsApp.</p>
            <div className="flex flex-wrap gap-2.5">
              <a href={site.instagramUrl} className={btnOutline}>
                Follow {site.instagramHandle}
              </a>
              <a href={whatsappLink()} className={btnWhatsApp}>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

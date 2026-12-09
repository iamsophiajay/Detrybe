import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NetworkPattern } from "@/components/icons";
import { btnPrimary, card, container } from "@/components/ui";
import { values } from "@/content/values";
import mentoring from "../../../public/images/mentoring.jpg";

export const metadata: Metadata = {
  title: "About us",
  description: "De’trybe Academy helps young women build skills, confidence and income through coaching, mentorship and community.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-plum text-white">
        <NetworkPattern className="pointer-events-none absolute right-0 top-0 w-[200px] opacity-30 md:w-[420px]" />
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-5 py-10 md:px-8 md:py-20">
          <p className="text-sm font-bold tracking-wider text-lavender">ABOUT DE’TRYBE</p>
          <h1 className="max-w-3xl text-[26px] leading-tight text-white md:text-5xl">From obscurity into influence.</h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#E2DCF5] md:text-lg">
            De’trybe Academy is the education arm of De’trybe, a tech hub helping young women build skills, confidence and income.
          </p>
        </div>
      </section>

      <section className={`${container} grid gap-4 py-8 md:grid-cols-2 md:gap-6 md:py-16`}>
        <div className={`${card} p-5 md:p-7`}>
          <h2 className="text-lg md:text-2xl">Our vision</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3E3650] md:text-base">
            To raise a generation of emotionally grounded, financially empowered young women who grow from obscurity into influence,
            owning their voice, their space and their future in tech.
          </p>
        </div>
        <div className={`${card} p-5 md:p-7`}>
          <h2 className="text-lg md:text-2xl">Our mission</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3E3650] md:text-base">
            To provide transformative education, mentorship and community support that equips young women with the digital, life and
            emotional skills they need to become confident contributors in the marketplace and in life.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-tint p-4 md:col-span-2 md:p-6">
          <Image src="/images/logo-icon.png" alt="" width={128} height={128} className="size-10 shrink-0 md:size-14" />
          <p className="text-[15px] leading-snug text-[#2A2140] md:text-lg">
            <strong>De’</strong> stands for Dexterity: devotion and discipline, with empathy at the core.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className={`${container} flex flex-wrap items-center gap-8 py-10 md:gap-12 md:py-16`}>
          <div className="flex flex-[1_1_380px] flex-col gap-4">
            <h2 className="text-[22px] md:text-[34px]">Our core</h2>
            <ul className="flex flex-col gap-3">
              {values.map((v) => (
                <li key={v.title} className={`${card} p-4 md:p-5`}>
                  <p className="text-lg font-semibold text-plum">{v.title}</p>
                  <p className="text-[15px] text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/apply" className={`${btnPrimary} mt-2 self-start`}>
              Apply now
            </Link>
          </div>
          <Image src={mentoring} alt="Women in a mentoring session" className="h-[260px] min-w-0 flex-[1_1_380px] rounded-3xl object-cover md:h-[380px]" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>
    </>
  );
}

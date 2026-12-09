import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { btnWhatsApp } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about De’trybe Academy programs, fees and classes.",
};

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Questions" lead="Quick answers about applying, fees and classes." />
      <section className="mx-auto flex w-full max-w-[760px] flex-col gap-2 px-5 py-8 md:py-14">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group rounded-xl border border-line bg-white px-3.5 open:border-[1.5px] open:border-purple open:bg-[#FAF9FF]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-[15px] group-open:font-semibold md:text-base">
              {f.q}
              <span aria-hidden="true" className="text-xl text-purple group-open:rotate-45">+</span>
            </summary>
            <p className="pb-3 text-sm leading-relaxed text-[#3E3650] md:text-[15px]">{f.a}</p>
          </details>
        ))}
        <div className="mt-4 flex flex-col gap-2.5 rounded-2xl bg-tint p-4 md:flex-row md:items-center md:justify-between md:p-6">
          <p className="font-semibold">Still have a question?</p>
          <a href={whatsappLink()} className={`${btnWhatsApp} h-11`}>
            Ask us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

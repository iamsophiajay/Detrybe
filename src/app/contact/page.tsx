import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { site, whatsappLink } from "@/content/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to De’trybe Academy on WhatsApp, Instagram or by message.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Talk to us" lead="Questions about a program, or want to partner with us? We’d love to hear from you." />
      <section className="mx-auto grid w-full max-w-[1000px] gap-6 px-5 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10 md:py-14">
        <div className="grid grid-cols-2 gap-2.5 self-start md:grid-cols-1 md:gap-3">
          <a href={whatsappLink()} className="flex flex-col gap-1 rounded-xl bg-[#E8F6EE] p-3 text-[#14532D] md:p-5">
            <span className="font-semibold">WhatsApp</span>
            <span className="text-[13px]">{site.phoneDisplay}</span>
          </a>
          <a href={site.instagramUrl} className="flex flex-col gap-1 rounded-xl bg-[#FFF0F7] p-3 text-[#7A1048] md:p-5">
            <span className="font-semibold">Instagram</span>
            <span className="text-[13px]">{site.instagramHandle}</span>
          </a>
          <a href={`tel:+${site.whatsappNumber}`} className="flex flex-col gap-1 rounded-xl bg-tint p-3 text-plum md:p-5">
            <span className="font-semibold">Call us</span>
            <span className="text-[13px]">{site.phoneDisplay}</span>
          </a>
          {site.contactEmail && (
            <a href={`mailto:${site.contactEmail}`} className="col-span-2 flex flex-col gap-1 rounded-xl bg-tint p-3 text-plum md:col-span-1 md:p-5">
              <span className="font-semibold">Email</span>
              <span className="break-all text-[13px]">{site.contactEmail}</span>
            </a>
          )}
        </div>
        <Suspense fallback={<div className="h-[420px]" />}>
          <ContactForm />
        </Suspense>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { posts } from "@/content/posts";
import { site, whatsappLink } from "@/content/site";
import { stories } from "@/content/stories";
import { container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className={`${container} flex flex-wrap justify-between gap-10 py-12 md:py-14`}>
        <div className="flex max-w-xs flex-col gap-3.5">
          <Image src="/images/logo-white.png" alt={site.shortName} width={729} height={129} className="h-7 w-auto self-start md:h-8" />
          <p className="text-[15px] leading-relaxed text-[#E2DCF5]">
            A tech hub helping young women reclaim their voice, their time and their financial freedom.
          </p>
        </div>
        <FooterCol title="Academy" links={[["/about", "About"], ["/programs", "Programs"], ...(stories.length ? ([["/stories", "Success stories"]] as [string, string][]) : [])]} />
        <FooterCol title="Help" links={[["/faq", "FAQ"], ...(posts.length ? ([["/blog", "Blog"]] as [string, string][]) : []), ["/contact", "Contact"]]} />
        <div className="flex flex-col gap-2.5 text-[15px] text-[#E2DCF5]">
          <p className="font-semibold text-lavender">Follow</p>
          <a href={site.instagramUrl} className="hover:text-white">
            Instagram {site.instagramHandle}
          </a>
          <a href={whatsappLink()} className="hover:text-white">
            WhatsApp {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.contactEmail}`} className="hover:text-white">
            {site.contactEmail}
          </a>
        </div>
      </div>
      <div className={`${container} pb-8 text-[13px] text-lavender`}>© De’trybe</div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-2.5 text-[15px] text-[#E2DCF5]">
      <p className="font-semibold text-lavender">{title}</p>
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="hover:text-white">
          {label}
        </Link>
      ))}
    </div>
  );
}

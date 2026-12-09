"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site, whatsappLink } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";
import { btnPrimary, btnWhatsApp, container } from "./ui";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Stop the page scrolling behind the open menu, and let Escape close it.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EEE9F7] bg-white/95 backdrop-blur">
      <div className={`${container} flex h-14 items-center justify-between gap-4 md:h-20`}>
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Image src="/images/logo.png" alt={site.shortName} width={729} height={129} className="h-6 w-auto md:h-8" preload />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] text-ink hover:text-purple">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/apply" className={`${btnPrimary} h-10 px-4 text-sm md:h-12 md:px-6 md:text-base`}>
            Apply now
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-11 items-center justify-center rounded-[10px] text-plum lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-plum text-white lg:hidden">
          <div className="flex h-14 items-center justify-between px-5">
            <Image src="/images/logo-white.png" alt={site.shortName} width={729} height={129} className="h-6 w-auto" />
            <button type="button" onClick={close} className="flex size-11 items-center justify-center" aria-label="Close menu">
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col px-5 pt-3">
            <Link href="/" onClick={close} className="border-b border-lavender/20 py-3 text-xl font-semibold">
              Home
            </Link>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className="border-b border-lavender/20 py-3 text-xl font-semibold last:border-0">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2.5 px-5 pb-6 pt-2">
            <Link href="/apply" onClick={close} className={`${btnPrimary} bg-white text-plum hover:bg-tint`}>
              Apply now
            </Link>
            <a href={whatsappLink()} className={btnWhatsApp}>
              Chat with us on WhatsApp
            </a>
            <p className="mt-1 text-center text-sm text-lavender">Instagram {site.instagramHandle}</p>
          </div>
        </div>
      )}
    </header>
  );
}

// Site-wide settings. Contact details come from environment variables so they
// can change on Vercel without a code change (see .env.example).

import { posts } from "./posts";
import { stories } from "./stories";

export const site = {
  name: "De’trybe Academy",
  shortName: "De’trybe",
  description:
    "Coaching, mentorship, community and practical digital skills for young women, whatever their background.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagramHandle: "@detrybeacademy",
  instagramUrl: "https://www.instagram.com/detrybeacademy",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348158723851",
  phoneDisplay: "0815 872 3851",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "detrybeacademy@gmail.com",
  // Turn on once Paystack keys and program fees are in place.
  paymentsEnabled: process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true",
};

// Stories and Blog only show in the menu once they have content.
export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  ...(stories.length ? [{ href: "/stories", label: "Success stories" }] : []),
  ...(posts.length ? [{ href: "/blog", label: "Blog" }] : []),
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** WhatsApp chat link. Falls back to the contact page until a number is set. */
export function whatsappLink(message = "Hi De’trybe, I have a question.") {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (!digits) return "/contact";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Email link with a subject and message filled in. */
export function mailtoLink(subject: string, body = "") {
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

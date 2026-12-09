// Site-wide settings. Contact details come from environment variables so they
// can change on Vercel without a code change (see .env.example).

export const site = {
  name: "De’trybe Academy",
  shortName: "De’trybe",
  description:
    "Coaching, mentorship, community and practical digital skills for young women, whatever their background.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagramHandle: "@de_trybe",
  instagramUrl: "https://www.instagram.com/de_trybe",
  instagramFollowers: "954k+",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
};

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/stories", label: "Success stories" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** WhatsApp chat link. Falls back to the contact page until a number is set. */
export function whatsappLink(message = "Hi De’trybe, I have a question.") {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (!digits) return "/contact";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

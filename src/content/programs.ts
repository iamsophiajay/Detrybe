// Programs shown on the site and used by the apply + payment flow.
//
// TO DO before launch: replace every [bracketed] value with the real details.
// Fees are in naira. While `fee` or `deposit` is null the site shows
// "Fee coming soon" and payment for that option stays switched off.

export type ProgramCategory = "Digital skills" | "Soft skills" | "Mentorship";

export type Program = {
  slug: string;
  name: string;
  category: ProgramCategory;
  summary: string;
  duration: string;
  format: string;
  nextCohort: string;
  fee: number | null;
  deposit: number | null;
  balanceDue: string;
  modules: string[];
  faqs: { q: string; a: string }[];
};

export const programs: Program[] = [
  {
    slug: "digital-skills",
    name: "[Digital skills program name]",
    category: "Digital skills",
    summary: "[One line on what she will be able to do when she finishes.]",
    duration: "[X] weeks",
    format: "Online",
    nextCohort: "[Date]",
    fee: null,
    deposit: null,
    balanceDue: "[date]",
    modules: ["[Module 1 title]", "[Module 2 title]", "[Module 3 title]", "Coaching & confidence sessions"],
    faqs: [
      { q: "Do I need experience?", a: "[Answer]" },
      { q: "Can I pay in parts?", a: "Yes. Pay a deposit now and the rest before [date]." },
    ],
  },
  {
    slug: "soft-skills",
    name: "[Soft skills program name]",
    category: "Soft skills",
    summary: "[One line on what she will be able to do when she finishes.]",
    duration: "[X] weeks",
    format: "Online",
    nextCohort: "[Date]",
    fee: null,
    deposit: null,
    balanceDue: "[date]",
    modules: ["[Module 1 title]", "[Module 2 title]", "[Module 3 title]", "Coaching & confidence sessions"],
    faqs: [
      { q: "Do I need experience?", a: "[Answer]" },
      { q: "Can I pay in parts?", a: "Yes. Pay a deposit now and the rest before [date]." },
    ],
  },
  {
    slug: "mentorship",
    name: "[Mentorship program name]",
    category: "Mentorship",
    summary: "[One line on what she will be able to do when she finishes.]",
    duration: "[X] weeks",
    format: "Online",
    nextCohort: "[Date]",
    fee: null,
    deposit: null,
    balanceDue: "[date]",
    modules: ["[Module 1 title]", "[Module 2 title]", "[Module 3 title]", "Coaching & confidence sessions"],
    faqs: [
      { q: "Do I need experience?", a: "[Answer]" },
      { q: "Can I pay in parts?", a: "Yes. Pay a deposit now and the rest before [date]." },
    ],
  },
];

export const categories: ProgramCategory[] = ["Digital skills", "Soft skills", "Mentorship"];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}

/** Colours for each category chip, matching the designs. */
export const categoryStyle: Record<ProgramCategory, string> = {
  "Digital skills": "bg-chip text-plum",
  "Soft skills": "bg-blush text-blush-ink",
  Mentorship: "bg-sky-tint text-sky-ink",
};

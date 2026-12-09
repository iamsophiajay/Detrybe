// Programs shown on the site and used by the apply flow.
//
// Fees are in naira. While `fee` or `deposit` is null the site shows
// "Ask us for the current fee" and online payment stays off.

export type ProgramCategory = "Digital skills" | "Soft skills" | "Mentorship";

export type Program = {
  slug: string;
  name: string;
  tutor?: string;
  category: ProgramCategory;
  summary: string;
  duration: string;
  schedule: string;
  format: string;
  nextCohort: string;
  fee: number | null;
  deposit: number | null;
  balanceDue: string;
  outcomes: string[];
  modules: string[];
  faqs: { q: string; a: string }[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const programs: Program[] = [
  {
    slug: "master-va",
    name: "Master VA with Dera",
    tutor: "Dera",
    category: "Digital skills",
    summary: "Discover how to kickstart your career as a virtual assistant.",
    duration: "8 weeks",
    schedule: "Fridays, Saturdays and Sundays",
    format: "Online",
    nextCohort: "Start when you register",
    fee: null,
    deposit: null,
    balanceDue: "",
    outcomes: [
      "Work as a virtual assistant: email, calendar and scheduling",
      "Use Google Workspace and project management tools with confidence",
      "Build a resume, cover letter and portfolio website that win clients",
      "Find remote jobs and pitch for them on Upwork and LinkedIn",
      "Get paid internationally and work across time zones",
    ],
    modules: [
      "Onboarding training",
      "Who is a virtual assistant and how to get started",
      "Email management, calendar management and scheduling",
      "Google Workspace tools: intensive training on how to use them",
      "Project management tools",
      "Resume creation and revamping",
      "Creating a personalised cover letter",
      "Building a portfolio website from scratch",
      "Remote job websites where you can land jobs",
      "Account creation on Upwork and LinkedIn",
      "Time zones explained",
      "Creating 2 international bank accounts",
      "Getting professional certificates through other platforms",
      "How to succeed in an interview or training",
      "Specialisation as a VA",
      "What makes a good VA",
      "The job market",
      "Writing winning bids and pitches",
    ],
    faqs: [
      { q: "Do I need experience?", a: "No. The course starts with onboarding and the basics of what a virtual assistant does." },
      { q: "When does it start?", a: "You start as soon as you register. Classes run online every Friday, Saturday and Sunday for 8 weeks." },
      { q: "How much does it cost?", a: "Message us on WhatsApp or email us for the current fee." },
    ],
    image: { src: "/images/master-va-flyer.jpg", alt: "Master VA with Dera course flyer", width: 1080, height: 971 },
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

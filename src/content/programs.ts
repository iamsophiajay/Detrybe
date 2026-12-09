// Programs shown on the site and used by the apply flow.
// Each program has two coaching options with their own price (in naira).

export type ProgramCategory = "Digital skills" | "Soft skills" | "Mentorship";
export type CoachingPlan = "general" | "personal";

export const coachingPlans: Record<CoachingPlan, { label: string; note: string }> = {
  general: { label: "General coaching", note: "Learn with the group" },
  personal: { label: "Personal coaching", note: "One-on-one support from your coach" },
};

export type Program = {
  slug: string;
  name: string;
  part: string;
  tutor: string;
  category: ProgramCategory;
  summary: string;
  duration: string;
  schedule: string;
  format: string;
  start: string;
  prices: Record<CoachingPlan, number>;
  outcomes: string[];
  modules: string[];
  image: { src: string; alt: string; width: number; height: number };
};

const shared = {
  tutor: "Dera",
  category: "Digital skills" as const,
  duration: "8 weeks",
  schedule: "Fridays, Saturdays and Sundays",
  format: "Online",
  start: "Start when you register",
  prices: { general: 30000, personal: 45000 },
};

export const programs: Program[] = [
  {
    ...shared,
    slug: "va-foundations",
    name: "Master VA: Foundations",
    part: "Part 1",
    summary: "Discover how to kickstart your career as a virtual assistant, starting with the core skills and tools.",
    outcomes: [
      "Explain what a virtual assistant does and how to get started",
      "Manage email, calendars and scheduling for a client",
      "Use Google Workspace and project management tools with confidence",
      "Present yourself with a strong, updated resume",
    ],
    modules: [
      "Onboarding training",
      "Who is a virtual assistant and how to get started",
      "Email management, calendar management and scheduling",
      "Google Workspace tools: intensive training on how to use them",
      "Project management tools",
      "Resume creation and revamping",
    ],
    image: { src: "/images/flyer-va-foundations.jpg", alt: "Master VA with Dera flyer: Foundations course outline", width: 1080, height: 971 },
  },
  {
    ...shared,
    slug: "va-remote-jobs",
    name: "Master VA: Landing Remote Jobs",
    part: "Part 2",
    summary: "Get ready for remote work: build your portfolio, set up your profiles and get paid internationally.",
    outcomes: [
      "Write a personalised cover letter for each job",
      "Build your own portfolio website from scratch",
      "Find remote jobs and set up Upwork and LinkedIn profiles",
      "Work across time zones and get paid internationally",
    ],
    modules: [
      "Creating a personalised cover letter",
      "Building a portfolio website from scratch",
      "Remote job websites where you can land jobs",
      "Account creation on Upwork and LinkedIn",
      "Time zones explained",
      "Creating 2 international bank accounts",
    ],
    image: { src: "/images/flyer-va-remote-jobs.jpg", alt: "Master VA with Dera flyer: Landing Remote Jobs course outline", width: 1080, height: 971 },
  },
  {
    ...shared,
    slug: "va-career",
    name: "Master VA: Growing Your Career",
    part: "Part 3",
    summary: "Stand out and win clients: certificates, interviews, specialising and pitching.",
    outcomes: [
      "Earn professional certificates through other platforms",
      "Succeed in interviews and client trainings",
      "Choose a specialisation and understand the job market",
      "Write bids and pitches that win work",
    ],
    modules: [
      "Getting professional certificates through other platforms",
      "How to succeed in an interview or training",
      "Specialisation as a VA",
      "What makes a good VA",
      "The job market",
      "Writing winning bids and pitches",
    ],
    image: { src: "/images/flyer-va-career.jpg", alt: "Master VA with Dera flyer: Growing Your Career course outline", width: 1080, height: 964 },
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

/** Program-page questions shared by all three parts. */
export const programFaqs = [
  { q: "Do I need experience?", a: "No. You can start from the basics; your coach will guide you." },
  { q: "When does it start?", a: "As soon as you register. Classes run online every Friday, Saturday and Sunday for 8 weeks." },
  { q: "What’s the difference between general and personal coaching?", a: "General coaching (₦30,000) is learning with the group. Personal coaching (₦45,000) adds one-on-one support from your coach." },
];

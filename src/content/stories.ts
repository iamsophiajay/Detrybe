// Curated graduate stories (managed by De'trybe, not open reviews).
// TO DO before launch: replace the [bracketed] placeholders with real stories,
// and add a photo path (in /public/images) if you have one.

export type Story = {
  quote: string;
  name: string;
  program: string;
  year: string;
  photo?: string;
};

export const stories: Story[] = [
  {
    quote: "[A short quote from a graduate about what changed for her after De’trybe.]",
    name: "[Graduate name]",
    program: "[Program]",
    year: "[Year]",
  },
  {
    quote: "[Graduate quote about her new income or role.]",
    name: "[Graduate name]",
    program: "[Program]",
    year: "[Year]",
  },
];

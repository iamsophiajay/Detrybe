// Graduate words and wins, taken from messages De'trybe students sent.
// First names only, to protect students' privacy.

export type Story = {
  quote: string;
  name: string;
  program: string;
  year: string;
  photo?: string;
};

export const stories: Story[] = [
  {
    quote: "You take your time to explain in detail and you’re always ready to assist. The class is worth every penny I paid.",
    name: "Dvary",
    program: "Master VA with Dera",
    year: "2025",
  },
  {
    quote: "Thank you ma, you taught me well. Thanks for carrying us along and pouring yourself out to us. I appreciate it.",
    name: "Favour",
    program: "Master VA with Dera",
    year: "2025",
  },
  {
    quote: "You’re the best coach!",
    name: "A Master VA student",
    program: "Master VA with Dera",
    year: "2025",
  },
];

/** Results students shared after the course. */
export const wins: { name: string; text: string }[] = [
  { name: "Adetunji", text: "Hired as a virtual assistant by RemoteVA." },
  { name: "A Master VA student", text: "Invited to interview for a virtual assistant role after reworking her CV in class." },
];

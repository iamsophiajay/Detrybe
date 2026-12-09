// Curated graduate stories (managed by De'trybe, not open reviews).
// Add stories here and the "Success stories" page and menu link appear.
// Example:
// { quote: "…", name: "Ada O.", program: "Master VA with Dera", year: "2026", photo: "/images/ada.jpg" },

export type Story = {
  quote: string;
  name: string;
  program: string;
  year: string;
  photo?: string;
};

export const stories: Story[] = [];

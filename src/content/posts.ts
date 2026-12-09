// Blog posts. Each post's body is a list of paragraphs.
// TO DO before launch: replace these placeholders with real articles.

export type PostTopic = "Careers" | "Confidence" | "Money";

export type Post = {
  slug: string;
  title: string;
  topic: PostTopic;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  excerpt: string;
  body: string[];
  featured?: boolean;
};

export const topics: PostTopic[] = ["Careers", "Confidence", "Money"];

export const posts: Post[] = [
  {
    slug: "first-article",
    title: "[Featured article title]",
    topic: "Careers",
    date: "2026-12-01",
    readMinutes: 5,
    excerpt: "[One or two lines that make her want to read on.]",
    body: ["[Article paragraph 1]", "[Article paragraph 2]"],
    featured: true,
  },
  {
    slug: "second-article",
    title: "[Article title]",
    topic: "Confidence",
    date: "2026-11-20",
    readMinutes: 4,
    excerpt: "[Short summary]",
    body: ["[Article paragraph 1]"],
  },
  {
    slug: "third-article",
    title: "[Article title]",
    topic: "Money",
    date: "2026-11-10",
    readMinutes: 3,
    excerpt: "[Short summary]",
    body: ["[Article paragraph 1]"],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

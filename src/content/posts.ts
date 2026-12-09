// Blog posts. Each post's body is a list of paragraphs.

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

// Add articles here and the "Blog" page and menu link appear.
export const posts: Post[] = [];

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

import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";
import { BlogList } from "./BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description: "Careers, confidence and money: articles for young women building a future in tech.",
};

export default function BlogPage() {
  return (
    <>
      <PageIntro title="Blog" lead="Careers, confidence and money, for women building a future in tech." />
      <section className={`${container} py-8 md:py-14`}>
        <BlogList />
      </section>
    </>
  );
}

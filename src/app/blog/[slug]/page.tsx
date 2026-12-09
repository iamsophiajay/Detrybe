import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@/components/icons";
import { btnPrimary } from "@/components/ui";
import { formatDate, getPost, posts } from "@/content/posts";

export function generateStaticParams() {
  // Cache Components needs at least one entry; the placeholder shows the 404 page.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto flex w-full max-w-[720px] flex-col gap-4 px-5 py-8 md:py-16">
      <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-purple hover:text-plum">
        <ArrowLeft className="size-4" /> All articles
      </Link>
      <p className="text-sm text-muted">
        {post.topic} · {formatDate(post.date)} · {post.readMinutes} min read
      </p>
      <h1 className="text-[28px] leading-tight md:text-[42px]">{post.title}</h1>
      <div className="flex flex-col gap-4 text-base leading-relaxed text-[#3E3650] md:text-lg">
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-tint p-5 md:p-7">
        <p className="text-lg font-semibold text-plum">Ready to start?</p>
        <p className="mt-1 text-[15px] text-muted">Find a program that fits you.</p>
        <Link href="/programs" className={`${btnPrimary} mt-4`}>
          View programs
        </Link>
      </div>
    </article>
  );
}

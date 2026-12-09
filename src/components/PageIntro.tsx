import { container } from "./ui";

/** Heading block at the top of inner pages. */
export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="bg-mist">
      <div className={`${container} flex flex-col gap-3 py-10 md:py-16`}>
        <h1 className="text-3xl md:text-5xl">{title}</h1>
        {lead && <p className="max-w-2xl text-[15px] leading-relaxed text-muted md:text-lg">{lead}</p>}
      </div>
    </section>
  );
}

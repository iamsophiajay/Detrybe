import type { Story } from "@/content/stories";

export function QuoteCard({ story, tone = "purple", large = false }: { story: Story; tone?: "purple" | "pink"; large?: boolean }) {
  const pink = tone === "pink";
  return (
    <figure className={`flex flex-col gap-3 rounded-2xl p-5 md:p-7 ${pink ? "bg-[#FFF0F7]" : "bg-tint"}`}>
      <span aria-hidden="true" className={`text-5xl font-semibold leading-[0.6] ${pink ? "text-[#C2185B]" : "text-periwinkle"}`}>
        “
      </span>
      <blockquote className={`leading-relaxed text-[#2A2140] ${large ? "text-lg md:text-xl" : "text-[15px] md:text-base"}`}>
        {story.quote}
      </blockquote>
      <figcaption className="flex items-center gap-2.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-semibold text-plum" aria-hidden="true">
          {story.name.replace(/[[\]]/g, "").charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">{story.name}</span>
          <span className="block text-[13px] text-muted">
            {story.program} · {story.year}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

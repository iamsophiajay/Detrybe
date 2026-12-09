import Link from "next/link";
import { btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[560px] flex-col items-center gap-4 px-5 py-20 text-center">
      <h1 className="text-3xl md:text-4xl">We couldn’t find that page</h1>
      <p className="text-muted">It may have moved. Let’s get you back on track.</p>
      <Link href="/" className={btnPrimary}>
        Go to the home page
      </Link>
    </section>
  );
}

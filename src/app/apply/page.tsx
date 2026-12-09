import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplyForm } from "./ApplyForm";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to De’trybe Academy in four short steps and pay a deposit or the full fee online.",
};

export default function ApplyPage() {
  return (
    <section className="mx-auto w-full max-w-[560px] px-5 pb-16 pt-4 md:pt-10">
      <Suspense fallback={<div className="h-[600px]" />}>
        <ApplyForm />
      </Suspense>
    </section>
  );
}

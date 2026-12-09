import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckIcon } from "@/components/icons";
import { btnPrimary, btnWhatsApp } from "@/components/ui";
import { formatNaira, whatsappLink } from "@/content/site";
import { paystackConfigured, verifyTransaction } from "@/lib/paystack";

export const metadata: Metadata = {
  title: "Application received",
  robots: { index: false },
};

// Paystack sends the visitor back here with ?reference=... after paying.
export default function SuccessPage(props: PageProps<"/apply/success">) {
  return (
    <section className="min-h-[80vh] bg-plum px-5 py-14 text-white">
      <div className="mx-auto flex max-w-[480px] flex-col gap-4">
        <Suspense fallback={<p className="text-center text-lavender">Checking your payment…</p>}>
          <Result searchParams={props.searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function Result({ searchParams }: { searchParams: PageProps<"/apply/success">["searchParams"] }) {
  const sp = await searchParams;
  const raw = sp.reference ?? sp.trxref;
  const reference = Array.isArray(raw) ? raw[0] : raw;
  const tx = reference && paystackConfigured() ? await verifyTransaction(reference) : null;

  if (!tx || tx.status !== "success") {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-[26px] text-white">We couldn’t confirm your payment</h1>
        <p className="text-[#E2DCF5]">
          If money left your account, don’t worry: message us with your reference{reference ? ` (${reference})` : ""} and we’ll sort it out.
        </p>
        <div className="mt-4 flex w-full flex-col gap-2.5">
          <a href={whatsappLink(`Hi De’trybe, I paid but couldn’t confirm. Reference: ${reference ?? "n/a"}`)} className={btnWhatsApp}>
            Message us on WhatsApp
          </a>
          <Link href="/apply" className={`${btnPrimary} border-[1.5px] border-lavender bg-transparent`}>
            Try again
          </Link>
        </div>
      </div>
    );
  }

  const meta = (tx.metadata ?? {}) as Record<string, string>;
  const firstName = String(meta.full_name ?? "").split(" ")[0];

  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-[76px] items-center justify-center rounded-full bg-white text-plum">
          <CheckIcon className="size-9" />
        </div>
        <h1 className="mt-2 text-[28px] leading-tight text-white">You’re in{firstName ? `, ${firstName}` : ""}!</h1>
        <p className="leading-relaxed text-[#E2DCF5]">
          Payment of {formatNaira(tx.amount / 100)} received for {meta.program_name}. We’re sending your receipt and welcome pack to {tx.customer.email}.
        </p>
      </div>
      <div className="rounded-2xl bg-white p-4 text-ink">
        <p className="text-sm font-bold text-purple">WHAT HAPPENS NEXT</p>
        <ol className="mt-3 flex flex-col gap-3 text-[15px]">
          {["Check your email for your receipt", "Join the community WhatsApp group", "Look out for your onboarding date"].map((t, i) => (
            <li key={t} className="flex gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-chip text-[13px] font-bold text-plum">{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-2.5">
        <a href={whatsappLink(`Hi De’trybe, I just enrolled (ref ${tx.reference}). Please add me to the community.`)} className={`${btnPrimary} bg-white text-plum hover:bg-tint`}>
          Join the community
        </a>
        <Link href="/" className={`${btnPrimary} border-[1.5px] border-lavender bg-transparent`}>
          Back to home
        </Link>
      </div>
      <p className="text-center text-xs text-lavender">Reference: {tx.reference}</p>
    </>
  );
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckIcon, LockIcon } from "@/components/icons";
import { btnOutline, btnPrimary, btnWhatsApp, card, fieldInput, fieldLabel } from "@/components/ui";
import { ageRanges, applicationSchema, levels, type Application } from "@/lib/application";
import { getProgram, programs } from "@/content/programs";
import { formatNaira, mailtoLink, site, whatsappLink } from "@/content/site";

type Form = Omit<Application, "agreeTerms" | "ageRange" | "level"> & {
  agreeTerms: boolean;
  ageRange: string;
  level: string;
};

const stepFields: (keyof Form)[][] = [
  ["programSlug", "fullName", "email", "phone", "country", "ageRange"],
  ["level", "reason", "cvLink"],
  ["agreeTerms"],
  ["plan"],
];
const stepTitles = ["Tell us about you", "Where are you starting?", "Check your details", "How would you like to pay?"];

export function ApplyForm() {
  const params = useSearchParams();
  const initialProgram = getProgram(params.get("program") ?? "")?.slug ?? "";

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [paying, setPaying] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<Form>({
    programSlug: initialProgram,
    fullName: "",
    email: "",
    phone: "",
    country: "Nigeria",
    ageRange: "",
    level: "",
    reason: "",
    cvLink: "",
    agreeTerms: false,
    marketingOptIn: false,
    plan: "deposit",
  });

  const program = getProgram(form.programSlug);
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  /** Checks only the fields on the current step. */
  function validateStep() {
    const result = applicationSchema.safeParse(form);
    if (result.success) return true;
    const fields = stepFields[step];
    const next: typeof errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof Form;
      if (fields.includes(key) && !next[key]) next[key] = issue.message;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (validateStep()) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0 });
    }
  }

  async function pay() {
    if (!validateStep()) return;
    setPaying(true);
    setSubmitError("");
    const res = await fetch("/api/paystack/initialize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok && data.authorizationUrl) {
      window.location.href = data.authorizationUrl; // Paystack checkout
      return;
    }
    setPaying(false);
    setSubmitError(data.error ?? "We couldn’t start the payment. Please check your connection and try again.");
  }

  const amountToday = program ? (form.plan === "full" ? program.fee : program.deposit) : null;
  const feesReady = Boolean(program?.fee && program?.deposit);
  // Until Paystack is switched on, applications are sent by WhatsApp or email.
  const paymentsOn = site.paymentsEnabled && feesReady;
  const totalSteps = paymentsOn ? 4 : 3;

  const summary = [
    `New application: ${program?.name ?? ""}`,
    "",
    `Name: ${form.fullName}`,
    `Email: ${form.email}`,
    `WhatsApp: ${form.phone}`,
    `Country: ${form.country}`,
    `Age: ${form.ageRange}`,
    `Starting point: ${form.level}`,
    `CV / portfolio: ${form.cvLink || "not added"}`,
    `Newsletter: ${form.marketingOptIn ? "yes" : "no"}`,
    "",
    `Why I want to join: ${form.reason}`,
  ].join("\n");

  function send(via: "whatsapp" | "email") {
    if (!validateStep()) return;
    const url = via === "whatsapp" ? whatsappLink(summary) : mailtoLink(`Application: ${program?.name ?? "De’trybe Academy"}`, summary);
    window.open(url, "_blank", "noopener");
    setSent(true);
    window.scrollTo({ top: 0 });
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-plum px-5 py-10 text-center text-white">
        <div className="flex size-[76px] items-center justify-center rounded-full bg-white text-plum">
          <CheckIcon className="size-9" />
        </div>
        <h1 className="text-[26px] leading-tight text-white">Almost done, {form.fullName.split(" ")[0]}!</h1>
        <p className="leading-relaxed text-[#E2DCF5]">
          Press <strong>send</strong> in the message that opened. We’ll reply with your fee and how to start. You start as soon as you register.
        </p>
        <div className="mt-2 flex w-full flex-col gap-2.5">
          <a href={whatsappLink(summary)} target="_blank" rel="noopener" className={btnWhatsApp}>
            Open WhatsApp again
          </a>
          <a href={mailtoLink(`Application: ${program?.name ?? "De’trybe Academy"}`, summary)} className={`${btnPrimary} border-[1.5px] border-lavender bg-transparent`}>
            Send by email instead
          </a>
          <Link href="/" className="mt-1 text-sm text-lavender underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        {step === 0 ? (
          <Link href={program ? `/programs/${program.slug}` : "/programs"} className="flex size-11 items-center justify-center rounded-[10px] text-plum" aria-label="Back">
            <ArrowLeft className="size-[22px]" />
          </Link>
        ) : (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="flex size-11 items-center justify-center rounded-[10px] text-plum" aria-label="Back to previous step">
            <ArrowLeft className="size-[22px]" />
          </button>
        )}
        <p className="text-[15px] font-semibold text-plum">Apply · Step {step + 1} of {totalSteps}</p>
        <span className="w-11" />
      </div>

      <div className={`grid gap-1.5 ${totalSteps === 4 ? "grid-cols-4" : "grid-cols-3"}`} aria-hidden="true">
        {Array.from({ length: totalSteps }, (_, i) => i).map((i) => (
          <span key={i} className={`h-[5px] rounded-full ${i <= step ? "bg-purple" : "bg-line"}`} />
        ))}
      </div>

      <h1 className="mt-1 text-2xl md:text-3xl">{stepTitles[step]}</h1>

      {step === 0 && (
        <div className="flex flex-col gap-3">
          {initialProgram && program ? (
            <div className="flex items-center justify-between gap-3 rounded-xl bg-tint px-3 py-2.5 text-sm">
              <span>
                Applying for <strong>{program.name}</strong>
              </span>
              <button type="button" onClick={() => set("programSlug", "")} className="font-semibold text-purple">
                Change
              </button>
            </div>
          ) : (
            <Field label="Program" id="programSlug" error={errors.programSlug}>
              <select id="programSlug" value={form.programSlug} onChange={(e) => set("programSlug", e.target.value)} className={fieldInput}>
                <option value="">Choose a program</option>
                {programs.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field label="Full name" id="fullName" error={errors.fullName}>
            <input id="fullName" autoComplete="name" placeholder="First and last name" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} className={fieldInput} />
          </Field>
          <Field label="Email" id="email" error={errors.email}>
            <input id="email" type="email" autoComplete="email" placeholder="you@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={fieldInput} />
          </Field>
          <Field label="WhatsApp number" id="phone" error={errors.phone}>
            <input id="phone" type="tel" autoComplete="tel" placeholder="+234 801 234 5678" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={fieldInput} />
          </Field>
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Country" id="country" error={errors.country}>
              <input id="country" autoComplete="country-name" value={form.country} onChange={(e) => set("country", e.target.value)} className={fieldInput} />
            </Field>
            <Field label="Age" id="ageRange" error={errors.ageRange}>
              <select id="ageRange" value={form.ageRange} onChange={(e) => set("ageRange", e.target.value)} className={fieldInput}>
                <option value="">Choose</option>
                {ageRanges.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </Field>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-3">
          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">Your starting point</legend>
            {levels.map((l) => {
              const on = form.level === l;
              return (
                <label key={l} className={`flex h-[46px] cursor-pointer items-center gap-2.5 rounded-xl px-3 text-[15px] ${on ? "border-2 border-purple bg-tint" : "border border-field"}`}>
                  <input type="radio" name="level" checked={on} onChange={() => set("level", l)} className="accent-purple" />
                  {l}
                </label>
              );
            })}
            {errors.level && <p className="text-sm text-blush-ink">{errors.level}</p>}
          </fieldset>
          <Field label="Why do you want to join?" id="reason" error={errors.reason}>
            <textarea id="reason" rows={4} placeholder="A few lines is enough" value={form.reason} onChange={(e) => set("reason", e.target.value)} className={`${fieldInput} h-auto resize-none py-2.5`} />
          </Field>
          <Field label="CV or portfolio link (optional)" id="cvLink" error={errors.cvLink} hint="Google Drive, LinkedIn or portfolio link">
            <input id="cvLink" type="url" inputMode="url" placeholder="https://" value={form.cvLink} onChange={(e) => set("cvLink", e.target.value)} className={fieldInput} />
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-3">
          <dl className={`${card} flex flex-col gap-2.5 p-3.5 text-[15px]`}>
            {[
              ["Program", program?.name ?? "—"],
              ["Name", form.fullName],
              ["Email", form.email],
              ["WhatsApp", form.phone],
              ["Country", form.country],
              ["Starting point", form.level],
              ["CV", form.cvLink || "Not added"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">{k}</dt>
                <dd className="min-w-0 truncate text-right font-semibold">{v}</dd>
              </div>
            ))}
            <button type="button" onClick={() => setStep(0)} className="self-start text-sm font-semibold text-purple">
              Edit details
            </button>
          </dl>
          <label className="flex items-start gap-2.5 text-sm leading-snug">
            <input type="checkbox" checked={form.agreeTerms} onChange={(e) => set("agreeTerms", e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-purple" />
            I agree to De’trybe’s terms and privacy policy.
          </label>
          {errors.agreeTerms && <p className="text-sm text-blush-ink">{errors.agreeTerms}</p>}
          <label className="flex items-start gap-2.5 text-sm leading-snug">
            <input type="checkbox" checked={form.marketingOptIn} onChange={(e) => set("marketingOptIn", e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-purple" />
            Send me news about cohorts and events.
          </label>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-3">
          {feesReady && program ? (
            <>
              <fieldset className="flex flex-col gap-3">
                <legend className="sr-only">Payment option</legend>
                <PlanOption checked={form.plan === "deposit"} onChange={() => set("plan", "deposit")} title="Pay a deposit" amount={formatNaira(program.deposit!)} note={`Pay the rest before ${program.balanceDue}`} />
                <PlanOption checked={form.plan === "full"} onChange={() => set("plan", "full")} title="Pay in full" amount={formatNaira(program.fee!)} note="Nothing more to pay later" />
              </fieldset>
              <div className="flex justify-between border-t border-dashed border-field pt-3">
                <span>Due today</span>
                <span className="text-xl font-semibold text-plum">{formatNaira(amountToday!)}</span>
              </div>
              <p className="flex items-center gap-2 text-[13px] text-muted">
                <LockIcon /> Secure checkout by Paystack: card, bank transfer or USSD
              </p>
            </>
          ) : (
            <div className="rounded-2xl bg-tint p-4">
              <p className="font-semibold text-plum">Fees for this program aren’t published yet.</p>
              <p className="mt-1 text-sm text-muted">Message us and we’ll help you finish your application.</p>
              <a href={whatsappLink(`Hi De’trybe, I’d like to apply for ${program?.name ?? "a program"}.`)} className={`${btnWhatsApp} mt-3 h-11 w-full`}>
                Message us on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      {submitError && (
        <p role="alert" className="rounded-xl bg-[#FFF0F7] p-3 text-sm text-blush-ink">
          {submitError}
        </p>
      )}

      <div className="mt-2">
        {(step < 2 || (step === 2 && paymentsOn)) && (
          <button type="button" onClick={goNext} className={`${btnPrimary} w-full`}>
            {step === 2 ? "Continue to payment" : "Continue"}
          </button>
        )}
        {step === 2 && !paymentsOn && (
          <div className="flex flex-col gap-2.5">
            <button type="button" onClick={() => send("whatsapp")} className={`${btnWhatsApp} w-full`}>
              Send my application on WhatsApp
            </button>
            <button type="button" onClick={() => send("email")} className={`${btnOutline} w-full`}>
              Send by email instead
            </button>
            <p className="text-center text-[13px] text-muted">We’ll reply with the fee and how to start.</p>
          </div>
        )}
        {step === 3 && paymentsOn && (
          <button type="button" onClick={pay} disabled={paying} className={`${btnPrimary} w-full`}>
            {paying ? "Opening secure checkout…" : `Pay ${formatNaira(amountToday!)} securely`}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, id, error, hint, children }: { label: string; id: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-sm text-blush-ink">{error}</p>}
    </div>
  );
}

function PlanOption({ checked, onChange, title, amount, note }: { checked: boolean; onChange: () => void; title: string; amount: string; note: string }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-[14px] p-3.5 ${checked ? "border-2 border-purple bg-tint" : "border border-field"}`}>
      <input type="radio" name="plan" checked={checked} onChange={onChange} className="mt-1 accent-purple" />
      <span className="flex-1">
        <span className="flex justify-between gap-3 font-semibold">
          <span>{title}</span>
          <span className="text-plum">{amount}</span>
        </span>
        <span className="mt-0.5 block text-sm text-muted">{note}</span>
      </span>
    </label>
  );
}

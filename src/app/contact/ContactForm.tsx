"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { btnPrimary, fieldInput, fieldLabel } from "@/components/ui";

export function ContactForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("done");
      form.reset();
    } else {
      const data = res ? await res.json().catch(() => ({})) : {};
      setStatus("error");
      setError(data.error ?? "Your message didn’t send. Please try again or reach us on WhatsApp.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl bg-tint p-6">
        <p className="text-lg font-semibold text-plum">Thanks, your message is on its way.</p>
        <p className="mt-1 text-muted">We’ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <div>
        <label htmlFor="c-name" className={fieldLabel}>Your name</label>
        <input id="c-name" name="name" required autoComplete="name" className={fieldInput} />
      </div>
      <div>
        <label htmlFor="c-email" className={fieldLabel}>Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className={fieldInput} />
      </div>
      <div>
        <label htmlFor="c-who" className={fieldLabel}>I am…</label>
        <select id="c-who" name="who" defaultValue={params.get("topic") === "partner" ? "A partner or sponsor" : "A future student"} className={fieldInput}>
          <option>A future student</option>
          <option>A partner or sponsor</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className={fieldLabel}>Message</label>
        <textarea id="c-msg" name="message" required rows={4} className={`${fieldInput} h-auto py-2.5`} />
      </div>
      {/* Hidden from people; bots that fill it get ignored */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button type="submit" disabled={status === "sending"} className={btnPrimary}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {error && <p role="alert" className="text-sm text-blush-ink">{error}</p>}
    </form>
  );
}

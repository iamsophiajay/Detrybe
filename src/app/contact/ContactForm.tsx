"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { btnOutline, btnWhatsApp, fieldInput, fieldLabel } from "@/components/ui";
import { mailtoLink, whatsappLink } from "@/content/site";

// Builds the message and opens WhatsApp or the visitor's email app.
// (Switch to the /api/contact route once an email service is set up.)
export function ContactForm() {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");

  function send(via: "whatsapp" | "email") {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const d = new FormData(form);
    const name = String(d.get("name"));
    const who = String(d.get("who"));
    const message = String(d.get("message"));
    if (message.trim().length < 2) return setError("Write a message first.");
    setError("");
    const text = `Hi De’trybe, I’m ${name} (${who.toLowerCase()}).\n\n${message}`;
    const url = via === "whatsapp" ? whatsappLink(text) : mailtoLink(`Website message from ${name}`, text);
    window.open(url, "_blank", "noopener");
  }

  return (
    <form ref={formRef} onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} className="flex flex-col gap-3">
      <div>
        <label htmlFor="c-name" className={fieldLabel}>Your name</label>
        <input id="c-name" name="name" required autoComplete="name" className={fieldInput} />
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
      <button type="submit" className={btnWhatsApp}>
        Send on WhatsApp
      </button>
      <button type="button" onClick={() => send("email")} className={btnOutline}>
        Send by email
      </button>
      {error && <p role="alert" className="text-sm text-blush-ink">{error}</p>}
    </form>
  );
}

"use client";

import { useId, useState } from "react";
import { btnPrimary, fieldInput } from "./ui";

export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("sending");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setStatus("done");
      setMessage("You’re on the list. Welcome to the tribe!");
    } else {
      setStatus("error");
      setMessage(data.error ?? "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-plum">
        Email address
      </label>
      <div className="flex flex-wrap gap-2.5">
        <input id={id} name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={`${fieldInput} h-12 min-w-0 flex-[1_1_200px]`} />
        <button type="submit" disabled={status === "sending"} className={btnPrimary}>
          {status === "sending" ? "Signing up…" : "Sign up"}
        </button>
      </div>
      <p role="status" className={`min-h-5 text-sm ${status === "error" ? "text-blush-ink" : "text-purple"}`}>
        {message}
      </p>
    </form>
  );
}

import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

// Adds an email to the Mailchimp audience.
// Needs MAILCHIMP_API_KEY (ends in -us21 or similar) and MAILCHIMP_AUDIENCE_ID.
const schema = z.object({ email: z.string().trim().email("Enter a valid email") });

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });

  const key = process.env.MAILCHIMP_API_KEY;
  const list = process.env.MAILCHIMP_AUDIENCE_ID;
  if (!key || !list) {
    return NextResponse.json({ error: "Sign-up isn’t open yet. Follow us on Instagram @detrybeacademy for now." }, { status: 503 });
  }

  const email = parsed.data.email.toLowerCase();
  const dc = key.split("-")[1];
  const hash = crypto.createHash("md5").update(email).digest("hex");
  // PUT = add or update, so signing up twice isn't an error.
  const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${list}/members/${hash}`, {
    method: "PUT",
    headers: {
      Authorization: `Basic ${Buffer.from(`any:${key}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email_address: email, status_if_new: "subscribed" }),
  });
  if (!res.ok) {
    console.error("[newsletter] Mailchimp error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn’t sign you up. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

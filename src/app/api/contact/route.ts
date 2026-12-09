import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { emailConfigured, esc, sendEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email"),
  who: z.string().trim().max(60).optional(),
  message: z.string().trim().min(2, "Write a message").max(5000),
  company: z.string().optional(), // spam trap
});

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  const d = parsed.data;
  if (d.company) return NextResponse.json({ ok: true }); // bot: pretend it worked

  const to = process.env.ADMIN_EMAIL;
  if (!to || !emailConfigured()) {
    return NextResponse.json({ error: "Messages can’t be sent from here yet. Please reach us on WhatsApp or Instagram." }, { status: 503 });
  }

  const sent = await sendEmail({
    to,
    replyTo: d.email,
    subject: `Website message from ${d.name}${d.who ? ` (${d.who})` : ""}`,
    html: `<p><strong>${esc(d.name)}</strong> (${esc(d.email)}) · ${esc(d.who)}</p><p>${esc(d.message).replace(/\n/g, "<br/>")}</p>`,
  });
  if (!sent) return NextResponse.json({ error: "Your message didn’t send. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

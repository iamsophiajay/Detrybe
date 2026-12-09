import { NextResponse, type NextRequest } from "next/server";
import { esc, sendEmail } from "@/lib/email";
import { isValidSignature, paystackConfigured, verifyTransaction } from "@/lib/paystack";
import { site, formatNaira } from "@/content/site";

// Paystack calls this URL when a payment succeeds.
// Set it in Paystack: Settings → API Keys & Webhooks → Webhook URL
//   https://YOUR-DOMAIN/api/paystack/webhook
export async function POST(req: NextRequest) {
  if (!paystackConfigured()) return NextResponse.json({ ok: false }, { status: 503 });

  const raw = await req.text();
  if (!isValidSignature(raw, req.headers.get("x-paystack-signature"))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const event = JSON.parse(raw) as { event: string; data: { reference: string } };
  if (event.event !== "charge.success") return NextResponse.json({ ok: true });

  // Double-check with Paystack before acting on it.
  const tx = await verifyTransaction(event.data.reference);
  if (!tx || tx.status !== "success") return NextResponse.json({ ok: true });

  const m = (tx.metadata ?? {}) as Record<string, string>;
  const firstName = String(m.full_name ?? "").split(" ")[0] || "there";
  const amount = formatNaira(tx.amount / 100);
  const planLabel = m.plan === "personal" ? "personal coaching fee" : "general coaching fee";

  // Note: Paystack may send the same event more than once. Once a database is
  // added, store the reference and skip events already handled.
  await sendEmail({
    to: tx.customer.email,
    subject: `You’re in! Welcome to ${site.name}`,
    html: `
      <p>Hi ${esc(firstName)},</p>
      <p>Thank you for applying to <strong>${esc(m.program_name)}</strong>. We’ve received your ${planLabel} of <strong>${amount}</strong>.</p>
      <p>Payment reference: ${esc(tx.reference)}</p>
      <p><strong>What happens next</strong></p>
      <ol>
        <li>Keep this email as your receipt.</li>
        <li>Join the community WhatsApp group (we’ll send you the link).</li>
        <li>Look out for your onboarding details.</li>
      </ol>
      <p>Welcome to the tribe,<br/>${site.name}</p>`,
  });

  if (process.env.ADMIN_EMAIL) {
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      replyTo: tx.customer.email,
      subject: `New paid application: ${m.full_name} (${m.program_name})`,
      html: `
        <p><strong>${esc(m.full_name)}</strong> paid the ${planLabel}: ${amount}.</p>
        <ul>
          <li>Program: ${esc(m.program_name)}</li>
          <li>Email: ${esc(tx.customer.email)}</li>
          <li>WhatsApp: ${esc(m.phone)}</li>
          <li>Country: ${esc(m.country)}</li>
          <li>Age: ${esc(m.age_range)}</li>
          <li>Starting point: ${esc(m.level)}</li>
          <li>CV / portfolio: ${esc(m.cv_link) || "none"}</li>
          <li>Newsletter: ${m.marketing_opt_in ? "yes" : "no"}</li>
          <li>Reference: ${esc(tx.reference)}</li>
        </ul>
        <p><strong>Why she wants to join:</strong><br/>${esc(m.reason)}</p>`,
    });
  }

  return NextResponse.json({ ok: true });
}

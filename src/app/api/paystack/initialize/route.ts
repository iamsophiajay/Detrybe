import { NextResponse, type NextRequest } from "next/server";
import { applicationSchema } from "@/lib/application";
import { initializeTransaction, newReference, paystackConfigured } from "@/lib/paystack";
import { coachingPlans, getProgram } from "@/content/programs";

// Starts a Paystack payment for an application.
// The amount is worked out here from the program, never taken from the browser.
export async function POST(req: NextRequest) {
  if (!paystackConfigured()) {
    return NextResponse.json({ error: "Online payment isn’t set up yet. Please contact us on WhatsApp." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check your details." }, { status: 400 });
  }
  const app = parsed.data;

  const program = getProgram(app.programSlug);
  if (!program) return NextResponse.json({ error: "That program wasn’t found." }, { status: 400 });

  const naira = program.prices[app.plan];
  if (!naira || naira <= 0) {
    return NextResponse.json({ error: "Fees for this program aren’t published yet. Please contact us." }, { status: 400 });
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? req.nextUrl.origin;
  const reference = newReference();

  try {
    const tx = await initializeTransaction({
      email: app.email,
      amountKobo: Math.round(naira * 100),
      reference,
      callbackUrl: `${origin}/apply/success`,
      metadata: {
        program_slug: program.slug,
        program_name: program.name,
        plan: app.plan,
        full_name: app.fullName,
        phone: app.phone,
        country: app.country,
        age_range: app.ageRange,
        level: app.level,
        reason: app.reason,
        cv_link: app.cvLink,
        marketing_opt_in: app.marketingOptIn,
        // Shown on the Paystack dashboard
        custom_fields: [
          { display_name: "Name", variable_name: "full_name", value: app.fullName },
          { display_name: "Program", variable_name: "program", value: program.name },
          { display_name: "Coaching", variable_name: "plan", value: coachingPlans[app.plan].label },
          { display_name: "WhatsApp", variable_name: "phone", value: app.phone },
        ],
      },
    });
    return NextResponse.json({ authorizationUrl: tx.authorization_url, reference: tx.reference });
  } catch (err) {
    console.error("[paystack] initialize failed", err);
    return NextResponse.json({ error: "We couldn’t start the payment. Please try again." }, { status: 502 });
  }
}

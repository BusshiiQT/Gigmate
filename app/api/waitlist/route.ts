// app/api/waitlist/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_EMAIL_LENGTH = 254;

function isValidEmail(email: string) {
  return (
    email.length <= MAX_EMAIL_LENGTH &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function getEmail(body: unknown): string {
  if (typeof body !== "object" || body === null || !("email" in body)) return "";
  return typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
}

async function sendWelcomeEmail(email: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const from = process.env.MAIL_FROM || "GigMate <hello@hectorvirrey.com>";
  const brand = process.env.BRAND_NAME || "GigMate";

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: email,
      subject: `Welcome to ${brand} — See your true profit`,
      html: `<!doctype html><html><body>
      <h2>Thanks for joining ${brand} 👋</h2>
      <p>${brand} helps gig workers track true profit after fuel, mileage, and taxes.</p>
    </body></html>`,
    });
    if (error) console.error("Waitlist welcome email failed:", error);
  } catch (error: unknown) {
    console.error("Waitlist welcome email failed:", error);
  }
}

export async function POST(req: NextRequest) {
  const email = getEmail(await req.json().catch(() => null));
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    console.error("Waitlist is missing its Supabase configuration.");
    return NextResponse.json(
      { error: "The waitlist is unavailable right now. Please try again later." },
      { status: 500 }
    );
  }

  // Service role: the table has RLS enabled and no public policies.
  const admin = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rows come back only for addresses that were not already on the list.
  const { data: added, error } = await admin
    .from("waitlist_emails")
    .upsert({ email }, { onConflict: "email", ignoreDuplicates: true })
    .select("email");

  if (error) {
    console.error("Waitlist signup failed:", error);
    return NextResponse.json(
      { error: "We couldn’t save your email. Please try again later." },
      { status: 500 }
    );
  }

  // Email new signups only, so repeat requests can't be used to spam someone.
  if (added.length > 0) await sendWelcomeEmail(email);

  return NextResponse.json({ ok: true });
}

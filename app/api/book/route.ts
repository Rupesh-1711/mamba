import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const interest = clean(body.interest, 80);
  const date = clean(body.date, 20);
  const idea = clean(body.idea, 3000);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ ok: false, error: "Please check your name, email and phone." }, { status: 422 });
  }

  // TODO: deliver the enquiry. Wire one of these before launch:
  //  - Resend / Nodemailer email to the studio inbox
  //  - Google Sheets / Airtable / Zoho CRM webhook
  console.log("[booking]", { name, email, phone, interest, date, idea });

  return NextResponse.json({ ok: true });
}

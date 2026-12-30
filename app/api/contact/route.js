import { NextResponse } from "next/server";

/**
 * Website enquiries. Forwards each enquiry to a webhook so it lands in our CRM; with the
 * TalkForGrow "Generic webhook" integration it becomes a contact you can reply to on WhatsApp.
 *
 * Configure on the host (server-only, never shipped to the browser):
 *   CONTACT_WEBHOOK_URL = https://<talkforgrow-api>/api/hooks/<token>
 *
 * Without it the route answers 503 and the form falls back to opening the visitor's email app.
 */
const clean = (v, max = 2000) => String(v ?? "").trim().slice(0, max);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    company: clean(body.company, 160),
    interest: clean(body.interest, 80),
    product: clean(body.product, 60),
    message: clean(body.message, 4000),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || lead.phone.replace(/\D/g, "").length < 8 || !lead.message) {
    return NextResponse.json({ error: "Please fill in your name, a valid email, your phone number and a message." }, { status: 400 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "website_enquiry",
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        tags: ["website-enquiry", ...(lead.product ? [lead.product] : [])],
        traits: { company: lead.company, interest: lead.interest, product: lead.product, source: "scaledesktechnology.com" },
        properties: { message: lead.message, interest: lead.interest, product: lead.product },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}

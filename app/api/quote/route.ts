import { NextResponse } from "next/server";
import { Resend } from "resend";

/* Quote-request handler. Emails the lead to the sales inbox via Resend.
   Without RESEND_API_KEY it logs the lead and still succeeds, so the
   form works in development and never blocks a prospect. */

interface QuoteBody {
  name?: string;
  email?: string;
  country?: string;
  units?: string;
  buyerType?: string;
  timeline?: string;
  message?: string;
  interest?: string;
}

export async function POST(req: Request) {
  let body: QuoteBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  if (!name || !email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: "Name and a valid email are required." },
      { status: 422 },
    );
  }

  const summary = [
    `New quote request — Micromansions`,
    ``,
    `Name:      ${name}`,
    `Email:     ${email}`,
    `Country:   ${body.country ?? "—"}`,
    `Buyer:     ${body.buyerType ?? "—"}`,
    `Units:     ${body.units ?? "—"}`,
    `Timeline:  ${body.timeline ?? "—"}`,
    `Interest:  ${body.interest ?? "General enquiry"}`,
    ``,
    `Message:`,
    body.message?.trim() || "—",
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const resend = new Resend(key);
      const sent = await resend.emails.send({
        from: process.env.QUOTE_FROM ?? "Micromansions <onboarding@resend.dev>",
        to: process.env.QUOTE_TO ?? "Wealth@FarmMansions.in",
        replyTo: email,
        subject: `Quote request — ${name}${
          body.country ? ` (${body.country})` : ""
        }`,
        text: summary,
      });
      if (sent.error) {
        console.error("[quote] resend error:", sent.error);
        return NextResponse.json(
          { error: "Could not send right now." },
          { status: 502 },
        );
      }
    } catch (err) {
      console.error("[quote] send failed:", err);
      return NextResponse.json(
        { error: "Could not send right now." },
        { status: 502 },
      );
    }
  } else {
    console.log("[quote] RESEND_API_KEY not set — lead logged only:\n" + summary);
  }

  return NextResponse.json({ ok: true });
}

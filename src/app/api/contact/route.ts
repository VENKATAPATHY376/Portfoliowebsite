import { NextResponse } from "next/server";
import { profile } from "@/data/profile";

export const runtime = "nodejs";

// Best-effort limiter: 5 messages per IP per 10 minutes. It resets when the serverless instance recycles.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (text(body.website)) return NextResponse.json({ ok: true });

  const name = text(body.name).replace(/[\r\n]+/g, " ");
  const email = text(body.email);
  const message = text(body.message);

  if (!name || name.length > 100) return fail("Please enter your name.", 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.", 400);
  if (message.length < 10) return fail("Please write a little more in your message.", 400);
  if (message.length > 2000) return fail("Please keep your message under 2000 characters.", 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("Too many messages. Please try again later.", 429);

  const key = process.env.RESEND_API_KEY;
  if (!key) return fail("not_configured", 503);
  const from = process.env.CONTACT_FROM?.trim() || "Portfolio <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`
    })
  });

  if (!res.ok) {
    const result = await res.json().catch(() => null) as { message?: unknown; name?: unknown } | null;
    const details = typeof result?.message === "string" ? result.message : "";
    const error = process.env.NODE_ENV === "development" && details
      ? `Resend rejected the message (${res.status}): ${details}`
      : "Couldn't send your message. Please email me directly.";
    return fail(error, 502);
  }
  return NextResponse.json({ ok: true });
}

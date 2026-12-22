import { INTERESTS, PREFERENCES } from "@/lib/contact";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const refuse = (status: number, reason: string) => Response.json({ reason }, { status });

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/**
 * The contact page's enquiry, handed to the sales team's webhook. Answers "ok"
 * only once that webhook has accepted it; with none configured it says so.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 6000) return refuse(413, "too-large");

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return refuse(400, "malformed");
    body = parsed as Record<string, unknown>;
  } catch {
    return refuse(400, "malformed");
  }
  if (body.website) return refuse(400, "automated");

  const name = text(body.name, 120);
  const email = text(body.email, 254);
  const phone = text(body.phone, 40);
  const country = text(body.country, 80);
  const message = text(body.message, 2000);
  const interest = text(body.interest, 40);
  const prefer = text(body.prefer, 40);

  if (!name) return refuse(422, "name");
  if (!EMAIL.test(email)) return refuse(422, "email");
  if (interest && !(INTERESTS as readonly string[]).includes(interest)) return refuse(400, "interest");
  if (prefer && !(PREFERENCES as readonly string[]).includes(prefer)) return refuse(400, "prefer");
  if (prefer && prefer !== "Email" && !phone) return refuse(422, "phone");

  const webhook = process.env.REQUEST_WEBHOOK_URL;
  if (!webhook) return refuse(503, "closed");

  try {
    const delivery = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: "contact",
        name,
        email,
        phone,
        country,
        interest,
        prefer,
        message,
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!delivery.ok) return refuse(502, "undelivered");
  } catch {
    return refuse(502, "undelivered");
  }
  return Response.json({ ok: true });
}

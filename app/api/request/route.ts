import { unitsOn } from "@/lib/building";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "access", or the code of a residence that exists, such as "22A". */
function knownSubject(value: unknown): value is string {
  if (value === "access") return true;
  if (typeof value !== "string" || !/^\d{2}[A-D]$/.test(value)) return false;
  return unitsOn(Number(value.slice(0, 2))).some((unit) => unit.code === value);
}

const refuse = (status: number, reason: string) => Response.json({ reason }, { status });

/**
 * Hands a request to the sales team's webhook. Answers "ok" only once that
 * webhook has accepted it; with none configured it says so instead.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 2000) return refuse(413, "too-large");

  let body: { email?: unknown; subject?: unknown; website?: unknown };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return refuse(400, "malformed");
    body = parsed;
  } catch {
    return refuse(400, "malformed");
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return refuse(422, "email");
  if (!knownSubject(body.subject)) return refuse(400, "subject");
  if (body.website) return refuse(400, "automated");

  const webhook = process.env.REQUEST_WEBHOOK_URL;
  if (!webhook) return refuse(503, "closed");

  try {
    const delivery = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        subject: body.subject,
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

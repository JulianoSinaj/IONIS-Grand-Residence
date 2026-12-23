import { EMAIL, INTERESTS, PHONE } from "@/lib/contact";
import { findCountry } from "@/lib/countries";
import { isLang, LANGUAGES } from "@/lib/languages";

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

  const name = text(body.name, 60);
  const surname = text(body.surname, 60);
  const email = text(body.email, 254);
  const prefix = findCountry(text(body.prefix, 2));
  const phone = text(body.phone, 20);
  const country = findCountry(text(body.country, 2));
  const message = text(body.message, 2000);
  const interest = text(body.interest, 40);
  const language = text(body.language, 2);

  if (!name) return refuse(422, "name");
  if (!EMAIL.test(email)) return refuse(422, "email");
  // Surname, phone and country are the visitor's choice. A number that is given must be one the team can dial.
  if (phone && !prefix) return refuse(422, "prefix");
  if (phone && !PHONE.test(phone)) return refuse(422, "phone");
  if (!(INTERESTS as readonly string[]).includes(interest)) return refuse(422, "interest");
  if (body.consent !== true) return refuse(422, "consent");

  const webhook = process.env.REQUEST_WEBHOOK_URL;
  if (!webhook) return refuse(503, "closed");

  try {
    const delivery = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: "contact",
        name,
        surname,
        email,
        phone: phone && prefix ? `${prefix.dial} ${phone}` : "",
        country: country?.label ?? "",
        interest,
        message,
        // The language the visitor was reading, so the team can answer in it.
        language: isLang(language) ? LANGUAGES[language].name : "",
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

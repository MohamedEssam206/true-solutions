import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { validateContact, type ContactPayload } from "@/lib/contactForm";
import { MailNotConfiguredError, sendContactEmail } from "@/server/mailer";
import { createRateLimiter } from "@/server/rateLimit";

export const runtime = "nodejs";

/** Each visitor (by IP) may send this many requests per window. */
const isAllowed = createRateLimiter(5, 10 * 60 * 1000);

/** Hard cap on the request body before parsing (the limits per field are far lower). */
const MAX_BODY_BYTES = 10_000;

type ApiError = "forbidden" | "invalid" | "rateLimited" | "unavailable";

function reply(status: number, error?: ApiError) {
  return NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });
}

function clientIp(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/** Browsers always send Origin on POST; refuse requests posted from other websites. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still validated and rate limited
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function parsePayload(raw: unknown): ContactPayload | null {
  if (typeof raw !== "object" || raw === null) return null;
  const body = raw as Record<string, unknown>;
  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : null);
  const [name, contact, message, website, locale] = ["name", "contact", "message", "website", "locale"].map(text);
  if (name === null || contact === null || message === null || locale === null || !isLocale(locale)) return null;
  return { name, contact, message, locale, website: website ?? "" };
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return reply(403, "forbidden");
  if (!isAllowed(clientIp(request))) return reply(429, "rateLimited");

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) return reply(400, "invalid");

  let payload: ContactPayload | null = null;
  try {
    payload = parsePayload(JSON.parse(rawBody));
  } catch {
    payload = null;
  }
  if (!payload || validateContact(payload) !== "ok") return reply(400, "invalid");

  // the spam trap was filled: pretend success, send nothing
  if (payload.website.trim() !== "") return reply(200);

  try {
    await sendContactEmail(payload, getDictionary(payload.locale).contact.form.subject);
    return reply(200);
  } catch (error) {
    // log the reason only, never the visitor's data or credentials
    const reason = error instanceof MailNotConfiguredError ? error.message : String((error as { code?: unknown })?.code ?? "unknown error");
    console.error("[contact] send failed:", reason);
    return reply(503, "unavailable");
  }
}

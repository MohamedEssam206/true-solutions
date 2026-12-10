import type { Locale } from "@/i18n/config";

/**
 * Contact request rules shared by the browser form and the /api/contact server route,
 * so both sides validate exactly the same way.
 */
export interface ContactRequest {
  name: string;
  contact: string;
  message: string;
}

export const CONTACT_LIMITS = { name: 100, contact: 120, message: 3000 } as const;

export const CONTACT_API_PATH = "/api/contact/"; // trailing slash matches next.config trailingSlash

export type ContactValidation = "ok" | "required" | "tooLong";

export function validateContact(request: ContactRequest): ContactValidation {
  const fields = Object.keys(CONTACT_LIMITS) as (keyof ContactRequest)[];
  if (fields.some((field) => request[field].trim() === "")) return "required";
  if (fields.some((field) => request[field].length > CONTACT_LIMITS[field])) return "tooLong";
  return "ok";
}

/** Body the form sends to the API. `website` is the spam trap: people leave it empty. */
export interface ContactPayload extends ContactRequest {
  locale: Locale;
  website: string;
}

export type ContactSendResult = "sent" | "failed" | "rateLimited";

/** Give up after this long so the form never stays stuck on "sending". */
const SEND_TIMEOUT_MS = 15000;

/** Browser side: posts the request to our own API. */
export async function sendContactRequest(payload: ContactPayload): Promise<ContactSendResult> {
  const response = await fetch(CONTACT_API_PATH, {
    method: "POST",
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (response.status === 429) return "rateLimited";
  return response.ok ? "sent" : "failed";
}

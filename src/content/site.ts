/**
 * Company contact details: the single place to change them.
 * Every component reads from here, so nothing is hard-coded twice.
 */
export const site = {
  name: "True Solutions",
  url: "https://truesolutions.example", // TODO: replace with the real domain once it is bought
  whatsapp: {
    /** International format, digits only, as wa.me expects. */
    number: "201064286942",
    display: "+20 10 6428 6942",
  },
  phone: {
    number: "+201012519946",
    display: "+20 10 1251 9946",
  },
  email: "truesolutions.support@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61597048485205&locale=ar_AR",
} as const;

/** Longest message we pass to WhatsApp (keeps the URL well under browser limits). */
const WHATSAPP_MAX_TEXT = 1500;

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text.slice(0, WHATSAPP_MAX_TEXT))}`;
}

export const phoneLink = `tel:${site.phone.number}`;

export const emailLink = `mailto:${site.email}`;

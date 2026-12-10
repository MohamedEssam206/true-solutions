"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { CONTACT_LIMITS, sendContactRequest, validateContact, type ContactRequest } from "@/lib/contactForm";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "failed" | "rateLimited" | "required" | "tooLong";

const ERROR_STATUSES: Status[] = ["failed", "rateLimited", "required", "tooLong"];

/** Sends the visitor's request to the company inbox through /api/contact. */
export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary["contact"]["form"] }) {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "");
    const request: ContactRequest = { name: field("name"), contact: field("contact"), message: field("message") };

    const validation = validateContact(request);
    if (validation !== "ok") {
      setStatus(validation);
      const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]"));
      fields.find((input) => input.value.trim() === "" || input.value.length > input.maxLength)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const result = await sendContactRequest({ ...request, locale, website: field("website") });
      setStatus(result);
      if (result === "sent") form.reset();
    } catch {
      setStatus("failed");
    }
  };

  const messages: Partial<Record<Status, string>> = {
    sent: t.sent,
    failed: t.failed,
    rateLimited: t.rateLimited,
    required: t.required,
    tooLong: t.tooLong,
  };
  const isError = ERROR_STATUSES.includes(status);

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label className={styles.field} data-reveal>
        <span>{t.name}</span>
        <input name="name" required autoComplete="name" maxLength={CONTACT_LIMITS.name} />
      </label>
      <label className={styles.field} data-reveal>
        <span>{t.contact}</span>
        <input name="contact" required autoComplete="email" maxLength={CONTACT_LIMITS.contact} />
      </label>
      <label className={styles.field} data-reveal>
        <span>{t.message}</span>
        <textarea name="message" required maxLength={CONTACT_LIMITS.message} />
      </label>
      {/* spam trap: people never see or fill this field */}
      <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div data-reveal>
        <Button type="submit" variant="primary" arrow disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </Button>
      </div>
      <p className={`${styles.status} ${isError ? styles.error : ""}`} role="status" aria-live="polite">
        {messages[status] ?? ""}
      </p>
    </form>
  );
}

import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import type { ContactRequest } from "@/lib/contactForm";

/**
 * Sends contact requests to the company inbox through Gmail SMTP.
 * Credentials come only from environment variables (see .env.example) and never reach the browser.
 */
interface MailConfig {
  user: string;
  appPassword: string;
  to: string;
}

export class MailNotConfiguredError extends Error {
  constructor() {
    super("Mail is not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.");
  }
}

function readConfig(): MailConfig {
  const user = process.env.GMAIL_USER?.trim();
  // Google shows app passwords in groups of four; spaces are not part of the password
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !appPassword) throw new MailNotConfiguredError();
  return { user, appPassword, to: process.env.CONTACT_TO_EMAIL?.trim() || user };
}

let transporter: Transporter | null = null;

function getTransporter(config: MailConfig): Transporter {
  transporter ??= nodemailer.createTransport({
    service: "gmail",
    auth: { user: config.user, pass: config.appPassword },
  });
  return transporter;
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

/** Single line, no control characters: safe inside a subject line. */
function oneLine(value: string): string {
  return value.replace(/[\r\n\t\u0000-\u001f]+/g, " ").trim();
}

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]+$/;

export async function sendContactEmail(request: ContactRequest, subject: string): Promise<void> {
  const config = readConfig();
  const name = oneLine(request.name);
  const contact = oneLine(request.contact);
  const message = request.message.trim();

  const rows: [string, string][] = [
    ["Name / الاسم", name],
    ["Contact / التواصل", contact],
    ["Message / الرسالة", message],
  ];

  await getTransporter(config).sendMail({
    from: { name: "True Solutions Website", address: config.user },
    to: config.to,
    // answering the email goes straight to the visitor when they left an email address
    replyTo: EMAIL_PATTERN.test(contact) ? { name, address: contact } : undefined,
    subject: `${oneLine(subject)} — ${name}`,
    text: rows.map(([label, value]) => `${label}:\n${value}`).join("\n\n"),
    html: `<table dir="auto" cellpadding="8" style="font-family:Arial,sans-serif;border-collapse:collapse">${rows
      .map(
        ([label, value]) =>
          `<tr><th align="start" style="vertical-align:top;color:#555">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
      )
      .join("")}</table>`,
  });
}

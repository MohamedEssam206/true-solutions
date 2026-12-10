import type { Dictionary } from "@/i18n/getDictionary";
import { emailLink, phoneLink, site, whatsappLink } from "@/content/site";
import { Icon, type IconName } from "./Icon";
import styles from "./ContactList.module.css";

interface ContactItem {
  icon: IconName;
  label: string;
  href?: string;
  external?: boolean;
  /** Numbers and addresses in Latin script keep their left-to-right order inside Arabic text. */
  ltr?: boolean;
  tone?: "whatsapp" | "phone";
}

function contactItems(t: Dictionary): ContactItem[] {
  return [
    { icon: "whatsapp", label: site.whatsapp.display, href: whatsappLink(t.whatsapp.greeting), external: true, ltr: true, tone: "whatsapp" },
    { icon: "phone", label: t.contact.call, href: phoneLink, tone: "phone" },
    { icon: "mail", label: site.email, href: emailLink, ltr: true },
    { icon: "pin", label: t.contact.addressValue },
  ];
}

/** WhatsApp number, "call us", email and address — each with its icon. */
export function ContactList({ t, compact = false }: { t: Dictionary; compact?: boolean }) {
  return (
    <ul className={`${styles.list} ${compact ? styles.compact : ""}`}>
      {contactItems(t).map((item) => {
        const content = (
          <>
            <span className={`${styles.icon} ${item.tone ? styles[item.tone] : ""}`}>
              <Icon name={item.icon} size={compact ? 17 : 20} />
            </span>
            <span className={item.ltr ? "ltr" : undefined}>{item.label}</span>
          </>
        );
        return (
          <li key={item.icon} data-reveal={compact ? undefined : ""}>
            {item.href ? (
              <a className={styles.row} href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {content}
              </a>
            ) : (
              <span className={styles.row}>{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Round social icons: Facebook page and WhatsApp chat. */
export function SocialLinks({ t }: { t: Dictionary }) {
  return (
    <div className={styles.socials}>
      <a className={`${styles.social} ${styles.facebook}`} href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label={t.contact.facebook}>
        <Icon name="facebook" />
      </a>
      <a className={`${styles.social} ${styles.whatsappSocial}`} href={whatsappLink(t.whatsapp.greeting)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp.aria}>
        <Icon name="whatsapp" />
      </a>
    </div>
  );
}

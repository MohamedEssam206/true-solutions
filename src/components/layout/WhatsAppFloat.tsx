import type { Dictionary } from "@/i18n/getDictionary";
import { whatsappLink } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import styles from "./WhatsAppFloat.module.css";

/** Always-visible WhatsApp chat button with a pre-filled greeting. */
export function WhatsAppFloat({ t }: { t: Dictionary }) {
  return (
    <a className={styles.float} href={whatsappLink(t.whatsapp.greeting)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp.aria}>
      <Icon name="whatsapp" size={26} />
      <span className={styles.label}>{t.whatsapp.label}</span>
    </a>
  );
}

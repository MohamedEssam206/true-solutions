import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { ContactList, SocialLinks } from "@/components/ui/ContactList";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

export function Contact({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band" id="contact">
      <div className={`wrap ${styles.layout}`}>
        <div>
          <p className="tag" data-reveal>
            {t.contact.tag}
          </p>
          <SplitHeading text={t.contact.title} />
          <p className={`lead ${styles.lead}`} data-reveal>
            {t.contact.lead}
          </p>
          <ContactList t={t} />
          <div className={styles.follow} data-reveal>
            <span>{t.contact.follow}</span>
            <SocialLinks t={t} />
          </div>
        </div>
        <ContactForm locale={locale} t={t.contact.form} />
      </div>
    </section>
  );
}

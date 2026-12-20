import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { services } from "@/content/services";
import { technologies } from "@/content/technologies";
import { sectionPath, servicePath } from "@/lib/routes";
import { FeatureHead } from "@/components/ui/FeatureHead";
import { ServiceShowcase, type ShowcaseItem } from "./ServiceShowcase";
import styles from "./Services.module.css";

/** Services: numbered list beside a showcase panel for the selected service. */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const items: ShowcaseItem[] = services.map((service) => ({
    slug: service.slug,
    icon: service.icon,
    title: service.title[locale],
    subtitle: service.title[otherLocale],
    subtitleLang: otherLocale,
    text: service.text[locale],
    tags: service.technologies.map((id) => technologies[id].name),
    href: servicePath(locale, service.slug),
  }));

  return (
    <section className={`band ${styles.services}`} id="services">
      <div className="wrap">
        <FeatureHead
          tag={t.services.tag}
          title={t.services.title}
          lead={t.services.lead}
          link={{ href: sectionPath(locale, "contact"), label: t.services.cta }}
          watermark={t.services.watermark}
        />
        <ServiceShowcase
          items={items}
          labels={{ expertise: t.services.expertise, list: t.services.listLabel, learnMore: t.services.learnMore }}
        />
      </div>
    </section>
  );
}

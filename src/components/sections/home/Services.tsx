import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { services, type ServiceMock } from "@/content/services";
import { sectionPath, servicePath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Services.module.css";

function ServiceArt({ kind }: { kind: ServiceMock }) {
  if (kind === "code") {
    return (
      <div className={`${styles.mock} ${styles.code}`} aria-hidden="true">
        <u>$</u> npm run test{"\n"}
        <b>✓</b> all tests passed{"\n"}
        <u>$</u> deploy --prod{"\n"}
        <b>✓</b> live — online
      </div>
    );
  }
  return (
    <div className={styles.mock} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

/** Bento grid of services, ending with an invitation card. */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <SectionHead tag={t.services.tag} title={t.services.title} lead={t.services.lead} />
        <div className={styles.bento}>
          {services.map((service) => (
            <Card
              key={service.slug}
              entrance="tilt"
              icon={service.icon}
              title={service.title[locale]}
              text={service.text[locale]}
              wide={!!service.mock}
              art={service.mock && <ServiceArt kind={service.mock} />}
              href={servicePath(locale, service.slug)}
              linkLabel={t.services.learnMore}
            />
          ))}
          <article className={styles.invite} data-card3d>
            <h3>{t.services.customTitle}</h3>
            <p>{t.services.customText}</p>
            <Button href={sectionPath(locale, "contact")} variant="inverse">
              {t.services.customCta}
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}

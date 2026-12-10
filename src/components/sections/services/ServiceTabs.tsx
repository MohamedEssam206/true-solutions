import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { services } from "@/content/services";
import { servicePath } from "@/lib/routes";
import { Icon } from "@/components/ui/Icon";
import styles from "./Service.module.css";

/** Tabs to jump between the service pages; the current one is highlighted. */
export function ServiceTabs({ locale, label, current }: { locale: Locale; label: string; current: string }) {
  return (
    <nav className={styles.tabsBar} aria-label={label}>
      <ul className={`wrap ${styles.tabs}`}>
        {services.map((service) => {
          const active = service.slug === current;
          return (
            <li key={service.slug}>
              <Link href={servicePath(locale, service.slug)} className={styles.tab} aria-current={active ? "page" : undefined}>
                <Icon name={service.icon} size={18} />
                {service.title[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

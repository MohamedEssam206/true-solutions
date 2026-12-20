import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { SplitHeading } from "./SplitHeading";
import styles from "./FeatureHead.module.css";

interface FeatureHeadProps {
  tag: string;
  title: string;
  lead: string;
  link: { href: string; label: string };
  /** Huge outlined word behind the heading (decorative, Latin letters). */
  watermark: string;
  /** Optional small visual shown above the paragraph. */
  badge?: ReactNode;
}

/**
 * Large editorial section heading: tag and title on the start side,
 * a short paragraph and an underlined link on the end side.
 */
export function FeatureHead({ tag, title, lead, link, watermark, badge }: FeatureHeadProps) {
  return (
    <div className={styles.head}>
      <span className={styles.watermark} aria-hidden="true">
        {watermark}
      </span>
      <div className={styles.titleCol}>
        <p className={styles.tag} data-reveal>
          {tag}
        </p>
        <SplitHeading text={title} className={styles.title} />
      </div>
      <div className={styles.side} data-reveal>
        {badge}
        <p>{lead}</p>
        <Link href={link.href} className={styles.link}>
          {link.label}
          <Icon name="arrow" size={16} className={styles.linkIcon} />
        </Link>
      </div>
    </div>
  );
}

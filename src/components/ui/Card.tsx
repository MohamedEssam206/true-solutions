import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./Card.module.css";

interface CardProps {
  icon?: IconName;
  title: string;
  text: string;
  wide?: boolean;
  /** Decorative illustration shown in the card's corner. */
  art?: ReactNode;
  /** How the card enters: "reveal" fades up, "tilt" tips up in 3D in a batch. */
  entrance?: "reveal" | "tilt";
  /** Makes the whole card a link; `linkLabel` is shown as a small call to action. */
  href?: string;
  linkLabel?: string;
}

export function Card({ icon, title, text, wide, art, entrance = "reveal", href, linkLabel }: CardProps) {
  const entranceAttr = entrance === "tilt" ? { "data-card3d": "" } : { "data-reveal": "" };
  return (
    <article className={`${styles.card} ${wide ? styles.wide : ""} ${href ? styles.linked : ""}`} data-spotlight {...entranceAttr}>
      {art}
      {icon && (
        <div className={styles.icon}>
          <Icon name={icon} size={24} />
        </div>
      )}
      <h3>{href ? <Link href={href} className={styles.stretched}>{title}</Link> : title}</h3>
      <p>{text}</p>
      {href && linkLabel && (
        <span className={styles.more} aria-hidden="true">
          {linkLabel} <Icon name="arrow" size={16} className="flip-rtl" />
        </span>
      )}
    </article>
  );
}

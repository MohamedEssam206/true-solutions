import type { ReactNode } from "react";
import { SplitHeading } from "./SplitHeading";
import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  tag: string;
  title: string;
  lead?: string;
  /** Shown at the opposite end of the heading (e.g. a "see all" button). */
  action?: ReactNode;
}

export function SectionHead({ tag, title, lead, action }: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <div>
        <p className="tag" data-reveal>
          {tag}
        </p>
        <SplitHeading text={title} />
      </div>
      {lead && (
        <p className="lead" data-reveal>
          {lead}
        </p>
      )}
      {action && <div data-reveal>{action}</div>}
    </div>
  );
}

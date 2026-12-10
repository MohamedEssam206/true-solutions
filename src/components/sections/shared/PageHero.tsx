import { SplitHeading } from "@/components/ui/SplitHeading";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  tag: string;
  title: string;
  lead: string;
}

/** Opening band of the inner pages (About, Work). */
export function PageHero({ tag, title, lead }: PageHeroProps) {
  return (
    <header className={`band ${styles.hero}`}>
      <div className={`wrap ${styles.inner}`}>
        <p className="tag" data-reveal>
          {tag}
        </p>
        <SplitHeading as="h1" text={title} className={styles.title} />
        <p className="lead" data-reveal>
          {lead}
        </p>
      </div>
    </header>
  );
}

import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import styles from "./CtaBand.module.css";

interface CtaLink {
  href: string;
  label: string;
}

interface CtaBandProps {
  title: string;
  primary: CtaLink;
  secondary: CtaLink;
}

/** Closing call to action at the end of the inner pages. */
export function CtaBand({ title, primary, secondary }: CtaBandProps) {
  return (
    <section className={`band ${styles.band}`}>
      <div className="wrap">
        <SplitHeading text={title} />
        <div className={styles.actions} data-reveal>
          <Button href={primary.href} variant="primary" arrow>
            {primary.label}
          </Button>
          <Button href={secondary.href}>{secondary.label}</Button>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Button.module.css";

type Variant = "primary" | "ghost" | "inverse";

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  /** Show a trailing arrow (mirrored automatically in Arabic). */
  arrow?: boolean;
  className?: string;
}

type ButtonProps =
  | (CommonProps & { href: string; type?: never; disabled?: never })
  | (CommonProps & { href?: never; type?: "button" | "submit"; disabled?: boolean });

/** One button style for links and form buttons. Pulls toward the cursor (see Cursor). */
export function Button({ children, variant = "ghost", arrow = false, className, ...rest }: ButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Icon name="arrow" size={18} className="flip-rtl" />}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link className={classes} href={rest.href} data-magnetic>
        {content}
      </Link>
    );
  }
  return (
    <button className={classes} type={rest.type ?? "button"} disabled={rest.disabled} data-magnetic>
      {content}
    </button>
  );
}

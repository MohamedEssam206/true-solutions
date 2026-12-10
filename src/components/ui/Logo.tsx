import styles from "./Logo.module.css";

/** Brand colour of the logo badge, taken from the official logo artwork. */
export const LOGO_BRAND_COLOR = "#534ab7";

/** The brand mark: an outlined hexagon with a check, on the brand colour. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill={LOGO_BRAND_COLOR} />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7 31.26 13.5v13L20 33 8.74 26.5v-13z" strokeWidth="2.3" />
        <path d="M14.4 20l3.7 3.8L25.7 15" strokeWidth="3" />
      </g>
    </svg>
  );
}

/** Mark + company name. The name's first word is bold, the rest light (e.g. True Solutions). */
export function Logo({ name, size = 32 }: { name: string; size?: number }) {
  const [first, ...rest] = name.split(" ");
  return (
    <span className={styles.logo}>
      <LogoMark size={size} />
      <span>
        {first} <b>{rest.join(" ")}</b>
      </span>
    </span>
  );
}

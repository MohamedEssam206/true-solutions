import styles from "./BackgroundFx.module.css";

/** Two drifting colour glows over a fine grid, behind everything. */
export function BackgroundFx() {
  return (
    <div className={styles.fx} aria-hidden="true" data-bgfx>
      <i />
      <i />
    </div>
  );
}

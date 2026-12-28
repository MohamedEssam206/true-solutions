"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { whatsappLink } from "@/content/site";
import { onIntroDone } from "@/lib/introSignal";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/preferences";
import { pagePath, sectionPath } from "@/lib/routes";
import { RichText } from "@/lib/richText";
import { setScrollLocked } from "@/lib/scrollLock";
import { Icon } from "@/components/ui/Icon";
import styles from "./ConsultationPopup.module.css";

/** How long after the intro the offer appears. */
const SHOW_AFTER_MS = 6000;
/** After the visitor closes it, stay quiet for this long. */
const QUIET_FOR_MS = 7 * 24 * 60 * 60 * 1000;

function shouldShow(): boolean {
  if (readStorage(STORAGE_KEYS.consultShown, "session")) return false;
  const closedAt = Number(readStorage(STORAGE_KEYS.consultClosedAt));
  return !closedAt || Date.now() - closedAt > QUIET_FOR_MS;
}

/** "Free consultation" offer, shown once a visit (and not again for a week once closed). */
export function ConsultationPopup({ locale, t }: { locale: Locale; t: Dictionary }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const copy = t.consultation;

  useEffect(() => {
    if (!shouldShow()) return;
    let timer = 0;
    const stopWaiting = onIntroDone(() => {
      timer = window.setTimeout(() => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open || !shouldShow()) return;
        writeStorage(STORAGE_KEYS.consultShown, "1", "session");
        dialog.showModal();
        setScrollLocked(true);
      }, SHOW_AFTER_MS);
    });
    return () => {
      stopWaiting();
      window.clearTimeout(timer);
    };
  }, []);

  // fires for the close button, Escape and the actions below
  const onClose = () => {
    writeStorage(STORAGE_KEYS.consultClosedAt, String(Date.now()));
    setScrollLocked(false);
  };

  const close = () => dialogRef.current?.close();

  const goToForm = () => {
    close();
    const target = sectionPath(locale, "contact");
    // already on the home page: glide to the form; otherwise open it
    const contact = pathname === pagePath(locale, "home") ? document.getElementById("contact") : null;
    if (contact) requestAnimationFrame(() => contact.scrollIntoView({ behavior: "smooth" }));
    else router.push(target);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-lenis-prevent
      aria-labelledby="consult-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close(); // click on the backdrop
      }}
    >
      <div className={styles.panel}>
        <button type="button" className={styles.closeButton} aria-label={copy.close} onClick={close}>
          <Icon name="close" size={18} />
        </button>
        <div className={styles.glow} aria-hidden="true" />
        <span className={styles.badge}>
          <Icon name="gift" size={16} />
          {copy.badge}
        </span>
        <h2 id="consult-title" className={styles.title}>
          <RichText text={copy.title} />
        </h2>
        <p className={styles.text}>{copy.text}</p>
        <div className={styles.actions}>
          <a
            className={styles.whatsapp}
            href={whatsappLink(copy.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            <Icon name="whatsapp" size={20} />
            {copy.whatsapp}
          </a>
          <button type="button" className={styles.secondary} onClick={goToForm}>
            {copy.form}
          </button>
        </div>
        <button type="button" className={styles.later} onClick={close}>
          {copy.later}
        </button>
      </div>
    </dialog>
  );
}

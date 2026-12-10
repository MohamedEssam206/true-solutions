import type { ReactNode } from "react";

/** Bare document for "/", which only forwards the visitor to their language. */
export default function RedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, background: "#07070c" }}>{children}</body>
    </html>
  );
}

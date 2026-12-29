# Changelog

## 2026-12-09

### Feature

* New Next.js 16 static website for True Solutions with Home, About us and Work pages.
* Arabic (RTL) and English (LTR) versions of every page with a language switch that keeps the current page and remembers the choice.
* Night / day mode toggle, remembered between visits and applied before first paint (no flash).
* Chrome 3D logo (Three.js) in the hero that follows the pointer and travels with the scroll; flat logo fallback without WebGL.
* Scroll animations: word-by-word headings, fade-up reveals, 3D service cards, drawn process lines, project cards opening on scroll; all rewind when scrolling back up.
* Contact details with icons: WhatsApp number, "Call us" phone link, email, address (Cairo, Egypt) and Facebook page icon; floating WhatsApp button with a pre-filled greeting.
* Contact form that delivers requests to truesolutions.support@gmail.com through FormSubmit, with validation, length limits and a spam trap.
* Work page with category filter; home page shows the three latest projects.
* Footer with a short company profile, page links and contact details.

### Fix

* Contact form no longer stays stuck on "sending" when the mail service doesn't answer: it gives up after 15 seconds, shows an error with the WhatsApp alternative and keeps what the visitor typed.

### Feature

* Contact form backend: `POST /api/contact` validates requests on the server and emails them to truesolutions.support@gmail.com through Gmail SMTP (Nodemailer + Google App Password). Reply-to is the visitor when they leave an email.
* Spam and abuse protection on the form: hidden trap field, 5 requests per 10 minutes per visitor, requests from other websites refused, 10 KB body limit.
* Basic security headers on every page (nosniff, frame denial, referrer and permissions policies).

### Refactor

* Removed the FormSubmit integration (the service did not answer) and the static-export setting; the site now runs on a Node.js host (Vercel recommended). Shared validation rules live in `src/lib/contactForm.ts`, server-only code in `src/server/`.

## 2026-12-10

### Feature

* Free-consultation popup: appears 6 seconds after the intro, once per visit and not again for 7 days after it is closed; books through WhatsApp (pre-filled message) or opens the contact form. Built on the native `<dialog>` (keyboard and screen-reader friendly); smooth scrolling pauses while it is open.
* A page for every service at `/ar|en/services/<slug>/` (6 services × 2 languages, pre-rendered): intro, deliverables, technologies, tabs to the other services, call to action.
* "Services" in the navbar is now a dropdown listing every service page (expandable group in the mobile menu).
* "Technologies" section on the home page: React, Next.js, React Native, Node.js, NestJS, Laravel, AWS Cloud, DevOps (CI/CD).
* Home service cards link to their pages.

### Improvement

* Hero line and site description now mention Saudi Arabia, the UAE and the Gulf.
* "Hosting & support" service became "AWS Cloud & DevOps".

### Feature

* New brand logo (outlined hexagon with a check on #534AB7) in the navbar, footer, browser tab icon (`src/app/icon.svg`) and home-screen icon (`src/app/apple-icon.jpg`); the 3D hero logo now has the same outline shape.
* Company name and tagline: "True Solutions | Smart software solutions for your business" in English and "ترو سوليوشنز | حلول برمجية ذكية لأعمالك" in Arabic (page titles, logo, footer, messages).

### Improvement

* Added Flutter to the technologies section and the mobile apps service (page text and technology badges).

### Fix

* 3D hero logo: the check mark read backwards whenever the logo spun past 90°. The logo now sways gently instead of turning all the way round (scroll animation also ends facing forward), and the check is slightly thicker and glows so it reads like the white check on the logo.

### Improvement

* Contact form email configured locally: Gmail app password for truesolutions.support@gmail.com added to `.env.local` (git-ignored, not committed). SMTP login verified.

## 2026-12-12 (Nexa ERP project)

### Feature

* Added Nexa ERP as the first real project in Work and Latest work, with four screenshots in `public/projects/nexa-erp/` (WebP). Clicking the card cover opens a viewer with every screenshot.
* Projects can now carry `images`; projects without them keep the gradient cover.

### Improvement

* The projects note now says which project is real and which are illustrative samples.

## 2026-12-13 (Gozmatics project)

### Feature

* Added Gozmatics (beauty store mobile app design) as the newest project, with four 1920×1080 screenshots in `public/projects/gozmatics/` composed from the Figma screens.

### Improvement

* The projects note now applies to every project that has screenshots, not just Nexa ERP.

## 2026-12-13 (Zaker project, sharper screenshots)

### Feature

* Added Zaker (zakereg.com, online learning platform) as the newest project with four screenshots. Projects can now have a `url`: the card image opens the live site in a new tab, the number badge opens the screenshots, and each screenshot in the viewer links to the site.

### Fix

* Project screenshots lost sharpness when zoomed. Root cause: Nexa ERP was captured at 1×, and every image went through the Next.js optimizer at its default quality of 75. All three projects now use 3840×2160 captures (WebP quality 92); the viewer serves the originals unoptimized and card covers are optimized at quality 90 (`images.qualities` in `next.config.ts`).

## 2026-12-13 (Gozmatics online store)

### Feature

* Added the Gozmatics online store (website design) as the newest project, under Online stores, with four screenshots in `public/projects/gozmatics-store/`. They are 1600×900 (1440×900 captures with the page background extended at the sides), less sharp when zoomed than the other projects.

### Improvement

* The company blurb (footer and About page) now says Egypt instead of Cairo.

## 2026-12-13 (design samples)

### Feature

* Added three design samples with 3840×2160 screenshots: cashier / point of sale, warehouse management and gym management. The screens are mock-ups with made-up data, not client work.
* Projects can be marked `sample: true`, which shows a "Design sample" label on the card and in the viewer. The projects note explains the label.
* Removed the six older samples that had no screenshots.

## 2026-12-20 (Services, journey, why us, legal pages)

### Feature

* Home services section redesigned: numbered list beside a showcase panel (counter, animated orbs, description, technologies, details link). Plays through the services by itself while on screen until the visitor hovers, focuses or taps one; on small screens the details open under the chosen row.
* New "Why True Solutions" home section: team of two partners, 5+ years, 25+ live projects, live in Saudi Arabia, UAE, Egypt, Canada and the USA; animated counters and four promises. Uses the logo glyph (hexagon + check, without the square badge).
* "Our journey" replaces the four-step process: five staggered cards (Discovery → Launch) on a contrasting rounded panel.
* Privacy policy (`/privacy-policy/`) and terms and conditions (`/terms/`) pages in Arabic and English, with a table of contents; linked from the footer. Text describes how this site really handles data (contact form by email, no database, no tracking cookies).

### Improvement

* The company name is always "True Solutions" in English, also in Arabic pages, tab title and messages.
* WhatsApp floating button is now a round icon with soft pulsing rings.
* Shared `FeatureHead` section heading (dot tag, large title, lead with underlined link, outlined watermark word) and `LogoGlyph`.

### Refactor

* Removed the unused service card illustration field (`mock`) and the old bento styles.

## 2026-12-20 (Logo without badge)

### Improvement

* Navbar, footer and the browser tab icon now show the logo glyph alone (hexagon + check), without the square badge.
* "Why True Solutions" shows three numbers (years, live projects, countries); the partners box was removed.

## 2026-12-20 (Section watermark above the heading)

### Improvement

* The big outlined word (SERVICES, VALUE, JOURNEY) now sits on its own line above each section heading instead of behind the text, with a stronger outline and a soft fill so it is clearly visible, on every page and in both languages.

## 2026-12-20 (Mobile layout, project strip, viewer scrolling)

### Feature

* Projects (home "latest work" and the Work page) now run side by side in an endless strip that slides by itself, edge to edge. It pauses on hover, touch, focus, off screen or while a project viewer is open; it can be swiped on phones and has previous/next arrows. When all filtered projects fit on screen it stands still and centres them. Home now shows the 6 newest projects.

### Fix

* The project screenshot viewer (and the consultation popup) did not scroll with the mouse wheel; only dragging the scrollbar worked. Root cause: Lenis smooth scrolling takes every wheel event for the page. The dialogs now carry `data-lenis-prevent`.
* Projects disappeared after switching category filters: each card had its own scroll-in trigger, measured while it was hidden. The per-card entrance was removed; the strip reveals as one block.
* Mobile: the brand name no longer wraps onto two lines in the navbar; section headings and the "Why" section are tighter on phones (numbers side by side, compact promises); `html` clips horizontal overflow so a stray wide element can never zoom the page out.

### Refactor

* Removed the unused project grid (`ProjectGrid`, `hidden` prop, grid styles) and the `[data-project]` scroll watcher.

## 2026-12-20 (Journey highlight)

### Feature

* "Our journey": one step at a time is highlighted (brand-colour fill, white icon, lifted and slightly tilted). The highlight walks through the steps by itself while the section is on screen and follows the mouse when the visitor points at a card. No movement for reduced-motion visitors.

## 2026-12-20 (SiteClinic project, design samples removed)

### Feature

* Added SiteClinic (sitecliniceg.com, website repair and care service) as the newest project, with four 3840×2160 screenshots (WebP, quality 92) in `public/projects/siteclinic/` and a link to the live site.

### Improvement

* Removed the three design samples (cashier/POS, warehouse, gym) and their screenshots, so the work section shows delivered client work only. The "Design sample" label and its styles were removed, and the projects note no longer mentions samples.

## 2026-12-29

### Feature

* ERP System added to the projects (Systems): an AI-powered Arabic ERP with voice invoices and the Laura assistant, linked to its live demo. It replaces Nexa ERP.
* Projects with a live site now show a "Browse the live site" button and open the site from their image; their screenshot viewer and extra screenshots were removed.

### Improvement

* English is now served at the site root (`/`, `/work/`, `/services/…/`) and Arabic at `/ar/…`. Old `/en/…` links redirect permanently to the new addresses.
* The Gozmatics store card shows its whole screenshot framed on the project colours instead of a tight crop.
* Updated the hint under the project filters in both languages.

### Refactor

* Removed the "/" language-forwarding page and the saved language preference it read.

## 2026-12-29 (project covers)

### Fix

* ERP System card: the cover is now a 3840×2880 capture at the card's 4:3 shape, so the whole dashboard (side menu included) shows sharp instead of a cropped, blurry part.
* Gozmatics store card: the clean product-page screenshot is now the cover at full card size, replacing the small framed home page whose side cards overlap their headings. The framed-cover option was removed.

## 2026-12-29 (cover cache)

### Fix

* Changed project images now get new file names (`erp-system/cover-4x3.webp`, `gozmatics-store/1-home-v2.webp`), so browsers and the image cache stop showing the old pictures.
* Gozmatics store home screenshot: the side-card photos no longer cover their headings; the photos were narrowed and the card texts redrawn in full.

## 2026-12-29 (uniform project cards)

### Improvement

* Project cards are uniform: every card fills the row height, titles always take two lines, and the "Browse the live site" button sits at the same height in every card.

## 2026-12-29 (remove SiteClinic)

### Fix

* Removed the SiteClinic project and its screenshot from the projects list; it is not a True Solutions project.

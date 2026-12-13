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

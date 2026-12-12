import type { Localized } from "@/i18n/config";

export const projectCategories = ["web", "app", "system", "store"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabels: Record<ProjectCategory | "all", Localized> = {
  all: { ar: "الكل", en: "All" },
  web: { ar: "مواقع", en: "Websites" },
  app: { ar: "تطبيقات", en: "Apps" },
  system: { ar: "أنظمة إدارة", en: "Systems" },
  store: { ar: "متاجر إلكترونية", en: "Online stores" },
};

export interface ProjectImage {
  /** Path under /public, 16:9, captured at 3840×2160 so it stays sharp when zoomed. */
  src: string;
  alt: Localized;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  title: Localized;
  text: Localized;
  /** Cover colours, shown when a project has no screenshots yet. */
  cover: string;
  /** Real screenshots: the first is the card cover; all of them open in the viewer. */
  images?: ProjectImage[];  /** Live site, linked from the viewer. */
  url?: string;
}

export const galleryLabels = {
  open: { ar: "عرض صور المشروع", en: "View project screenshots" },
  close: { ar: "إغلاق", en: "Close" },
  visit: { ar: "زيارة الموقع", en: "Visit the site" },
} satisfies Record<string, Localized>;

/** Newest first. Projects without images are illustrative samples, to be replaced with real work. */
export const projects: Project[] = [
  {
    id: "zaker",
    category: "web",
    title: { ar: "ذاكر: منصة تعليمية أونلاين", en: "Zaker: online learning platform" },
    text: {
      ar: "منصة بتجمع المدرسين والطلاب: كورسات لكل سنة دراسية، صفحة لكل مدرس، فيديوهات واختبارات، وتقارير متابعة على الواتساب.",
      en: "A platform that brings teachers and students together: courses for every school year, a page for each teacher, video lessons and quizzes, and progress reports on WhatsApp.",
    },
    url: "https://zakereg.com/",
    cover: "linear-gradient(140deg,#0a5c8f,#1d8fd1 55%,#ffd23f)",
    images: [
      { src: "/projects/zaker/1-home.webp", alt: { ar: "الصفحة الرئيسية لذاكر", en: "Zaker home page" } },
      { src: "/projects/zaker/2-years.webp", alt: { ar: "اختيار السنة الدراسية والكورسات", en: "Choosing a school year and its courses" } },
      { src: "/projects/zaker/3-courses.webp", alt: { ar: "صفحة الكورسات مع البحث والفلاتر", en: "Courses page with search and filters" } },
      { src: "/projects/zaker/4-teacher.webp", alt: { ar: "صفحة المدرس وكورساته", en: "A teacher's page and courses" } },
    ],
  },
  {
    id: "gozmatics",
    category: "app",
    title: { ar: "جوزماتيكس: تطبيق متجر تجميل", en: "Gozmatics: beauty store app" },
    text: {
      ar: "تصميم تطبيق موبايل لمتجر منتجات تجميل طبيعية وعضوية: تسجيل، تصفح وبحث، صفحة منتج وتقييمات، سلة ودفع وتتبع الطلب.",
      en: "Mobile app design for a natural and organic beauty store: sign-up, browsing and search, product pages and reviews, cart, checkout and order tracking.",
    },
    cover: "linear-gradient(140deg,#24503b,#3f7a5c 55%,#dde9e0)",
    images: [
      { src: "/projects/gozmatics/2-home.webp", alt: { ar: "الرئيسية والفئات والأكثر مبيعًا", en: "Home, categories and best sellers" } },
      { src: "/projects/gozmatics/3-product.webp", alt: { ar: "صفحة المنتج والتقييمات والمفضلة", en: "Product page, reviews and wishlist" } },
      { src: "/projects/gozmatics/4-cart-orders.webp", alt: { ar: "السلة وإتمام الطلب وتتبعه", en: "Cart, checkout and order tracking" } },
      { src: "/projects/gozmatics/1-onboarding.webp", alt: { ar: "شاشة البداية والتعريف وتسجيل الدخول", en: "Splash, onboarding and sign-in" } },
    ],
  },
  {
    id: "nexa-erp",
    category: "system",
    title: { ar: "Nexa ERP: نظام إدارة شركات", en: "Nexa ERP: business management system" },
    text: {
      ar: "نظام ERP سحابي متعدد الشركات بالعربية والإنجليزية: مخزون ومبيعات ومشتريات وحسابات ومرتبات، مع مساعد ذكي يراجع البيانات.",
      en: "A multi-company cloud ERP in Arabic and English: inventory, sales, purchases, accounting and payroll, with an AI assistant that reviews the data.",
    },
    cover: "linear-gradient(140deg,#2b2470,#534ab7 55%,#a99cf0)",
    images: [
      { src: "/projects/nexa-erp/1-hero.webp", alt: { ar: "الصفحة الرئيسية لـ Nexa ERP مع لوحة التحكم", en: "Nexa ERP home page with the dashboard" } },
      { src: "/projects/nexa-erp/2-ai-assistant.webp", alt: { ar: "قسم المساعد الذكي", en: "The AI assistant section" } },
      { src: "/projects/nexa-erp/3-login.webp", alt: { ar: "صفحة تسجيل الدخول", en: "The sign-in page" } },
      { src: "/projects/nexa-erp/4-modules.webp", alt: { ar: "موديولات النظام", en: "The system's modules" } },
    ],
  },
  {
    id: "clinic-booking",
    category: "system",
    title: { ar: "منصة حجوزات عيادات", en: "Clinic booking platform" },
    text: { ar: "حجز مواعيد أونلاين مع لوحة تحكم للأطباء.", en: "Online appointments with a dashboard for doctors." },
    cover: "linear-gradient(140deg,#2b1fb8,#6d5efc 55%,#7fe7ff)",
  },
  {
    id: "fashion-store",
    category: "store",
    title: { ar: "متجر أزياء إلكتروني", en: "Fashion online store" },
    text: { ar: "متجر كامل بالدفع الإلكتروني وتتبّع الشحنات.", en: "A full store with online payments and shipment tracking." },
    cover: "linear-gradient(140deg,#0b3b52,#118ab2 50%,#7fe7ff)",
  },
  {
    id: "delivery-app",
    category: "app",
    title: { ar: "تطبيق توصيل طلبات", en: "Delivery app" },
    text: { ar: "تتبّع المندوب على الخريطة وإشعارات لحظية.", en: "Live courier tracking on the map with instant notifications." },
    cover: "linear-gradient(140deg,#3b1a6e,#8b5cf6 50%,#e0d7ff)",
  },
  {
    id: "sales-dashboard",
    category: "system",
    title: { ar: "لوحة تحكم مبيعات", en: "Sales dashboard" },
    text: { ar: "تقارير لحظية للمبيعات والمخزون لعدة فروع.", en: "Live sales and inventory reports across branches." },
    cover: "linear-gradient(140deg,#16161f,#3a3a55 50%,#6d5efc)",
  },
  {
    id: "real-estate",
    category: "web",
    title: { ar: "موقع شركة عقارات", en: "Real estate website" },
    text: { ar: "عرض الوحدات مع بحث متقدم وحجز موعد معاينة.", en: "Property listings with advanced search and viewing bookings." },
    cover: "linear-gradient(140deg,#0e2a47,#2563eb 55%,#93c5fd)",
  },
  {
    id: "restaurant-app",
    category: "app",
    title: { ar: "تطبيق طلبات مطعم", en: "Restaurant ordering app" },
    text: { ar: "قائمة طعام تفاعلية وطلب ودفع من الموبايل.", en: "An interactive menu with ordering and payment from the phone." },
    cover: "linear-gradient(140deg,#1e1b4b,#7c3aed 50%,#7fe7ff)",
  },
];

export const LATEST_PROJECTS_COUNT = 3;

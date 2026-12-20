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
  /** Path under /public, 16:9, ideally captured at 3840×2160 so it stays sharp when zoomed. */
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
  images?: ProjectImage[];
  /** Live site, linked from the viewer. */
  url?: string;
}

export const galleryLabels = {
  open: { ar: "عرض صور المشروع", en: "View project screenshots" },
  close: { ar: "إغلاق", en: "Close" },
  visit: { ar: "زيارة الموقع", en: "Visit the site" },
} satisfies Record<string, Localized>;

/** Real client work, newest first. */
export const projects: Project[] = [
  {
    id: "siteclinic",
    category: "web",
    title: { ar: "عيادة المواقع: إصلاح وصيانة المواقع", en: "SiteClinic: website repair and care" },
    text: {
      ar: "موقع لخدمة فحص وإصلاح وصيانة وحماية مواقع WordPress وLaravel: كشف مجاني، خدمات وأسعار واضحة، حالات عالجناها، وطلب كشف بخطوات بسيطة، بالعربية والإنجليزية مع وضع ليلي.",
      en: "A site for a service that checks, repairs, maintains and secures WordPress and Laravel websites: free check-up, clear services and pricing, case studies and a simple request flow, in Arabic and English with dark mode.",
    },
    url: "https://sitecliniceg.com/",
    cover: "linear-gradient(140deg,#0d2a4a,#14385f 55%,#17b3a3)",
    images: [
      { src: "/projects/siteclinic/1-home.webp", alt: { ar: "الصفحة الرئيسية لعيادة المواقع", en: "SiteClinic home page" } },
      { src: "/projects/siteclinic/2-services.webp", alt: { ar: "قسم ماذا نعالج والخدمات", en: "What we treat: the services" } },
      { src: "/projects/siteclinic/3-how-it-works.webp", alt: { ar: "كيف نعمل ولماذا عيادة المواقع", en: "How it works and why SiteClinic" } },
      { src: "/projects/siteclinic/4-services-page.webp", alt: { ar: "صفحة الخدمات بالأعراض والعلاج", en: "Services page with symptoms and fixes" } },
    ],
  },
  {
    id: "gozmatics-store",
    category: "store",
    title: { ar: "جوزماتيكس: متجر تجميل إلكتروني", en: "Gozmatics: online beauty store" },
    text: {
      ar: "تصميم موقع متجر لمنتجات تجميل عضوية وعادية: بحث وفلاتر، صفحة منتج بالأحجام والتقييمات، سلة ومفضلة، وحساب لمتابعة الطلبات والإرجاع.",
      en: "Website design for a store selling organic and regular beauty products: search and filters, product pages with sizes and reviews, cart and wishlist, and an account for tracking orders and returns.",
    },
    cover: "linear-gradient(140deg,#2f5143,#3f6b52 55%,#f4ebe1)",
    images: [
      { src: "/projects/gozmatics-store/1-home.webp", alt: { ar: "الصفحة الرئيسية لمتجر جوزماتيكس", en: "Gozmatics store home page" } },
      { src: "/projects/gozmatics-store/2-shop.webp", alt: { ar: "قسم العناية بالبشرة مع الفلاتر", en: "Skincare category with filters" } },
      { src: "/projects/gozmatics-store/3-product.webp", alt: { ar: "صفحة المنتج والأحجام والسعر", en: "Product page with sizes and price" } },
      { src: "/projects/gozmatics-store/4-orders.webp", alt: { ar: "حساب العميل وتتبع الطلبات", en: "Customer account and order tracking" } },
    ],
  },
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
];

export const LATEST_PROJECTS_COUNT = 6;

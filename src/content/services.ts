import type { Localized } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";
import type { TechnologyId } from "./technologies";

export type ServiceMock = "ui" | "code";

export interface Service {
  /** Used in the page address: /ar/services/<slug>/ */
  slug: string;
  icon: IconName;
  title: Localized;
  /** One line for the home page card. */
  text: Localized;
  /** Opening paragraph of the service page. */
  intro: Localized;
  /** What the client gets. */
  deliverables: Localized[];
  technologies: TechnologyId[];
  /** Wide cards span two columns on the home page and show a small illustration. */
  mock?: ServiceMock;
}

export const services: Service[] = [
  {
    slug: "web-development",
    icon: "web",
    mock: "ui",
    title: { ar: "تطوير المواقع", en: "Web development" },
    text: {
      ar: "مواقع ومنصات سريعة، متوافقة مع محركات البحث، بلوحة تحكم سهلة تديرها بنفسك.",
      en: "Fast websites and platforms, search-engine friendly, with an easy dashboard you run yourself.",
    },
    intro: {
      ar: "نبني مواقع الشركات والمنصات وبوابات العملاء بأداء عالٍ وتصميم يعكس هويتك، مع لوحة تحكم تدير منها المحتوى بنفسك بدون الرجوع لنا.",
      en: "We build company websites, platforms and customer portals with high performance and a design that reflects your brand, plus a dashboard to manage the content yourself.",
    },
    deliverables: [
      { ar: "موقع سريع يعمل على كل الشاشات", en: "A fast site that works on every screen" },
      { ar: "تهيئة لمحركات البحث (SEO) من البداية", en: "Search-engine optimisation (SEO) from day one" },
      { ar: "لوحة تحكم لإدارة المحتوى والطلبات", en: "A dashboard to manage content and requests" },
      { ar: "دعم أكثر من لغة واتجاه (عربي وإنجليزي)", en: "Multiple languages and directions (Arabic and English)" },
      { ar: "ربط مع أنظمة الدفع والخدمات الخارجية", en: "Integration with payments and external services" },
    ],
    technologies: ["react", "nextjs", "nodejs", "nestjs", "laravel"],
  },
  {
    slug: "mobile-apps",
    icon: "mobile",
    title: { ar: "تطبيقات الموبايل", en: "Mobile apps" },
    text: { ar: "تطبيقات أندرويد وiOS بتجربة سلسة وأداء عالٍ.", en: "Android and iOS apps with a smooth experience and high performance." },
    intro: {
      ar: "نطوّر تطبيقات أندرويد وiOS من كود واحد باستخدام Flutter أو React Native، فتحصل على تطبيقين بتكلفة ووقت أقل، وبتجربة استخدام سلسة.",
      en: "We build Android and iOS apps from one codebase with Flutter or React Native, so you get both apps in less time and at lower cost, with a smooth experience.",
    },
    deliverables: [
      { ar: "تطبيق أندرويد وiOS من كود واحد", en: "Android and iOS apps from one codebase" },
      { ar: "إشعارات فورية وتسجيل دخول آمن", en: "Push notifications and secure sign-in" },
      { ar: "لوحة تحكم وخادم (API) للتطبيق", en: "An admin dashboard and the app's server (API)" },
      { ar: "رفع التطبيق على Google Play وApp Store", en: "Publishing on Google Play and the App Store" },
    ],
    technologies: ["flutter", "react-native", "nodejs", "nestjs", "aws"],
  },
  {
    slug: "management-systems",
    icon: "chart",
    title: { ar: "أنظمة الإدارة", en: "Management systems" },
    text: { ar: "ERP وCRM مخصّصة للمبيعات والمخزون والعملاء.", en: "Custom ERP and CRM for sales, inventory and customers." },
    intro: {
      ar: "أنظمة ERP وCRM مصمّمة على طريقة عمل شركتك: مبيعات، مخزون، عملاء، موظفين وتقارير، في نظام واحد يعمل من أي مكان.",
      en: "ERP and CRM systems shaped around how your company works: sales, inventory, customers, staff and reports in one system you can use from anywhere.",
    },
    deliverables: [
      { ar: "إدارة المبيعات والمخزون والفواتير", en: "Sales, inventory and invoicing" },
      { ar: "صلاحيات مختلفة لكل موظف", en: "Different permissions for each employee" },
      { ar: "تقارير ولوحات متابعة لحظية", en: "Live reports and dashboards" },
      { ar: "دعم أكثر من فرع", en: "Multi-branch support" },
    ],
    technologies: ["laravel", "nestjs", "react", "aws"],
  },
  {
    slug: "e-commerce",
    icon: "cart",
    title: { ar: "المتاجر الإلكترونية", en: "E-commerce" },
    text: { ar: "متاجر متكاملة مع الدفع والشحن والتقارير.", en: "Complete stores with payments, shipping and reports." },
    intro: {
      ar: "متجر إلكتروني متكامل باسمك: عرض المنتجات، سلة شراء، دفع إلكتروني، شحن، وتقارير مبيعات، مع لوحة تحكم سهلة لإدارة الطلبات.",
      en: "A complete online store under your own brand: product catalogue, cart, online payment, shipping and sales reports, with an easy dashboard for orders.",
    },
    deliverables: [
      { ar: "دفع إلكتروني وبوابات دفع محلية", en: "Online payment, including local gateways" },
      { ar: "إدارة المنتجات والمخزون والطلبات", en: "Product, stock and order management" },
      { ar: "ربط مع شركات الشحن", en: "Shipping company integration" },
      { ar: "كوبونات وعروض وتقارير مبيعات", en: "Coupons, offers and sales reports" },
    ],
    technologies: ["nextjs", "laravel", "nodejs", "aws"],
  },
  {
    slug: "ui-ux-design",
    icon: "layers",
    title: { ar: "تصميم الواجهات", en: "UI/UX design" },
    text: { ar: "واجهات UI/UX تحوّل الزائر إلى عميل.", en: "Interfaces that turn visitors into customers." },
    intro: {
      ar: "نصمّم تجربة الاستخدام والواجهات قبل كتابة أي كود، ونراجعها معك حتى تكون واضحة وسهلة وتقود الزائر لأن يصبح عميلًا.",
      en: "We design the experience and the interface before any code is written, and refine it with you until it is clear, easy and turns visitors into customers.",
    },
    deliverables: [
      { ar: "دراسة المستخدمين ورحلة العميل", en: "User research and customer journey" },
      { ar: "نماذج تفاعلية قبل التنفيذ", en: "Interactive prototypes before development" },
      { ar: "هوية بصرية ونظام تصميم موحّد", en: "Visual identity and a consistent design system" },
    ],
    technologies: ["react", "nextjs"],
  },
  {
    slug: "cloud-devops",
    icon: "cloud",
    mock: "code",
    title: { ar: "الحوسبة السحابية و DevOps", en: "AWS Cloud & DevOps" },
    text: {
      ar: "نرفع مشروعك على AWS ونجهّز النشر التلقائي والمراقبة، ونطوّره باستمرار بعد الإطلاق.",
      en: "We host your project on AWS, set up automatic deployment and monitoring, and keep improving it after launch.",
    },
    intro: {
      ar: "نجهّز البنية السحابية لمشروعك على AWS بطريقة آمنة وقابلة للتوسع، ونبني خطوط نشر تلقائي (CI/CD) ومراقبة، ونتابع المشروع بعد الإطلاق.",
      en: "We set up your project's cloud infrastructure on AWS, secure and ready to scale, build automatic deployment (CI/CD) and monitoring, and look after it after launch.",
    },
    deliverables: [
      { ar: "استضافة على AWS قابلة للتوسع", en: "Scalable hosting on AWS" },
      { ar: "نشر تلقائي (CI/CD) مع كل تحديث", en: "Automatic deployment (CI/CD) on every update" },
      { ar: "مراقبة ونسخ احتياطي وتنبيهات", en: "Monitoring, backups and alerts" },
      { ar: "تأمين الخوادم والبيانات", en: "Server and data security" },
      { ar: "دعم فني ومتابعة بعد الإطلاق", en: "Technical support after launch" },
    ],
    technologies: ["aws", "devops", "nodejs"],
  },
];

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

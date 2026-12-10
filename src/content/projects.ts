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

export interface Project {
  id: string;
  category: ProjectCategory;
  title: Localized;
  text: Localized;
  /** Cover colours until real screenshots are added. */
  cover: string;
}

/** Illustrative samples: replace with real client work. Newest first. */
export const projects: Project[] = [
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

import type { Localized } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";

export interface ProcessStep {
  /** Short stage name shown in small capitals (decorative, kept in English). */
  stage: string;
  icon: IconName;
  title: Localized;
  text: Localized;
}

export const processSteps: ProcessStep[] = [
  {
    stage: "Discovery",
    icon: "target",
    title: { ar: "نفهم فكرتك", en: "We understand your idea" },
    text: {
      ar: "نسمع منك، نفهم نشاطك وأهدافك، ونحدد احتياجات المشروع والجمهور المستهدف.",
      en: "We listen, learn your business and goals, and pin down what the project and its audience need.",
    },
  },
  {
    stage: "Strategy",
    icon: "compass",
    title: { ar: "نخطط للتجربة", en: "We plan the experience" },
    text: {
      ar: "نحدد نطاق العمل وهيكل المشروع والتقنيات المناسبة قبل أن نبدأ التنفيذ.",
      en: "We set the scope, the structure and the right technologies before any building starts.",
    },
  },
  {
    stage: "Design",
    icon: "pen",
    title: { ar: "نصمّم التفاصيل", en: "We design the details" },
    text: {
      ar: "نحوّل الأفكار إلى واجهات وتجارب استخدام واضحة، ونتفق عليها معك قبل كتابة أي كود.",
      en: "We turn ideas into clear screens and flows, and agree on them with you before any code.",
    },
  },
  {
    stage: "Development",
    icon: "code",
    title: { ar: "نبني ونطوّر", en: "We build and refine" },
    text: {
      ar: "نطوّر على مراحل قصيرة مع اهتمام بالأداء والأمان، وتشاهد التقدم بنفسك كل أسبوع.",
      en: "We build in short stages with care for speed and security, and you see progress every week.",
    },
  },
  {
    stage: "Launch",
    icon: "rocket",
    title: { ar: "نُطلق مشروعك", en: "We launch your project" },
    text: {
      ar: "نختبر كل التفاصيل، ثم نُطلق مشروعك ونبقى معك بعد الإطلاق لضمان استقراره ونموه.",
      en: "We test every detail, launch your project and stay with you afterwards so it stays stable and grows.",
    },
  },
];

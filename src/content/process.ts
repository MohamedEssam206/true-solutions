import type { Localized } from "@/i18n/config";

export interface ProcessStep {
  label: Localized;
  title: Localized;
  text: Localized;
}

export const processSteps: ProcessStep[] = [
  {
    label: { ar: "الخطوة الأولى", en: "Step one" },
    title: { ar: "نفهم فكرتك", en: "We understand your idea" },
    text: {
      ar: "جلسة نناقش فيها هدفك وجمهورك، ونخرج بخطة واضحة ونطاق عمل محدد.",
      en: "A session about your goal and audience, ending with a clear plan and scope.",
    },
  },
  {
    label: { ar: "الخطوة الثانية", en: "Step two" },
    title: { ar: "نصمّم التجربة", en: "We design the experience" },
    text: { ar: "نرسم شكل المنتج ونتفق عليه معك قبل كتابة أي سطر كود.", en: "We shape the product with you before a single line of code." },
  },
  {
    label: { ar: "الخطوة الثالثة", en: "Step three" },
    title: { ar: "نبني ونختبر", en: "We build and test" },
    text: { ar: "نطوّر على مراحل قصيرة، وتشاهد التقدم بنفسك كل أسبوع.", en: "We develop in short stages, and you see the progress every week." },
  },
  {
    label: { ar: "الخطوة الرابعة", en: "Step four" },
    title: { ar: "نُطلق وندعم", en: "We launch and support" },
    text: { ar: "نرفع المشروع ونتابعه بعد الإطلاق لضمان استقراره ونموه.", en: "We launch and keep watching to make sure it stays stable and grows." },
  },
];

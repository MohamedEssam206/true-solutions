import type { Localized } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";

export interface CompanyValue {
  icon: IconName;
  title: Localized;
  text: Localized;
}

export const companyValues: CompanyValue[] = [
  {
    icon: "clock",
    title: { ar: "الوضوح", en: "Clarity" },
    text: { ar: "لا مفاجآت في التكلفة أو المواعيد. تعرف كل شيء من البداية.", en: "No surprises in cost or timing. You know everything from day one." },
  },
  {
    icon: "star",
    title: { ar: "الجودة", en: "Quality" },
    text: { ar: "كود نظيف ومُختبر، يسهل تطويره وصيانته مع الوقت.", en: "Clean, tested code that is easy to extend and maintain." },
  },
  {
    icon: "bolt",
    title: { ar: "السرعة", en: "Speed" },
    text: { ar: "نسلّم على مراحل قصيرة، لترى النتائج مبكرًا.", en: "We deliver in short stages, so you see results early." },
  },
  {
    icon: "handshake",
    title: { ar: "الشراكة", en: "Partnership" },
    text: { ar: "نجاح مشروعك هو المقياس الحقيقي لنجاحنا.", en: "Your project's success is the real measure of ours." },
  },
];

export const reasonsToChooseUs: Localized[] = [
  { ar: "لوحة تحكم سهلة تدير منها محتوى موقعك بنفسك", en: "An easy dashboard to manage your content yourself" },
  { ar: "تصميم يعمل على كل الشاشات ومتوافق مع محركات البحث", en: "Design that works on every screen and is search-engine friendly" },
  { ar: "ملكية كاملة للكود والبيانات", en: "Full ownership of your code and data" },
  { ar: "دعم فني ومتابعة بعد الإطلاق", en: "Technical support and follow-up after launch" },
  { ar: "تواصل مباشر مع فريق التطوير طوال المشروع", en: "Direct contact with the development team throughout" },
];

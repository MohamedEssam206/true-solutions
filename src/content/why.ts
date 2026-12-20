import type { Localized } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";

/** Countries where projects built by the team are live today. */
export const liveCountries: Localized[] = [
  { ar: "السعودية", en: "Saudi Arabia" },
  { ar: "الإمارات", en: "UAE" },
  { ar: "مصر", en: "Egypt" },
  { ar: "كندا", en: "Canada" },
  { ar: "أمريكا", en: "USA" },
];

export interface Reason {
  icon: IconName;
  title: Localized;
  text: Localized;
}

/** The four promises on the home page "Why True Solutions" section. */
export const reasons: Reason[] = [
  {
    icon: "handshake",
    title: { ar: "تتكلم مع من يبني", en: "Talk to the builders" },
    text: {
      ar: "بدون وسطاء ولا مديري حسابات. تتواصل مباشرة مع الشريكين اللذين يكتبان كود مشروعك.",
      en: "No middlemen, no account managers. You talk directly to the two partners writing your code.",
    },
  },
  {
    icon: "rocket",
    title: { ar: "خبرة من مشاريع حيّة", en: "Experience from live products" },
    text: {
      ar: "أكثر من 25 مشروعًا يستخدمه الناس فعلًا علّمتنا ما ينجح في السوق، لا ما يبدو جميلًا في العرض فقط.",
      en: "25+ products people really use taught us what works in the market, not just what looks good in a demo.",
    },
  },
  {
    icon: "code",
    title: { ar: "جودة في كل تفصيلة", en: "Quality in every detail" },
    text: {
      ar: "كود نظيف وأداء سريع وتوافق مع كل الشاشات، وحلول قابلة للتطوير مع نمو مشروعك.",
      en: "Clean code, fast performance, every screen covered, and solutions that scale as you grow.",
    },
  },
  {
    icon: "shield",
    title: { ar: "شراكة بعد الإطلاق", en: "Partners after launch" },
    text: {
      ar: "دورنا لا ينتهي بالتسليم. نتابع ونطوّر وندعم مشروعك بعد إطلاقه، والكود والبيانات ملكك بالكامل.",
      en: "Our work doesn't end at hand-over. We support and improve your project after launch, and the code and data are fully yours.",
    },
  },
];

import type { Localized } from "@/i18n/config";

/** Technologies the team works with. Names are product names, so they are not translated. */
export const technologies = {
  react: { name: "React", group: "frontend" },
  nextjs: { name: "Next.js", group: "frontend" },
  "react-native": { name: "React Native", group: "mobile" },
  flutter: { name: "Flutter", group: "mobile" },
  nodejs: { name: "Node.js", group: "backend" },
  nestjs: { name: "NestJS", group: "backend" },
  laravel: { name: "Laravel", group: "backend" },
  aws: { name: "AWS Cloud", group: "cloud" },
  devops: { name: "DevOps (CI/CD)", group: "cloud" },
} as const satisfies Record<string, { name: string; group: TechnologyGroup }>;

export type TechnologyId = keyof typeof technologies;

export type TechnologyGroup = "frontend" | "mobile" | "backend" | "cloud";

export const technologyGroups: { id: TechnologyGroup; label: Localized }[] = [
  { id: "frontend", label: { ar: "الواجهات والمواقع", en: "Web front end" } },
  { id: "mobile", label: { ar: "تطبيقات الموبايل", en: "Mobile apps" } },
  { id: "backend", label: { ar: "الخوادم وقواعد البيانات", en: "Back end & APIs" } },
  { id: "cloud", label: { ar: "السحابة و DevOps", en: "Cloud & DevOps" } },
];

export function technologiesIn(group: TechnologyGroup): TechnologyId[] {
  return (Object.keys(technologies) as TechnologyId[]).filter((id) => technologies[id].group === group);
}

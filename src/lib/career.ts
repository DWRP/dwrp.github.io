/** First day in technology, matching the EDP internship (April 2019). */
export const CAREER_START = new Date(2019, 3, 1);

export const JOB_IDS = ["job1", "job2", "job3", "job4"] as const;
export const DEGREE_IDS = ["cs", "technical"] as const;
export const CERT_IDS = ["gama", "cert1", "cert2", "cert3", "cert4", "cert5"] as const;
export const CLIENTS = [{ id: "wine", logo: "/companies/wine.svg" }] as const;

export const skillGroups = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Zustand",
    "Redux",
    "GraphQL",
    "HTML5",
    "CSS3",
  ],
  backend: [
    "C#",
    ".NET",
    "Node.js",
    "NestJS",
    "Express",
    "Strapi",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "TypeORM",
    "REST APIs",
    "GraphQL",
    "Microservices",
  ],
  mobile: [
    "React Native",
    "Expo",
    "Maps Integration",
    "Push Notifications",
    "Firebase",
    "iOS",
    "Android",
  ],
  devops: [
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure DevOps",
    "CI/CD",
    "GitHub Actions",
    "Nginx",
  ],
  tools: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Jira", "Webpack", "Vite"],
} as const;

export type SkillGroupId = keyof typeof skillGroups;

export function getYearsOfExperience(now = new Date()) {
  let years = now.getFullYear() - CAREER_START.getFullYear();
  const anniversary = new Date(
    now.getFullYear(),
    CAREER_START.getMonth(),
    CAREER_START.getDate(),
  );
  if (now < anniversary) years -= 1;
  return Math.max(0, years);
}

export function getCopyrightYear(now = new Date()) {
  return now.getFullYear();
}

export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export function cvFileName(locale: string) {
  return `Douglas-Pardim-CV-${locale}.pdf`;
}

export function cvPath(locale: string) {
  return `/cv/${cvFileName(locale)}`;
}

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MainShell } from "@/components/layout/MainShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";

export function Portfolio({ locale }: { locale: AppLocale }) {
  const t = getIndexCopy(locale);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t("nav.skipToContent")}
      </a>
      <Header />
      <MainShell locale={locale}>
        <HeroSection locale={locale} />
        <AboutSection locale={locale} />
        <ExperienceSection locale={locale} />
        <SkillsSection locale={locale} />
        <EducationSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ContactSection locale={locale} />
      </MainShell>
      <Footer locale={locale} />
    </>
  );
}

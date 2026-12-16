import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JOB_IDS } from "@/lib/career";
import {
  ExperienceJobs,
  type ExperienceJob,
} from "@/components/sections/ExperienceJobs";

export async function ExperienceSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  const jobs: ExperienceJob[] = JOB_IDS.map((jobId) => ({
    id: jobId,
    position: t(`experience.jobs.${jobId}.position`),
    company: t(`experience.jobs.${jobId}.company`),
    period: t(`experience.jobs.${jobId}.period`),
    description: t(`experience.jobs.${jobId}.description`),
    achievements: t.raw(`experience.jobs.${jobId}.achievements`) as string[],
  }));

  return (
    <section
      {...anchorProps(locale, "experience")}
      className="w-full bg-muted/50 py-20 md:py-28 lg:py-36"
    >
      <div className="container px-4 md:px-6">
        <SectionHeader
          title={t("experience.title")}
          subtitle={t("experience.subtitle")}
        />
        <ExperienceJobs
          jobs={jobs}
          achievementsTitle={t("experience.achievementsTitle")}
          viewMore={t("experience.viewMore")}
          viewLess={t("experience.viewLess")}
        />
      </div>
    </section>
  );
}

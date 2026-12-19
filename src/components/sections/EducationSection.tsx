import { Card, CardContent } from "@/components/ui/card";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FadeInView } from "@/components/motion/FadeInView";
import { CERT_IDS, DEGREE_IDS } from "@/lib/career";

export async function EducationSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  return (
    <section
      {...anchorProps(locale, "education")}
      className="w-full bg-muted/50 py-16 md:py-28 lg:py-36"
    >
      <div className="container px-4 md:px-6">
        <SectionHeader
          title={t("education.title")}
          subtitle={t("education.subtitle")}
        />

        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-4">
            {DEGREE_IDS.map((degreeId, index) => (
              <FadeInView key={degreeId} delay={index * 0.06}>
                <Card className="card-hover overflow-hidden border-primary/15 shadow-lg">
                  <div className="h-1.5 gradient-primary" />
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
                      <div className="rounded-xl bg-primary/10 p-4 text-primary">
                        <GraduationCap className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display mb-2 text-xl font-bold text-balance sm:text-2xl">
                          {t(`education.degrees.${degreeId}.title`)}
                        </h3>
                        <p className="mb-2 text-base font-semibold text-primary sm:text-lg">
                          {t(`education.degrees.${degreeId}.institution`)}
                        </p>
                        <p className="mb-3 inline-flex items-center gap-1 rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                          <Calendar className="h-3 w-3" aria-hidden />
                          {t(`education.degrees.${degreeId}.period`)}
                        </p>
                        <p className="text-pretty text-muted-foreground">
                          {t(`education.degrees.${degreeId}.description`)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            ))}
          </div>

          <FadeInView className="space-y-4">
            <div className="mb-6 flex items-center gap-2">
              <Award className="h-6 w-6 shrink-0 text-primary" aria-hidden />
              <h3 className="font-display text-2xl font-bold">
                {t("education.certifications.title")}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CERT_IDS.map((certId, index) => {
                const issuerKey = `education.certifications.${certId}.issuer`;
                const periodKey = `education.certifications.${certId}.period`;
                const issuer = t.has(issuerKey) ? t(issuerKey) : "";
                const period = t.has(periodKey) ? t(periodKey) : "";

                return (
                  <FadeInView key={certId} delay={index * 0.06}>
                    <Card className="card-hover h-full border-primary/15 shadow-md">
                      <CardContent className="p-6">
                        <div className="mb-3 rounded-lg bg-primary/10 p-2 text-primary w-fit">
                          <Award className="h-5 w-5" aria-hidden />
                        </div>
                        <h4 className="mb-2 text-base font-bold text-balance">
                          {t(`education.certifications.${certId}.name`)}
                        </h4>
                        {issuer ? (
                          <p className="text-sm text-muted-foreground">{issuer}</p>
                        ) : null}
                        {period ? (
                          <p className="mt-1 text-sm text-muted-foreground">{period}</p>
                        ) : null}
                      </CardContent>
                    </Card>
                  </FadeInView>
                );
              })}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

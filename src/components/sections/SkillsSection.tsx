import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { Code2, Database, Smartphone, Cloud, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FadeInView } from "@/components/motion/FadeInView";
import { skillGroups, type SkillGroupId } from "@/lib/career";

const skillCategories: { id: SkillGroupId; icon: typeof Code2 }[] = [
  { id: "frontend", icon: Code2 },
  { id: "backend", icon: Database },
  { id: "mobile", icon: Smartphone },
  { id: "devops", icon: Cloud },
  { id: "tools", icon: Wrench },
];

export async function SkillsSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  return (
    <section {...anchorProps(locale, "skills")} className="w-full py-20 md:py-28 lg:py-36">
      <div className="container px-4 md:px-6">
        <SectionHeader title={t("skills.title")} subtitle={t("skills.subtitle")} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <FadeInView key={category.id} delay={index * 0.08}>
                <Card className="card-hover h-full border-primary/15 shadow-lg">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-3 text-primary">
                        <Icon className="h-6 w-6" aria-hidden />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold">
                          {t(`skills.${category.id}.title`)}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {t(`skills.${category.id}.description`)}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroups[category.id].map((skill) => (
                        <Badge key={skill} variant="secondary" translate="no">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}

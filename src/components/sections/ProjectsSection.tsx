import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons/brand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CLIENTS } from "@/lib/career";
import { siteConfig } from "@/lib/siteConfig";
import { FadeInView } from "@/components/motion/FadeInView";
import Image from "next/image";

const projects = [
  { id: "app-ideas", hasLink: true, hasGithub: true },
  { id: "ominix", hasLink: true, hasGithub: true },
  { id: "portfolio", hasLink: true, hasGithub: true },
] as const;

export async function ProjectsSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  return (
    <section {...anchorProps(locale, "projects")} className="w-full py-20 md:py-28 lg:py-36">
      <div className="container px-4 md:px-6">
        <SectionHeader
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const tags = t.raw(
              `projects.projects-infos.${project.id}.tags`
            ) as string[] | undefined;
            const hasType = t.has(`projects.projects-infos.${project.id}.type`);

            return (
              <FadeInView key={project.id} delay={index * 0.08}>
                <Card className="card-hover flex h-full flex-col border-primary/15 shadow-lg">
                  <div className="h-1.5 gradient-primary" />
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex-1">
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-bold">
                          {t(`projects.projects-infos.${project.id}.name`)}
                        </h3>
                        {hasType && (
                          <Badge variant="secondary" className="text-xs">
                            {t(`projects.projects-infos.${project.id}.type`)}
                          </Badge>
                        )}
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground">
                        {t(`projects.projects-infos.${project.id}.desc`)}
                      </p>
                      {tags && tags.length > 0 && (
                        <div className="mb-4 flex flex-wrap gap-2">
                          {tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 border-t pt-4">
                      {project.hasLink && (
                        <a
                          href={t(`projects.projects-infos.${project.id}.link`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button variant="default" className="w-full">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            {t("projects.cta")}
                          </Button>
                        </a>
                      )}
                      {project.hasGithub && (
                        <a
                          href={t(
                            `projects.projects-infos.${project.id}.github`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t("projects.github")}
                          className={project.hasLink ? "" : "flex-1"}
                        >
                          <Button
                            variant="outline"
                            className={project.hasLink ? "" : "w-full"}
                          >
                            <Github className="h-4 w-4" aria-hidden />
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            );
          })}
        </div>

        <FadeInView className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">
            {t("projects.moreProjects")}
          </p>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg">
              <Github className="mr-2 h-5 w-5" aria-hidden />
              {t("projects.github")}
            </Button>
          </a>
        </FadeInView>

        <div className="mt-20">
          <FadeInView className="mb-8 text-center">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              {t("projects.clientsTitle")}
            </h3>
            <p className="mt-2 text-muted-foreground">{t("projects.clientsLead")}</p>
          </FadeInView>
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4">
            {CLIENTS.map((client) => (
              <FadeInView key={client.id}>
                <Card className="border-border/80 bg-card shadow-sm">
                  <CardContent className="flex flex-col items-start gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex h-20 w-full shrink-0 items-center justify-center rounded-lg bg-white px-4 sm:h-24 sm:w-40">
                      <Image
                        src={client.logo}
                        alt=""
                        width={140}
                        height={48}
                        className="h-10 w-auto"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold">
                        {t(`projects.companies.${client.id}.name`)}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {t(`projects.companies.${client.id}.stack`)}
                      </p>
                      <p className="mt-2 text-pretty text-sm text-muted-foreground">
                        {t(`projects.companies.${client.id}.summary`)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

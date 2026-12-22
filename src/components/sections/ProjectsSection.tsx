import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons/brand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CompanyDetails } from "@/components/sections/CompanyDetails";
import { CompanySlider } from "@/components/sections/CompanySlider";
import {
  CLIENTS,
  EMPLOYERS,
  fillTemplate,
  getClientMetrics,
  getClientOverflowCount,
} from "@/lib/career";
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
  const metrics = getClientMetrics();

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
                            <Badge key={tag} variant="outline" className="text-xs" translate="no">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 border-t pt-4">
                      {project.hasLink && (
                        <Button asChild variant="default" className="flex-1">
                          <a
                            href={t(`projects.projects-infos.${project.id}.link`)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" aria-hidden />
                            {t("projects.cta")}
                          </a>
                        </Button>
                      )}
                      {project.hasGithub && (
                        <a
                          href={t(
                            `projects.projects-infos.${project.id}.github`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t("projects.github")}
                          className={cn(
                            buttonVariants({ variant: "outline" }),
                            project.hasLink ? "" : "flex-1"
                          )}
                        >
                          <Github className="h-4 w-4" aria-hidden />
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
          <Button asChild variant="outline" size="lg">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" aria-hidden />
              {t("projects.github")}
            </a>
          </Button>
        </FadeInView>

        <div className="mt-20">
          <FadeInView className="mb-8 text-center">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              {t("projects.clientsTitle")}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              {t("projects.clientsOverview")}
            </p>
            <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-lg border border-border/80 bg-card px-4 py-3">
                <dt className="text-sm text-muted-foreground">
                  {t("projects.metrics.companies")}
                </dt>
                <dd className="font-display text-2xl font-bold">{metrics.companies}</dd>
              </div>
              <div className="rounded-lg border border-border/80 bg-card px-4 py-3">
                <dt className="text-sm text-muted-foreground">
                  {t("projects.metrics.technologies")}
                </dt>
                <dd className="font-display text-2xl font-bold">{metrics.technologies}</dd>
              </div>
            </dl>
          </FadeInView>
          <CompanySlider
            labels={{
              prev: t("projects.slider.prev"),
              next: t("projects.slider.next"),
              region: t("projects.slider.region"),
              carousel: t("projects.slider.carousel"),
              goTo: CLIENTS.map((client) =>
                fillTemplate(t("projects.slider.goTo"), {
                  name: t(`projects.companies.${client.id}.name`),
                }),
              ),
            }}
          >
            {CLIENTS.map((client) => {
              const name = t(`projects.companies.${client.id}.name`);
              const employerAt = fillTemplate(t("projects.employerAt"), {
                employer: EMPLOYERS[client.employer],
              });
              const overflow = getClientOverflowCount(client);

              return (
                <Card key={client.id} className="flex h-full flex-col border-border/80 bg-card shadow-sm">
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-white px-4">
                      <Image
                        src={client.logo}
                        alt=""
                        width={client.logoWidth}
                        height={client.logoHeight}
                        className="h-12 w-auto max-w-full object-contain"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold">{name}</h3>
                    <p className="text-sm text-muted-foreground/70">{employerAt}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {client.highlights.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs" translate="no">
                          {tech}
                        </Badge>
                      ))}
                      {overflow > 0 && (
                        <Badge variant="secondary" className="text-xs" translate="no">
                          +{overflow}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-3 flex-1 text-pretty text-sm text-muted-foreground">
                      {t(`projects.companies.${client.id}.summary`)}
                    </p>
                    <CompanyDetails
                      name={name}
                      employerAt={employerAt}
                      description={t(`projects.companies.${client.id}.description`)}
                      logo={client.logo}
                      logoWidth={client.logoWidth}
                      logoHeight={client.logoHeight}
                      stack={client.stack}
                      labels={{
                        details: t("projects.details"),
                        close: t("projects.close"),
                        groups: {
                          frontend: t("projects.stackGroups.frontend"),
                          backend: t("projects.stackGroups.backend"),
                          infra: t("projects.stackGroups.infra"),
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </CompanySlider>
        </div>
      </div>
    </section>
  );
}

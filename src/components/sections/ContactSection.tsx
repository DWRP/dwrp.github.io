import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { cvFileName, cvPath } from "@/lib/career";
import { Mail, Phone, Download, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "@/components/icons/brand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { siteConfig } from "@/lib/siteConfig";
import { FadeInView } from "@/components/motion/FadeInView";

export async function ContactSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  const contactLinks = [
    {
      icon: Mail,
      label: t("contact.cta.email"),
      href: `mailto:${siteConfig.email}`,
      value: siteConfig.email,
    },
    {
      icon: Phone,
      label: t("contact.cta.phone"),
      href: `tel:${siteConfig.phone}`,
      value: siteConfig.phoneDisplay,
    },
    {
      icon: Linkedin,
      label: t("contact.cta.linkedin"),
      href: siteConfig.links.linkedin,
      value: "linkedin.com/in/douglas-pardim",
    },
    {
      icon: Github,
      label: t("contact.cta.github"),
      href: siteConfig.links.github,
      value: "github.com/dwrp",
    },
  ];

  return (
    <section
      {...anchorProps(locale, "contact")}
      className="relative w-full overflow-hidden bg-muted/50 py-20 md:py-28 lg:py-36"
    >
      <div className="container relative z-10 px-4 md:px-6">
        <SectionHeader
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
          description={t("contact.description")}
        />

        <div className="mx-auto max-w-4xl">
          <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <FadeInView key={link.label} delay={index * 0.08}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Card className="card-hover group h-full cursor-pointer border-primary/15 shadow-lg">
                      <CardContent className="p-6 text-center">
                        <div className="mb-4 inline-flex rounded-full bg-primary p-4 text-primary-foreground transition-transform group-hover:scale-105">
                          <Icon className="h-6 w-6" aria-hidden />
                        </div>
                        <h3 className="mb-2 font-semibold">{link.label}</h3>
                        <p className="break-all text-sm text-muted-foreground">
                          {link.value}
                        </p>
                      </CardContent>
                    </Card>
                  </a>
                </FadeInView>
              );
            })}
          </div>

          <FadeInView>
            <Card className="overflow-hidden border-primary/15 shadow-xl">
              <div className="h-1.5 gradient-primary" />
              <CardContent className="p-8 md:p-12">
                <div className="space-y-6 text-center">
                  <div className="mb-4 inline-flex rounded-full bg-primary p-4 text-primary-foreground">
                    <Mail className="h-8 w-8" aria-hidden />
                  </div>
                  <h3 className="font-display text-2xl font-bold md:text-3xl">
                    {t("contact.readyTitle")}
                  </h3>
                  <p className="mx-auto max-w-xl text-muted-foreground">
                    {t("contact.readyDescription")}
                  </p>
                  <div className="flex flex-col items-stretch justify-center gap-3 pt-4 sm:flex-row sm:flex-wrap">
                    <Button asChild size="lg" className="w-full font-semibold shadow-xl sm:w-auto">
                      <a href={`mailto:${siteConfig.email}`}>
                        <Mail className="mr-2 h-5 w-5" aria-hidden />
                        {t("contact.cta.email")}
                        <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="w-full font-semibold sm:w-auto"
                    >
                      <a href={cvPath(locale)} download={cvFileName(locale)}>
                        <Download className="mr-2 h-5 w-5" aria-hidden />
                        {t("contact.cta.cv")}
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

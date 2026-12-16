import { Button } from "@/components/ui/button";
import { cvFileName, cvPath } from "@/lib/career";
import { anchorProps } from "@/lib/anchors";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/icons/brand";
import { siteConfig } from "@/lib/siteConfig";
import { YearsText } from "@/components/LiveText";
import { FadeIn } from "@/components/motion/FadeIn";
import { BounceHint } from "@/components/motion/BounceHint";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";

export async function HeroSection({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  return (
    <section
      {...anchorProps(locale, "home")}
      className="relative -mt-14 flex min-h-[100svh] w-full items-center overflow-hidden pt-14"
    >
      <HeroBackdrop />

      <div className="relative z-10 container flex flex-col items-center px-4 py-20 text-center sm:py-24 md:px-6">
        <FadeIn>
          <p className="text-base font-medium tracking-wide text-white/85 sm:text-lg">
            {t("hero.greeting")}
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <p className="font-display mt-3 text-4xl font-bold tracking-tight text-balance text-white sm:text-6xl md:text-7xl">
            {t("hero.name")}
          </p>
        </FadeIn>

        <FadeIn delay={0.16}>
          <h1 className="font-display mt-4 text-2xl font-semibold text-balance text-white sm:text-4xl">
            {t("hero.title")}
          </h1>
        </FadeIn>

        <FadeIn delay={0.22}>
          <p className="mt-3 text-lg text-white/90 md:text-xl">
            {t("hero.subtitle")}
          </p>
        </FadeIn>

        <FadeIn delay={0.28}>
          <p className="mt-4 max-w-2xl text-base text-pretty text-white/80 md:text-lg">
            {t("hero.description")}
          </p>
        </FadeIn>

        <FadeIn delay={0.34}>
          <div className="mt-8">
            <p className="font-display text-4xl font-bold text-white sm:text-5xl">
              <YearsText template={t.raw("hero.stats.experience") as string} />
            </p>
            <p className="mt-1 text-sm font-medium tracking-wide text-white/80 uppercase">
              {t("hero.stats.experienceLabel")}
            </p>
          </div>
        </FadeIn>

        <FadeIn
          delay={0.4}
          className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center"
        >
          <a href="#projects" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full bg-white font-semibold text-[hsl(173_80%_26%)] shadow-lg hover:bg-white/90 sm:w-auto"
            >
              {t("hero.cta.projects")}
            </Button>
          </a>
          <a href="#contact" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full border-white/80 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              {t("hero.cta.contact")}
            </Button>
          </a>
          <a
            href={cvPath(locale)}
            download={cvFileName(locale)}
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              variant="ghost"
              className="w-full font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <Download className="mr-2 h-5 w-5" />
              {t("hero.cta.cv")}
            </Button>
          </a>
        </FadeIn>

        <FadeIn delay={0.48} className="mt-8 flex justify-center gap-3">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("contact.socialGithub")}
            className="rounded-full border border-white/35 bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <Github className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("contact.socialLinkedin")}
            className="rounded-full border border-white/35 bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <Linkedin className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label={t("contact.socialEmail")}
            className="rounded-full border border-white/35 bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <Mail className="h-5 w-5" aria-hidden />
          </a>
        </FadeIn>

        <BounceHint className="mt-12">
          <a
            href="#about"
            aria-label={t("contact.scrollToAbout")}
            className="inline-flex text-white/80 transition hover:text-white"
          >
            <ArrowDown className="h-7 w-7" aria-hidden />
          </a>
        </BounceHint>
      </div>
    </section>
  );
}

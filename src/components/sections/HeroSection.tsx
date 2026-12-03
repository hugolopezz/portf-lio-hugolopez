import { ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { heroData } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="border-b border-border bg-surface py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          {heroData.eyebrow}
        </p>

        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
          {heroData.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {heroData.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={heroData.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            {heroData.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={heroData.secondaryCta.href}
            className="inline-flex items-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            {heroData.secondaryCta.label}
          </a>
        </div>

        <div className="mt-8 flex items-center gap-6 border-t border-border pt-6 text-sm text-muted">
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
          >
            LinkedIn
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Cloud,
  ExternalLink,
  Gauge,
  GitBranch,
  Monitor,
  Server,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { brandLinks, heroData, pokeHeroData } from "@/data/portfolio";
import { BrandLogo } from "@/components/ui/BrandLogo";


const pillarIcons: LucideIcon[] = [
  Monitor,
  Server,
  Cloud,
  GitBranch,
  BarChart3,
  Gauge,
  Tags,
  Activity,
];

export function HeroSection() {
  const hasScreenshot = fs.existsSync(
    path.join(process.cwd(), "public", "images", "pokehero.jpg")
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border py-10 sm:py-14 lg:py-16"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {heroData.eyebrow}
            </div>

            <p className="mt-6 text-lg font-medium text-muted">Olá, eu sou</p>
            <h1 className="mt-1 text-5xl font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Hugo <span className="text-gradient">Lopez</span>
            </h1>

            <p className="mt-5 max-w-2xl text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              {heroData.headline}
            </p>

            <p className="mt-4 font-mono text-sm font-medium text-accent sm:text-base">
              {heroData.description}
            </p>

            <a
              href="#marcas"
              className="group mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-surface/80 py-2.5 pr-4 pl-2.5 transition-colors hover:border-accent/50"
            >
              <span className="flex -space-x-2">
                {brandLinks.map((b) => (
                  <span key={b.name} className="rounded-xl ring-2 ring-background">
                    <BrandLogo name={b.name} size="sm" />
                  </span>
                ))}
              </span>
              <span className="text-sm font-semibold text-foreground">
                Samsung, Whirlpool, Rommanel
                <span className="ml-1 text-accent transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={heroData.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-opacity hover:opacity-90"
              >
                {heroData.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60"
              >
                LinkedIn
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ol className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroData.pillars.map((pillar, i) => (
                <li
                  key={pillar.title}
                  className="rounded-xl border border-border bg-surface/80 p-4"
                >
                  <span className="font-mono text-xs font-bold text-accent-2">
                    0{i + 1}
                  </span>
                  <p className="mt-1 text-base font-bold text-foreground">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">
                    {pillar.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="fade-up-delay lg:col-span-5">
            <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-emerald-300 uppercase">
              ★ Meu produto · Full Stack do zero
            </p>
            <a
              href={pokeHeroData.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-2xl border border-emerald-400/40 bg-surface-elevated shadow-2xl shadow-emerald-950/40 transition-all hover:-translate-y-1 hover:border-emerald-300/70"
            >
              <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-muted">
                    pokehero.com.br
                  </span>
                </div>
              </div>

              {hasScreenshot && (
                <div className="relative aspect-video w-full overflow-hidden bg-background">
                  <Image
                    src="/images/pokehero.jpg"
                    alt="Captura de tela do projeto Poke Hero World"
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 shadow-lg">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    1.000+ ativos/dia
                  </span>
                </div>
              )}

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                      {pokeHeroData.subtitle}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-foreground">
                      {pokeHeroData.title}
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent group-hover:underline">
                    Acessar
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pokeHeroData.headline}
                </p>

                <ol className="mt-4 grid grid-cols-2 gap-2">
                  {pokeHeroData.pillars.map((pillar, i) => {
                    const Icon = pillarIcons[i] ?? Monitor;
                    return (
                      <li
                        key={pillar.title}
                        className="flex items-center gap-2.5 rounded-lg border border-emerald-400/15 bg-background/60 px-2.5 py-2"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-400/10 text-emerald-300">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold text-foreground">
                            {pillar.title}
                          </span>
                          <span className="block truncate text-[11px] text-muted">
                            {pillar.detail}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

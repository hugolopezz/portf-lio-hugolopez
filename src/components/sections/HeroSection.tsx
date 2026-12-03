import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { heroData, pokeHeroData } from "@/data/portfolio";

export function HeroSection() {
  const screenshotPath = path.join(
    process.cwd(),
    "public",
    "images",
    "pokehero.jpg"
  );
  const hasScreenshot = fs.existsSync(screenshotPath);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.10),_transparent_60%)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Coluna Esquerda: Identidade e Proposta de Valor */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {heroData.eyebrow}
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              {heroData.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted">
              {heroData.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={heroData.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-accent-hover"
              >
                {heroData.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <div>
                <p className="text-lg font-semibold text-foreground">2019+</p>
                <p className="text-xs text-muted">Experiência</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">
                  Whirlpool & Samsung
                </p>
                <p className="text-xs text-muted">E-commerce & Escala</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">
                  Tech Lead
                </p>
                <p className="text-xs text-muted">Arquitetura Front-end</p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Projeto Principal em Destaque (Poke Hero World) */}
          <div className="lg:col-span-6">
            <div className="group overflow-hidden rounded-2xl border border-cyan-500/30 bg-surface-elevated shadow-2xl shadow-cyan-950/20 transition-colors hover:border-accent/60">
              <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="ml-2 font-mono text-xs text-muted">
                    pokehero.com.br
                  </span>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  1.000+ ativos/dia
                </span>
              </div>

              {hasScreenshot && (
                <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-background">
                  <Image
                    src="/images/pokehero.jpg"
                    alt="Captura de tela do projeto Poke Hero World"
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-foreground">
                    {pokeHeroData.title}
                  </h2>
                  <a
                    href={pokeHeroData.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    Acessar
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pokeHeroData.headline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pokeHeroData.stacks.slice(0, 7).map((stack) => (
                    <span
                      key={stack}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-accent"
                    >
                      {stack}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

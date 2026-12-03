import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { pokeHeroData } from "@/data/portfolio";

export function PokeHeroSection() {
  const screenshotPath = path.join(
    process.cwd(),
    "public",
    "images",
    "pokehero.jpg"
  );
  const hasScreenshot = fs.existsSync(screenshotPath);

  return (
    <section className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-accent/30 bg-surface-elevated">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-accent">
                {pokeHeroData.subtitle}
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {pokeHeroData.title}
              </h2>

              <p className="mt-3 text-base font-medium leading-relaxed text-foreground/90">
                {pokeHeroData.headline}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {pokeHeroData.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-muted">
                {pokeHeroData.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {pokeHeroData.stacks.map((stack) => (
                  <span
                    key={stack}
                    className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-accent"
                  >
                    {stack}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href={pokeHeroData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-accent-hover"
                >
                  Acessar pokehero.com.br
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-background shadow-lg">
                <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="ml-2 truncate font-mono text-[11px] text-muted">
                    pokehero.com.br
                  </span>
                </div>

                {hasScreenshot ? (
                  <Image
                    src="/images/pokehero.jpg"
                    alt="Captura de tela do projeto Poke Hero World"
                    width={800}
                    height={500}
                    className="h-auto w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center p-6 text-center">
                    <p className="font-mono text-xs font-medium text-accent">
                      pokehero.com.br
                    </p>
                    <p className="mt-2 text-xs text-muted">
                      Plataforma Web em Tempo Real · Go + WebSockets +
                      PostgreSQL + AWS
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

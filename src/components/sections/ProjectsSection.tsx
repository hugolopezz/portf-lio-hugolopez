import { ExternalLink } from "lucide-react";
import { brandLinks, projectsData } from "@/data/portfolio";

const brandDomains: Record<string, string> = {
  Rommanel: "rommanel.com.br",
  "Samsung Argentina": "shop.samsung.com",
  Brastemp: "brastemp.com.br",
  Consul: "consul.com.br",
  KitchenAid: "kitchenaid.com.br",
  "Compra Certa": "compracerta.com.br",
};

export function ProjectsSection() {
  return (
    <section id="projetos" className="border-b border-border py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
              Cases & Arquitetura
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Projetos em destaque
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Soluções de e-commerce, arquitetura Front-end e alta escala para
            grandes operações.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
            Marcas:
          </span>
          {brandLinks.map((brand) => {
            const domain = brandDomains[brand.name] ?? "google.com";
            return (
              <a
                key={brand.name}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-slate-600/70 bg-surface-elevated px-3.5 py-2 text-xs font-semibold tracking-tight text-white shadow-sm transition-all hover:border-accent hover:text-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                  alt={`Logo ${brand.name}`}
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded bg-white object-contain p-0.5"
                  loading="lazy"
                />
                <span>{brand.name}</span>
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all hover:border-cyan-400/60 hover:bg-surface-elevated sm:p-7 ${
                project.highlight
                  ? "border-cyan-400/50 border-t-2 border-t-cyan-400 bg-surface-elevated shadow-lg shadow-cyan-950/20"
                  : "border-border bg-surface"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {project.number}
                    </span>
                    {project.company && (
                      <>
                        <span className="text-border" aria-hidden="true">
                          /
                        </span>
                        <span className="text-xs font-medium text-muted">
                          {project.company}
                        </span>
                      </>
                    )}
                  </div>

                  {project.highlight && (
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      Destaque
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {project.flowSteps && (
                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {project.flowSteps.map((step, index) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground">
                          {step}
                        </span>
                        {index < project.flowSteps!.length - 1 && (
                          <span className="text-xs text-accent" aria-hidden="true">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {project.brands && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.brands.map((brand) => (
                      <span
                        key={brand}
                        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                )}

                {project.modules && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-muted">
                      Host →
                    </span>
                    {project.modules.map((mod) => (
                      <span
                        key={mod}
                        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        Módulo {mod}
                      </span>
                    ))}
                  </div>
                )}

                {project.details && (
                  <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-sm text-muted">
                    {project.details.slice(0, 3).map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {project.technologies && (
                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { projectsData } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projetos" className="border-b border-border py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            Portfólio técnico
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Projetos em destaque
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Contexto técnico, arquitetura e soluções aplicadas em ambientes de
            grande porte.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                project.highlight
                  ? "border-accent/40 bg-surface-elevated hover:border-accent"
                  : "border-border bg-surface hover:border-accent/50"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-accent">
                      PROJETO {project.number}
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
                    <span className="rounded-full border border-accent/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      Destaque em Arquitetura
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {project.description}
                </p>

                {project.flowSteps && (
                  <div className="mt-6">
                    <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Etapas do fluxo
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.flowSteps.map((step, index) => (
                        <div key={step} className="flex items-center gap-2">
                          <span className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                            {step}
                          </span>
                          {index < project.flowSteps!.length - 1 && (
                            <span className="text-accent" aria-hidden="true">
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.brands && project.components && (
                  <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                        Marcas
                      </p>
                      <p className="mt-1.5 text-sm text-muted">
                        {project.brands.join(" · ")}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                        Componentes
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.components.map((comp) => (
                          <span
                            key={comp}
                            className="rounded border border-border bg-background px-2 py-0.5 text-xs text-foreground"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {project.modules && (
                  <div className="mt-6 rounded-lg border border-border bg-background p-4">
                    <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Estrutura modular
                    </p>
                    <div className="mt-3 flex flex-col items-center gap-2.5">
                      <div className="w-full max-w-xs rounded border border-accent/50 bg-surface-elevated px-3 py-1.5 text-center text-xs font-semibold text-foreground">
                        Aplicação Principal (Host)
                      </div>
                      <div className="h-3 w-px bg-border" aria-hidden="true" />
                      <div className="grid w-full grid-cols-3 gap-2">
                        {project.modules.map((mod) => (
                          <div
                            key={mod}
                            className="rounded border border-border bg-surface px-2 py-1.5 text-center"
                          >
                            <p className="text-xs font-medium text-foreground">
                              {mod}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {project.details && (
                  <div className="mt-6">
                    {project.detailsLabel && (
                      <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                        {project.detailsLabel}
                      </p>
                    )}
                    <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
                      {project.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {project.technologies && (
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-accent"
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

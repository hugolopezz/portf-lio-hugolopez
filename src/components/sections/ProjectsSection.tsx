import { projectsData } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projetos" className="border-b border-border py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Projetos em destaque
          </h2>
          <p className="mt-3 text-base text-muted">
            Contexto técnico, arquitetura e soluções aplicadas em ambientes de
            grande porte.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className={`rounded-lg border p-6 sm:p-8 ${
                project.highlight
                  ? "border-accent/40 bg-surface"
                  : "border-border bg-surface"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-accent">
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
                  <span className="rounded-full border border-accent/30 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Destaque em Arquitetura
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-xl font-semibold text-foreground">
                {project.title}
              </h3>

              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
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
                        <span className="rounded border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                          {step}
                        </span>
                        {index < project.flowSteps!.length - 1 && (
                          <span className="text-muted" aria-hidden="true">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.brands && project.components && (
                <div className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Marcas envolvidas
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      {project.brands.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Componentes padronizados
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.components.map((comp) => (
                        <span
                          key={comp}
                          className="rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {project.modules && (
                <div className="mt-6 rounded-md border border-border bg-background p-4 sm:p-5">
                  <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                    Estrutura modular
                  </p>
                  <div className="mt-4 flex flex-col items-center gap-3">
                    <div className="w-full max-w-xs rounded border border-foreground bg-surface px-4 py-2 text-center text-xs font-semibold text-foreground">
                      Aplicação Principal (Host)
                    </div>
                    <div
                      className="h-4 w-px bg-border"
                      aria-hidden="true"
                    />
                    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
                      {project.modules.map((mod) => (
                        <div
                          key={mod}
                          className="rounded border border-border bg-surface px-3 py-2 text-center"
                        >
                          <p className="text-xs font-medium text-foreground">
                            Módulo {mod}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-muted">
                            Deploy independente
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
                  <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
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

              {project.technologies && (
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted"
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

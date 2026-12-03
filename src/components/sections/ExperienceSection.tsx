import { experiencesData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="border-b border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Experiência profissional
        </h2>

        <div className="mt-12 divide-y divide-border">
          {experiencesData.map((exp) => (
            <article
              key={exp.company}
              className="py-10 first:pt-0 last:pb-0"
            >
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="text-xl font-semibold text-foreground">
                    {exp.company}
                  </h3>

                  {exp.periodLabel && (
                    <p className="mt-1 font-mono text-xs text-accent">
                      {exp.periodLabel}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                    {exp.evolution.map((role, idx) => (
                      <span key={role} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span className="text-muted" aria-hidden="true">
                            →
                          </span>
                        )}
                        <span>{role}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-muted">
                    {exp.summary}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Responsabilidades
                    </h4>
                    <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.projects && exp.projects.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                        Projetos desenvolvidos
                      </h4>
                      <p className="mt-2 text-sm text-muted">
                        {exp.projects.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

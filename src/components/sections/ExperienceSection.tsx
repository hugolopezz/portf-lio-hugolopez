import { ExternalLink } from "lucide-react";
import { experiencesData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="border-b border-border bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
              Trajetória
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Experiência profissional
            </h2>
          </div>
          <p className="text-sm text-muted">
            Ordem cronológica — do mais recente ao início em 2019
          </p>
        </div>

        <div className="mt-10 divide-y divide-border">
          {experiencesData.map((exp) => (
            <article
              key={`${exp.company}-${exp.periodLabel}`}
              className="py-8 first:pt-0 last:pb-0"
            >
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.company}
                    </h3>
                    {exp.url && (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Acessar loja ${exp.company}`}
                        className="inline-flex items-center text-accent hover:text-accent-hover"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-accent">
                    {exp.role}
                  </p>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {exp.periodLabel}
                  </p>

                  {exp.location && (
                    <p className="mt-0.5 text-xs text-muted">{exp.location}</p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-slate-100">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

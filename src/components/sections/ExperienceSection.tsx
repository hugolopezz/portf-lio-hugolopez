import { ExternalLink } from "lucide-react";
import { experiencesData } from "@/data/portfolio";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURED = 3;

export function ExperienceSection() {
  const featured = experiencesData.slice(0, FEATURED);
  const earlier = experiencesData.slice(FEATURED);

  return (
    <section id="experiencia" className="border-b border-border bg-surface/60 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Trajetória"
          title="Experiência profissional"
          description="Do mais recente ao início em 2019."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {featured.map((exp, i) => (
            <article
              key={exp.company}
              className={`reveal flex flex-col rounded-2xl border bg-surface-elevated p-5 transition-colors hover:border-accent/50 ${
                i === 0 ? "border-accent/40" : "border-border"
              }`}
            >
              <div className="flex items-center gap-3">
                <BrandLogo name={exp.company} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate text-lg font-bold text-foreground">{exp.company}</h3>
                    {exp.url && (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Acessar loja ${exp.company}`}
                        className="text-accent hover:text-accent-hover"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="whitespace-nowrap font-mono text-[11px] text-muted">
                    {exp.periodLabel.split(" · ")[0]}
                  </p>
                  {exp.periodLabel.split(" · ")[1] && (
                    <span className="mt-1 inline-block whitespace-nowrap rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">
                      {exp.periodLabel.split(" · ")[1]}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm font-semibold text-accent">{exp.role}</p>

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
                {exp.responsibilities.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span className="line-clamp-2">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {exp.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {earlier.length > 0 && (
          <ul className="reveal mt-4 divide-y divide-border rounded-2xl border border-border bg-surface">
            {earlier.map((exp) => (
              <li key={exp.company} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5">
                <BrandLogo name={exp.company} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-semibold text-foreground">{exp.company}</span>
                    <span className="text-sm text-accent">{exp.role}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {exp.responsibilities.join(" · ")}
                  </p>
                </div>
                <span className="whitespace-nowrap font-mono text-[11px] text-muted">{exp.periodLabel}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

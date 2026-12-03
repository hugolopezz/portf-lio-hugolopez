import { ArrowRight } from "lucide-react";
import { projectsData, rommanelProject } from "@/data/portfolio";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Cor leve de destaque por projeto (classes estáticas para o Tailwind)
const tones = [
  {
    card: "border-cyan-400/40 bg-gradient-to-br from-cyan-500/15 via-surface-elevated to-surface-elevated hover:border-cyan-300/70",
    text: "text-cyan-300",
    dot: "bg-cyan-400",
    chip: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
    badge: "bg-cyan-400 text-slate-950",
  },
  {
    card: "border-violet-400/30 bg-gradient-to-br from-violet-500/12 to-surface hover:border-violet-300/60",
    text: "text-violet-300",
    dot: "bg-violet-400",
    chip: "border-violet-400/25 bg-violet-400/10 text-violet-200",
    badge: "bg-violet-400 text-slate-950",
  },
  {
    card: "border-amber-400/30 bg-gradient-to-br from-amber-500/10 to-surface hover:border-amber-300/60",
    text: "text-amber-300",
    dot: "bg-amber-400",
    chip: "border-amber-400/25 bg-amber-400/10 text-amber-200",
    badge: "bg-amber-400 text-slate-950",
  },
  {
    card: "border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 to-surface hover:border-emerald-300/60",
    text: "text-emerald-300",
    dot: "bg-emerald-400",
    chip: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
    badge: "bg-emerald-400 text-slate-950",
  },
];

export function ProjectsSection() {
  return (
    <section id="projetos" className="border-b border-border py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cases & Arquitetura"
          title="Projetos em destaque"
          description="E-commerce, arquitetura Front-end e alta escala."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <RommanelCard />

          {projectsData.filter((p) => p.highlight).map((project, i) => {
            const t = tones[i % tones.length];
            const tags = project.highlight ? null : project.details;

            return (
              <article
                key={project.id}
                className={`reveal group flex flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 sm:p-6 ${t.card} ${
                  project.highlight ? "md:col-span-3" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {project.company ? (
                      <BrandLogo name={project.company} size="sm" />
                    ) : (
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 font-mono text-xs font-bold ${t.text}`}>
                        {project.number}
                      </span>
                    )}
                    <span className={`text-xs font-semibold tracking-wide uppercase ${t.text}`}>
                      {project.company ?? "Arquitetura"}
                    </span>
                  </div>
                  {project.highlight && (
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${t.badge}`}>
                      ★ Destaque
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-foreground sm:text-xl">
                  {project.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed text-muted ${project.highlight ? "max-w-3xl" : ""}`}>
                  {project.description}
                </p>

                {project.flowSteps && (
                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {project.flowSteps.map((step, n) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-background/60 px-2.5 py-1 text-xs font-semibold text-foreground">
                          <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold ${t.badge}`}>
                            {n + 1}
                          </span>
                          {step}
                        </span>
                        {n < project.flowSteps!.length - 1 && (
                          <ArrowRight className={`h-3.5 w-3.5 ${t.text}`} aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {project.highlight && project.details && (
                  <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm text-slate-200 md:grid-cols-2">
                    {project.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}

                {project.brands && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.brands.map((brand) => (
                      <span key={brand} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-background/60 py-1 pr-2.5 pl-1 text-xs font-semibold text-foreground">
                        <BrandLogo name={brand} size="xs" />
                        {brand}
                      </span>
                    ))}
                  </div>
                )}

                {tags && (
                  <ol className="mt-4 space-y-2 text-sm font-medium text-slate-200">
                    {tags.map((tag, n) => (
                      <li key={tag} className="flex items-center gap-2.5">
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${t.badge}`}>
                          {n + 1}
                        </span>
                        {tag}
                      </li>
                    ))}
                  </ol>
                )}

                {project.technologies && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${t.chip}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          <WhirlpoolCard />
        </div>
      </div>
    </section>
  );
}

function WhirlpoolCard() {
  const items = projectsData.filter((p) => !p.highlight);
  const colTones = [tones[1], tones[2], tones[3]];

  return (
    <article className="reveal flex flex-col rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/12 via-surface-elevated to-surface-elevated p-5 transition-all hover:-translate-y-0.5 hover:border-violet-300/60 sm:p-6 md:col-span-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandLogo name="Whirlpool" size="sm" />
          <span className="text-xs font-semibold tracking-wide text-violet-300 uppercase">
            Whirlpool
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Brastemp", "Consul", "KitchenAid", "Compra Certa"].map((brand) => (
            <span
              key={brand}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-background/60 py-1 pr-2.5 pl-1 text-xs font-semibold text-foreground"
            >
              <BrandLogo name={brand} size="xs" />
              {brand}
            </span>
          ))}
        </div>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-foreground sm:text-xl">
        Design System, Micro Front-end e performance em alta escala
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        3 anos e 7 meses como Tech Lead nas marcas do grupo.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((project, i) => {
          const t = colTones[i % colTones.length];
          return (
            <div
              key={project.id}
              className="rounded-xl border border-white/10 bg-background/50 p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className={`flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold ${t.badge}`}>
                  {i + 1}
                </span>
                <h4 className="text-base font-bold text-foreground">
                  {project.title.replace("Arquitetura ", "")}
                </h4>
              </div>
              <p className="mt-2 text-sm text-muted">{project.description}</p>
              {project.details && (
                <ul className="mt-3 space-y-1.5 text-sm font-medium text-slate-200">
                  {project.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}

function RommanelCard() {
  const r = rommanelProject;
  return (
    <article className="reveal flex flex-col rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-500/12 via-surface-elevated to-surface-elevated p-5 transition-all hover:-translate-y-0.5 hover:border-amber-300/70 sm:p-6 md:col-span-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandLogo name={r.company} size="sm" />
          <span className="text-xs font-semibold tracking-wide text-amber-300 uppercase">
            {r.company}
          </span>
        </div>
        <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-slate-950">
          Mais recente
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-foreground sm:text-xl">
        {r.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{r.description}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {r.columns.map((col, i) => (
          <div key={col.title} className="rounded-xl border border-white/10 bg-background/50 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-400 text-[11px] font-bold text-slate-950">
                {i + 1}
              </span>
              <h4 className="text-base font-bold text-foreground">{col.title}</h4>
            </div>

            {"flow" in col && col.flow && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {col.flow.map((step, n) => (
                  <div key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 text-xs font-semibold text-amber-100">
                      {step}
                    </span>
                    {n < col.flow.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-amber-300" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            )}

            <ul className="mt-3 space-y-1.5 text-sm font-medium text-slate-200">
              {col.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {r.technologies.map((tech) => (
          <span key={tech} className="rounded-md border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-200">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

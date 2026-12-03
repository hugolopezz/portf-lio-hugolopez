import { ExternalLink } from "lucide-react";
import { brandLinks } from "@/data/portfolio";
import { BrandLogo } from "@/components/ui/BrandLogo";

const context: Record<string, { group: string; tone: string }> = {
  Rommanel: { group: "E-commerce próprio", tone: "hover:border-amber-300/70 hover:shadow-amber-500/20" },
  "Samsung Argentina": { group: "Checkout customizado", tone: "hover:border-sky-300/70 hover:shadow-sky-500/20" },
  Brastemp: { group: "Tracking", tone: "hover:border-cyan-300/70 hover:shadow-cyan-500/20" },
  Consul: { group: "Tracking", tone: "hover:border-emerald-300/70 hover:shadow-emerald-500/20" },
  KitchenAid: { group: "Tracking", tone: "hover:border-rose-300/70 hover:shadow-rose-500/20" },
  "Compra Certa": { group: "Carteira digital", tone: "hover:border-violet-300/70 hover:shadow-violet-500/20" },
};

const facts = [
  { value: "6", label: "marcas" },
  { value: "2", label: "países" },
  { value: "Black Friday", label: "sem travar" },
];

export function BrandsSection() {
  return (
    <section
      id="marcas"
      aria-label="Marcas atendidas"
      className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface-elevated to-background py-12 sm:py-16"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 to-violet-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-accent to-accent-2" />
              Grandes marcas
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Marcas que <span className="text-gradient">rodam meu código</span>
            </h2>
          </div>
          <dl className="flex gap-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-border bg-background/60 px-4 py-2.5 text-center">
                <dd className="text-xl font-black text-foreground">{f.value}</dd>
                <dt className="text-[11px] font-medium text-muted uppercase">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <ul className="reveal mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brandLinks.map((brand) => {
            const c = context[brand.name];
            return (
              <li key={brand.name}>
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex h-full flex-col items-center rounded-2xl border border-white/10 bg-surface px-3 pt-6 pb-4 text-center shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${c?.tone ?? ""}`}
                >
                  <ExternalLink
                    className="absolute top-3 right-3 h-3.5 w-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <BrandLogo name={brand.name} size="xl" />
                  </span>
                  <span className="mt-4 text-base font-bold text-foreground">
                    {brand.name}
                  </span>
                  {c && (
                    <span className="mt-1 text-[11px] font-medium text-muted">
                      {c.group}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import {
  Cloud,
  Code2,
  FlaskConical,
  GitBranch,
  Layers,
  Server,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { skillsData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const meta: Record<string, { icon: LucideIcon; color: string }> = {
  "Front-end": { icon: Code2, color: "text-cyan-300 bg-cyan-400/10" },
  "Back-end": { icon: Server, color: "text-violet-300 bg-violet-400/10" },
  "E-commerce & Analytics": { icon: ShoppingCart, color: "text-amber-300 bg-amber-400/10" },
  Arquitetura: { icon: Layers, color: "text-emerald-300 bg-emerald-400/10" },
  "Cloud & Infra": { icon: Cloud, color: "text-sky-300 bg-sky-400/10" },
  DevOps: { icon: GitBranch, color: "text-rose-300 bg-rose-400/10" },
  Testes: { icon: FlaskConical, color: "text-lime-300 bg-lime-400/10" },
};

export function SkillsSection() {
  return (
    <section id="tecnologias" className="border-b border-border py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Stack & Especialidades" title="Tecnologias" />

        <div className="reveal mt-8 divide-y divide-border rounded-2xl border border-border bg-surface">
          {skillsData.map((group) => {
            const m = meta[group.category] ?? meta["Front-end"];
            const Icon = m.icon;
            return (
              <div
                key={group.category}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex w-56 shrink-0 items-center gap-3">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${m.color}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-bold text-foreground">{group.category}</h3>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { aboutData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tones = [
  "from-cyan-500/15 border-cyan-400/30 text-cyan-300",
  "from-violet-500/15 border-violet-400/30 text-violet-300",
  "from-amber-500/15 border-amber-400/30 text-amber-300",
  "from-emerald-500/15 border-emerald-400/30 text-emerald-300",
];

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-border py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Quem sou"
          title={aboutData.title}
          description={aboutData.summary}
        />

        <ol className="reveal mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.steps.map((step, i) => (
            <li
              key={step.number}
              className={`relative rounded-2xl border bg-gradient-to-br to-surface p-5 ${tones[i % tones.length]}`}
            >
              <span className="font-mono text-3xl font-black opacity-90">
                {step.number}
              </span>
              <p className="mt-3 text-base font-bold text-foreground">{step.title}</p>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <ul className="reveal mt-4 flex flex-wrap gap-2">
          {aboutData.strengths.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-slate-200"
            >
              ✓ {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

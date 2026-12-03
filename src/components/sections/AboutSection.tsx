import { aboutData } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-border py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {aboutData.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-l border-border pl-6">
              <p className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                Evolução desde 2019
              </p>

              <ol className="mt-6 space-y-6">
                {aboutData.timeline.map((item) => (
                  <li key={item.stage} className="relative">
                    <span
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-foreground">
                      {item.stage}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.label}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

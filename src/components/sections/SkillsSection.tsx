import { complementaryData, skillsData } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="tecnologias"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Tecnologias e especialidades
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group) => (
            <div key={group.category} className="border-t border-border pt-4">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <h3 className="text-lg font-semibold text-foreground">
            Conhecimentos técnicos complementares
          </h3>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {complementaryData.map((topic) => (
              <div
                key={topic.title}
                className="rounded-lg border border-border bg-surface p-5"
              >
                <h4 className="text-sm font-semibold text-foreground">
                  {topic.title}
                </h4>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {topic.items.map((item) => (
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

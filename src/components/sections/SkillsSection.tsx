import { skillsData } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="tecnologias"
      className="border-b border-border py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
              Stack & Especialidades
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Tecnologias e conhecimentos técnicos
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <h3 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                {group.category}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

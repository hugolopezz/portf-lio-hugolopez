import { pokeHeroData } from "@/data/portfolio";

export function PokeHeroSection() {
  return (
    <section className="border-b border-border bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
          <p className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
            {pokeHeroData.subtitle}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
            {pokeHeroData.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {pokeHeroData.description}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Participação no projeto
            </h3>
            <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2 lg:grid-cols-3">
              {pokeHeroData.contributions.map((item) => (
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
        </div>
      </div>
    </section>
  );
}

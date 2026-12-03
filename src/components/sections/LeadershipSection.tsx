import { leadershipData } from "@/data/portfolio";

export function LeadershipSection() {
  return (
    <section className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {leadershipData.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {leadershipData.description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {leadershipData.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-3.5 text-sm font-medium text-foreground"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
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

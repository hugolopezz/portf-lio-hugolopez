export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          <span className="h-px w-8 bg-gradient-to-r from-accent to-accent-2" />
          {eyebrow}
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-base text-muted">{description}</p>
      )}
    </div>
  );
}

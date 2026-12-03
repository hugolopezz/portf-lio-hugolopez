const domains: Record<string, string> = {
  ROMMANEL: "rommanel.com.br",
  Rommanel: "rommanel.com.br",
  "Samsung Argentina": "samsung.com",
  "Whirlpool Corporation": "whirlpool.com",
  Whirlpool: "whirlpool.com",
  Brastemp: "brastemp.com.br",
  Consul: "consul.com.br",
  KitchenAid: "kitchenaid.com.br",
  "Compra Certa": "compracerta.com.br",
  Econverse: "econverse.com.br",
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w[0] ?? ""))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function BrandLogo({
  name,
  size = "md",
}: {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}) {
  const domain = domains[name];
  const box =
    size === "xl"
      ? "h-20 w-20 p-3 rounded-2xl"
      : size === "lg"
      ? "h-14 w-14 p-1.5"
      : size === "sm"
        ? "h-8 w-8 p-1"
        : size === "xs"
          ? "h-5 w-5 p-0.5 rounded-md"
          : "h-11 w-11 p-1.5";

  return (
    <span
      className={`${box} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-white/10`}
    >
      {domain ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
          alt={`Logo ${name}`}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      ) : (
        <span className="text-xs font-bold text-slate-900">
          {initials(name)}
        </span>
      )}
    </span>
  );
}

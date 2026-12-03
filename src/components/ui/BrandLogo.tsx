const domains: Record<string, string> = {
  "Samsung Argentina": "samsung.com",
  "Whirlpool Corporation": "whirlpool.com",
  Whirlpool: "whirlpool.com",
  Brastemp: "brastemp.com.br",
  Consul: "consul.com.br",
  KitchenAid: "kitchenaid.com.br",
  "Compra Certa": "compracerta.com.br",
  Econverse: "econverse.com.br",
};

// Marcas cujo favicon público é de baixa resolução: monograma nítido em código
const monograms: Record<string, { text: string; className: string }> = {
  Consul: { text: "C", className: "bg-[#78b51e] text-white font-sans" },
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
  const mono = monograms[name];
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

  if (name === "Rommanel" || name === "ROMMANEL") {
    return (
      <span
        role="img"
        aria-label={`Logo ${name}`}
        className={`${box} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-white/10`}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" stroke="#2b2b2b" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M32 30 C26 16 12 8 7 13 C3 18 9 28 20 31 C10 33 7 42 12 47 C17 52 27 46 32 36" />
          <path d="M32 30 C38 16 52 8 57 13 C61 18 55 28 44 31 C54 33 57 42 52 47 C47 52 37 46 32 36" />
          <path d="M32 24 L32 46" />
          <path d="M32 24 C30 19 27 16 25 15 M32 24 C34 19 37 16 39 15" strokeWidth="1.8" />
        </svg>
      </span>
    );
  }

  if (mono) {
    const textSize =
      size === "xl" ? "text-4xl" : size === "lg" ? "text-3xl" : size === "md" ? "text-2xl" : size === "sm" ? "text-base" : "text-[10px]";
    return (
      <span
        role="img"
        aria-label={`Logo ${name}`}
        className={`${box.replace(/p-[\d.]+/g, "")} inline-flex shrink-0 items-center justify-center rounded-xl font-black shadow-sm ring-1 ring-white/10 ${textSize} ${mono.className}`}
      >
        {mono.text}
      </span>
    );
  }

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

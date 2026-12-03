"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";

function Logo() {
  return (
    <a href="#inicio" className="group flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20">
        HL
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
          {siteConfig.name}
        </span>
        <span className="hidden text-[11px] text-muted sm:block">
          Sênior · Tech Lead
        </span>
      </span>
    </a>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${scrolled ? "border-border/70 bg-background/85 shadow-lg shadow-black/30" : "border-transparent bg-background/40"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={`relative rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground ${active === item.href ? "font-semibold text-foreground" : "text-muted"}`}
            >
              {item.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent to-accent-2 transition-transform duration-300 ${active === item.href ? "scale-x-100" : "scale-x-0"}`}
                aria-hidden="true"
              />
            </a>
          ))}
          <a
            href="#contato"
            className="ml-3 rounded-lg bg-[#12b8d8] shadow-[0_0_24px_rgba(18,184,216,0.35)] transition-colors hover:bg-[#2cc9e6] px-4 py-2 text-sm font-semibold text-[#0b1626]"
          >
            Vamos conversar
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegação móvel"
          className="border-t border-border bg-surface px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-2 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contato"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-lg bg-[#12b8d8] shadow-[0_0_24px_rgba(18,184,216,0.35)] transition-colors hover:bg-[#2cc9e6] px-4 py-2.5 text-center text-sm font-semibold text-[#0b1626]"
              >
                Vamos conversar
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

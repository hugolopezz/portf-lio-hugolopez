"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-auto border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-medium text-foreground">{siteConfig.name}</p>
          <p className="text-xs text-muted">{siteConfig.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          )}
          {siteConfig.links.email && (
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="transition-colors hover:text-foreground"
            >
              E-mail
            </a>
          )}
          <span>© {currentYear} {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  );
}

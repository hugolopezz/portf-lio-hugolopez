import { ExternalLink, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactData } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contato" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {contactData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {contactData.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              Conectar no LinkedIn
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            {siteConfig.links.email && (
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Enviar e-mail
              </a>
            )}

            {siteConfig.links.github && (
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                GitHub
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

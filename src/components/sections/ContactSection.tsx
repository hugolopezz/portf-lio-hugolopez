import { ExternalLink, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactData } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contato" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-cyan-500/15 via-surface-elevated to-violet-500/15 px-6 py-10 text-center sm:px-12">
          <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl">
            {contactData.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
            {contactData.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-opacity hover:opacity-90"
            >
              Conectar no LinkedIn
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            {siteConfig.links.email && (
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-accent/60"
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
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-accent/60"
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

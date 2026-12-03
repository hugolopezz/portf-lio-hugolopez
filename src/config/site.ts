export const siteConfig = {
  name: "Hugo G. Lopez",
  role: "Desenvolvedor de Software Sênior | Tech Lead",
  description:
    "Desenvolvedor de Software Sênior e Tech Lead com experiência em arquitetura de software, desenvolvimento Full Stack, e-commerce, VTEX, GA4, DataLayer, React, Node.js e soluções digitais escaláveis.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  links: {
    linkedin: "https://www.linkedin.com/in/hugo-g-lopez/",
    // Preencher quando desejar exibir no site
    github: "",
    email: "",
  },
} as const;

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre mim", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Contato", href: "#contato" },
] as const;

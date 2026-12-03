export interface ExperienceItem {
  company: string;
  role: string;
  periodLabel: string;
  location?: string;
  url?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  company?: string;
  title: string;
  description: string;
  highlight?: boolean;
  flowSteps?: string[];
  detailsLabel?: string;
  details?: string[];
  brands?: string[];
  components?: string[];
  modules?: string[];
  technologies?: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ComplementaryTopic {
  title: string;
  items: string[];
}

export const heroData = {
  eyebrow: "DESENVOLVEDOR DE SOFTWARE SÊNIOR / TECH LEAD",
  headline:
    "Arquitetura de e-commerce em alta escala e liderança técnica Front-end.",
  description:
    "Desenvolvedor de Software Sênior e Tech Lead com experiência em VTEX IO, Checkout customizado, Design Systems, GA4/DataLayer, Node.js (BFF) e liderança de equipes Front-end em operações como Rommanel, Samsung Argentina e Whirlpool.",
  primaryCta: { label: "Conheça meus projetos", href: "#projetos" },
  secondaryCta: { label: "Entre em contato", href: "#contato" },
};

export const aboutData = {
  title: "Sobre mim",
  paragraphs: [
    "Minha trajetória no desenvolvimento de software começou no final de 2019, inicialmente trabalhando com tecnologias como React e Vue.js e participando de projetos de e-commerce utilizando VTEX.",
    "Com o passar dos anos, tive a oportunidade de atuar em empresas de grande porte e projetos de maior complexidade, incluindo experiências na Whirlpool e Samsung Argentina.",
    "Minha atuação evoluiu do desenvolvimento Full Stack para arquitetura Front-end e liderança técnica, envolvendo decisões de engenharia, organização de equipes, definição de soluções, instrumentação com GA4 e DataLayer e preparação de aplicações para picos de tráfego como a Black Friday.",
    "Tenho experiência em construir aplicações de fácil manutenção, melhorar performance, integrar sistemas, subir projetos em ambientes cloud com Docker e AWS e transformar necessidades de negócio em soluções tecnológicas.",
  ],
  timeline: [
    {
      stage: "Final de 2019",
      label: "Início com React, Vue.js e projetos de e-commerce em VTEX",
    },
    {
      stage: "Evolução Full Stack",
      label: "Desenvolvimento de APIs, BFF, integrações e produtos digitais",
    },
    {
      stage: "Arquitetura & Tech Lead",
      label: "Liderança técnica, Design Systems, Micro Front-end e alta escala",
    },
  ],
};

export const experiencesData: ExperienceItem[] = [
  {
    company: "ROMMANEL",
    role: "Desenvolvedor Full Stack Senior",
    periodLabel: "abr. de 2026 – set. de 2026 · 6 meses",
    location: "Remoto",
    responsibilities: [
      "Refatoração, migração e suporte a projetos legados em Angular, React e Vue.js, padronizando aplicações em Next.js com SSR e foco em performance",
      "Padronização da arquitetura Front-end (Design System, design tokens, componentes reutilizáveis, hooks e padrões de integração)",
      "Desenvolvimento de APIs e BFFs em Node.js centralizando regras de negócio, autenticação, cache e otimização de requisições",
      "Catálogo digital, listagem de produtos/consultoras e evolução do e-commerce em VTEX IO, além de code reviews, testes e MCPs integrados ao Figma",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "React",
      "Angular",
      "Vue.js",
      "TypeScript",
      "VTEX IO",
      "SSR",
      "REST APIs",
      "Design System",
    ],
  },
  {
    company: "Samsung Argentina",
    role: "Desenvolvedor Full Stack Senior",
    periodLabel: "nov. de 2024 – abr. de 2026 · 1 ano 6 meses",
    location: "Remoto",
    url: "https://shop.samsung.com/ar/",
    responsibilities: [
      "Definição de arquiteturas Front-end e manutenção da loja e-commerce principal",
      "Garantia de alta performance, UX, qualidade de código e code reviews rigorosos",
      "Refatoração de código legado, padronização de boas práticas, customização de checkout e automação de processos de negócio",
    ],
    technologies: [
      "Next.js",
      "React",
      "Angular",
      "VTEX IO",
      "Fast Store",
      "Node.js",
      "GraphQL",
      "TypeScript",
      "Design System",
      "AWS",
    ],
  },
  {
    company: "Whirlpool Corporation",
    role: "Desenvolvedor Full Stack Senior | Tech Lead",
    periodLabel: "mar. de 2021 – set. de 2024 · 3 anos 7 meses",
    location: "São Paulo, Brasil",
    responsibilities: [
      "Atuação Full Stack nas marcas Brastemp, Consul, KitchenAid e Compra Certa",
      "Liderança técnica do time Front-end: gestão de backlog, refinamentos, estimativas, sprints ágeis e apoio contínuo às entregas",
      "Definição de arquiteturas e desenvolvimento de sistemas de rastreamento, gamificação, extratos financeiros e carteira digital",
    ],
    technologies: [
      "React",
      "Node.js",
      "VTEX IO",
      "GraphQL",
      "Angular",
      "TypeScript",
      "Design System",
      "AWS",
    ],
  },
  {
    company: "Agência 2B Digital",
    role: "Desenvolvedor Front End",
    periodLabel: "jun. de 2020 – mar. de 2021 · 10 meses",
    location: "São Paulo, Brasil",
    responsibilities: [
      "Desenvolvimento Front-end com React e Vue.js em plataformas VTEX, Tray e Linx",
      "Criação e manutenção de projetos em VTEX CMS com Vue.js e soluções em VTEX IO com React",
    ],
    technologies: ["React", "Vue.js", "VTEX CMS", "VTEX IO", "Tray", "Linx"],
  },
  {
    company: "Econverse",
    role: "Desenvolvedor Front End",
    periodLabel: "dez. de 2019 – jun. de 2020 · 7 meses",
    location: "São Paulo e Região",
    responsibilities: [
      "Desenvolvimento Front-end de novos projetos e manutenção na plataforma de e-commerce VTEX CMS",
    ],
    technologies: ["JavaScript", "HTML5", "CSS", "VTEX CMS"],
  },
];

export const brandLinks = [
  { name: "Rommanel", url: "https://www.rommanel.com.br/" },
  { name: "Samsung Argentina", url: "https://shop.samsung.com/ar/" },
  { name: "Brastemp", url: "https://www.brastemp.com.br/" },
  { name: "Consul", url: "https://www.consul.com.br/" },
  { name: "KitchenAid", url: "https://www.kitchenaid.com.br/" },
  { name: "Compra Certa", url: "https://www.compracerta.com.br/" },
] as const;

export const projectsData: ProjectItem[] = [
  {
    id: "checkout-personalizado",
    number: "01",
    company: "Samsung Argentina",
    title: "Desenvolvimento de Checkout Personalizado",
    highlight: true,
    description:
      "Desenvolvimento de um checkout customizado para o e-commerce Samsung Argentina, contemplando todo o fluxo de compra, integrações seguras e regras de negócio específicas.",
    flowSteps: [
      "Carrinho de compras",
      "Identificação do usuário",
      "Master Data",
      "Entrega",
      "Pagamento",
    ],
    detailsLabel: "Arquitetura e soluções",
    details: [
      "APIs próprias em Node.js e camada Backend for Frontend (BFF)",
      "Integração com APIs da VTEX e regras de negócio customizadas",
      "Utilização do iframe oficial da VTEX para pagamento e integração com gateway",
      "Atenção à segurança das operações e rastreamento de eventos de funil",
    ],
    technologies: ["Node.js", "VTEX", "APIs REST", "BFF"],
  },
  {
    id: "design-system",
    number: "02",
    company: "Whirlpool",
    title: "Design System Multimarcas",
    description:
      "Criação e manutenção de biblioteca de componentes reutilizáveis para diferentes marcas e aplicações, garantindo padronização visual, consistência e maior velocidade de desenvolvimento.",
    brands: ["Brastemp", "Consul", "KitchenAid"],
    components: ["Botões", "Campos de entrada", "Cards", "Modais"],
    detailsLabel: "Objetivos",
    details: [
      "Padronização visual e consistência entre aplicações",
      "Reutilização de código e redução de retrabalho",
      "Maior velocidade de desenvolvimento entre equipes",
    ],
  },
  {
    id: "micro-frontend",
    number: "03",
    title: "Arquitetura Micro Front-end",
    description:
      "Experiência com arquitetura modular de aplicações, separando funcionalidades críticas do e-commerce em módulos independentes integrados por uma aplicação principal.",
    modules: ["Categoria", "Produto", "Checkout"],
    detailsLabel: "Características",
    details: [
      "Repositórios independentes",
      "Deploy independente",
      "Versionamento separado",
      "Aplicação principal responsável por integrar os módulos",
    ],
  },
  {
    id: "produtos-digitais",
    number: "04",
    company: "Whirlpool",
    title: "Produtos Digitais & Estabilidade em Black Friday",
    description:
      "Desenvolvimento de produtos digitais e sustentação de plataformas de e-commerce preparadas para suportar picos intensos de tráfego durante a Black Friday sem travamentos.",
    detailsLabel: "Entregas e atuação",
    details: [
      "Sistema de Tracking, Gamificação, Carteira Digital e Extratos Financeiros",
      "Redução de requisições desnecessárias, cache e lazy loading para alto tráfego",
      "Instrumentação de eventos com GA4 e DataLayer para análise de funil",
    ],
  },
];

export const leadershipData = {
  title: "Liderança técnica",
  description:
    "Atuação que vai além da implementação individual, envolvendo direcionamento técnico, decisões de arquitetura e colaboração contínua com equipes multidisciplinares.",
  items: [
    "Liderança de equipes Front-end",
    "Planejamento e organização de sprints",
    "Refinamentos técnicos e estimativas",
    "Revisões de código e garantia de qualidade",
    "Definição de arquitetura e decisões técnicas",
    "Alinhamento com produto e design",
    "Organização, padronização e evolução técnica das soluções",
  ],
};

export const skillsData: SkillCategory[] = [
  {
    category: "Front-end",
    items: ["React", "Next.js", "TypeScript", "Angular", "Vue.js"],
  },
  {
    category: "Back-end",
    items: ["Node.js", "APIs REST", "GraphQL", "BFF"],
  },
  {
    category: "E-commerce & Analytics",
    items: ["VTEX", "Checkout Customizado", "GA4", "DataLayer"],
  },
  {
    category: "Arquitetura",
    items: [
      "Micro Front-end",
      "Design Systems",
      "SSR",
      "Arquitetura de componentes",
      "Otimização de performance",
    ],
  },
  {
    category: "Cloud & Infra",
    items: ["AWS", "Docker"],
  },
  {
    category: "DevOps",
    items: [
      "Git",
      "Bitbucket Pipelines",
      "CI/CD",
      "Build automatizado",
      "Deploy automatizado",
    ],
  },
  {
    category: "Testes",
    items: ["Cypress", "Testes End-to-End", "Testes de regressão"],
  },
];

export const complementaryData: ComplementaryTopic[] = [
  {
    title: "Next.js, Performance & Black Friday",
    items: [
      "Server-Side Rendering (SSR)",
      "Componentização e Lazy Loading",
      "Estratégias de cache e otimização de imagens",
      "Redução de requisições desnecessárias sob alto tráfego",
    ],
  },
  {
    title: "GA4 & DataLayer",
    items: [
      "Estruturação de DataLayer para e-commerce",
      "Mapeamento de eventos de navegação e funil de compra",
      "Apoio a métricas de conversão e produto",
    ],
  },
  {
    title: "AWS & Docker",
    items: [
      "Build de aplicações em containers Docker",
      "Publicação e sustentação de projetos na AWS",
    ],
  },
  {
    title: "CI/CD & Cypress",
    items: [
      "Pipelines no Bitbucket para build e deploy automatizado",
      "Testes End-to-End com Cypress em fluxos de login, navegação e compra",
      "Redução de regressões em entregas contínuas",
    ],
  },
];

export const pokeHeroData = {
  title: "Poke Hero World",
  subtitle: "Projeto em destaque — Plataforma Web em Tempo Real",
  url: "https://pokehero.com.br",
  headline:
    "Jogo autônomo desenvolvido do zero com stack completa de Front-end, Back-end em Go, AWS e DevOps — operando com base de 1.000 clientes ativos diariamente.",
  description:
    "Atuação Full-Stack de ponta a ponta na arquitetura e desenvolvimento de uma aplicação web de alta concorrência, com servidor em tempo real, persistência em PostgreSQL, integração de pagamentos e painel administrativo.",
  highlights: [
    "Backend autoritativo em Go com comunicação em tempo real via WebSockets",
    "Persistência de dados em PostgreSQL (AWS RDS) e monitoramento via CloudWatch",
    "Integração de pagamentos com Stripe e PIX, autenticação JWT e painel administrativo",
    "Pipelines e automações de build em Node.js com deploy em ambiente AWS",
  ],
  stacks: [
    "TypeScript",
    "React / Next.js",
    "Go",
    "WebSockets",
    "PostgreSQL",
    "Stripe",
    "JWT",
    "AWS (RDS & CloudWatch)",
    "Node.js",
  ],
};

export const contactData = {
  title: "Vamos conversar?",
  description:
    "Está buscando um profissional para seu time ou deseja conversar sobre uma oportunidade? Entre em contato.",
};

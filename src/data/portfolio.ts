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
  eyebrow: "DESENVOLVEDOR SÊNIOR / TECH LEAD",
  headline: "E-commerce em alta escala e liderança Front-end.",
  description: "VTEX IO · Checkout · Design Systems · Node.js · GA4",
  pillars: [
    { title: "E-commerce", text: "VTEX IO, checkout, alta escala" },
    { title: "Arquitetura", text: "Design System, Micro Front-end" },
    { title: "Liderança", text: "Times Front-end, sprints, reviews" },
  ],
  primaryCta: { label: "Ver projetos", href: "#projetos" },
  secondaryCta: { label: "Contato", href: "#contato" },
};

export const aboutData = {
  title: "Sobre mim",
  summary: "Do código à liderança técnica, sempre em e-commerce.",
  steps: [
    { number: "01", title: "2019 · Início", text: "React, Vue.js e lojas VTEX" },
    { number: "02", title: "Full Stack", text: "APIs, BFF e integrações" },
    { number: "03", title: "Grandes marcas", text: "Whirlpool e Samsung" },
    { number: "04", title: "Tech Lead", text: "Arquitetura e times Front-end" },
  ],
  strengths: [
    "Performance",
    "Alta escala",
    "Docker + AWS",
    "GA4 / DataLayer",
    "Código sustentável",
    "Negócio → solução",
  ],
};

export const experiencesData: ExperienceItem[] = [
  {
    company: "ROMMANEL",
    role: "Desenvolvedor Full Stack Senior",
    periodLabel: "abr. de 2026 – set. de 2026 · 6 meses",
    location: "Remoto",
    responsibilities: [
      "Migração Angular/Vue → Next.js (SSR)",
      "Design System e design tokens",
      "APIs e BFF em Node.js",
      "Catálogo digital em VTEX IO",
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
      "Arquitetura Front-end da loja",
      "Checkout customizado",
      "Performance e code review",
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
      "Brastemp, Consul, KitchenAid",
      "Tech Lead do time Front-end",
      "Tracking, gamificação e carteira digital",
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
      "React e Vue.js na prática",
      "Lojas VTEX, Tray e Linx",
      "Entregas em time",
    ],
    technologies: ["React", "Vue.js", "VTEX CMS", "VTEX IO", "Tray", "Linx"],
  },
  {
    company: "Econverse",
    role: "Desenvolvedor Front End",
    periodLabel: "dez. de 2019 – jun. de 2020 · 7 meses",
    location: "São Paulo e Região",
    responsibilities: [
      "Início da carreira",
      "HTML, CSS, JavaScript e jQuery",
      "Lojas VTEX CMS",
      "Aprendizado com o time",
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

export const rommanelProject = {
  company: "Rommanel",
  title: "E-commerce próprio e portal das consultoras",
  description: "Loja construída do zero, integrada ao estoque físico e online dos distribuidores.",
  columns: [
    {
      title: "E-commerce do zero",
      flow: ["Produto", "Filtros", "Carrinho", "Checkout"],
      items: [
        "Página de produto e categorização",
        "Estoque por distribuidor",
        "API de estoque físico + online",
      ],
    },
    {
      title: "Portal das consultoras",
      items: [
        "Cadastro de produtos pela consultora",
        "Edição livre da própria vitrine",
        "Cada consultora com seu site",
      ],
    },
  ],
  technologies: ["Next.js", "Node.js", "VTEX IO", "BFF", "Design System"],
};

export const projectsData: ProjectItem[] = [
  {
    id: "checkout-personalizado",
    number: "01",
    company: "Samsung Argentina",
    title: "Desenvolvimento de Checkout Personalizado",
    highlight: true,
    description:
      "Checkout próprio da Samsung Argentina, do carrinho ao pagamento.",
    flowSteps: [
      "Carrinho de compras",
      "Identificação do usuário",
      "Master Data",
      "Entrega",
      "Pagamento",
    ],
    detailsLabel: "Arquitetura e soluções",
    details: [
      "APIs Node.js + BFF",
      "Integração VTEX",
      "Pagamento via iframe VTEX",
      "Eventos de funil",
    ],
    technologies: ["Node.js", "VTEX", "APIs REST", "BFF"],
  },
  {
    id: "design-system",
    number: "02",
    company: "Whirlpool",
    title: "Design System Multimarcas",
    description:
      "Biblioteca de componentes única para várias marcas.",
    brands: ["Brastemp", "Consul", "KitchenAid"],
    components: ["Botões", "Campos de entrada", "Cards", "Modais"],
    detailsLabel: "Objetivos",
    details: [
      "Padrão visual",
      "Reuso de código",
      "Entregas mais rápidas",
    ],
  },
  {
    id: "micro-frontend",
    number: "03",
    title: "Arquitetura Micro Front-end",
    description:
      "E-commerce dividido em módulos independentes.",
    modules: ["Categoria", "Produto", "Checkout"],
    detailsLabel: "Características",
    details: [
      "Repos separados",
      "Deploy independente",
      "Versionamento próprio",
    ],
  },
  {
    id: "produtos-digitais",
    number: "04",
    company: "Whirlpool",
    title: "Performance em alta escala",
    description:
      "Lojas preparadas para picos de tráfego, como a Black Friday.",
    detailsLabel: "Entregas e atuação",
    details: [
      "SSR com Next.js",
      "Cache e menos requisições (BFF)",
      "Lazy loading e imagens otimizadas",
      "Monitoramento com GA4 + DataLayer",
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
    items: ["Node.js", "Golang", "APIs REST", "GraphQL", "WebSockets", "BFF"],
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
  subtitle: "Produto autoral · do zero ao ar",
  url: "https://pokehero.com.br",
  headline:
    "Fora do e-commerce: jogo web em tempo real que idealizei, construí e opero sozinho, de ponta a ponta.",
  pillars: [
    { title: "Front-end", detail: "React · Next.js" },
    { title: "Back-end", detail: "Golang · Node.js" },
    { title: "AWS", detail: "RDS · infraestrutura" },
    { title: "DevOps", detail: "CI/CD · deploy" },
    { title: "Conversão", detail: "Funil · Stripe · PIX" },
    { title: "Desempenho", detail: "Latência · carga" },
    { title: "Tags & Métricas", detail: "Eventos · KPIs" },
    { title: "CloudWatch", detail: "Logs · alertas" },
  ],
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
    "Golang",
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
    "Vagas, projetos ou uma conversa técnica: me chame.",
};

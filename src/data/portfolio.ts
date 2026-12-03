export interface ExperienceItem {
  company: string;
  periodLabel?: string;
  evolution: string[];
  summary: string;
  responsibilities: string[];
  projects?: string[];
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
    "Construindo soluções digitais escaláveis e experiências de software de qualidade.",
  description:
    "Desenvolvedor de Software Sênior com experiência em arquitetura Front-end, desenvolvimento Full Stack, soluções de e-commerce em VTEX, GA4, DataLayer, estabilidade em Black Friday e liderança técnica em empresas como Whirlpool e Samsung Argentina.",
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
    company: "Whirlpool",
    periodLabel: "Mais de 3 anos de atuação",
    evolution: ["Desenvolvedor Full Stack", "Tech Lead Front-end"],
    summary:
      "Atuação em produtos digitais e plataformas de e-commerce de grande porte, evoluindo do desenvolvimento Full Stack para a liderança técnica da equipe Front-end.",
    responsibilities: [
      "Liderança de equipe Front-end",
      "Refinamentos técnicos, estimativas e planejamento de sprints",
      "Alinhamento com Product Owners, Product Managers e Design",
      "Revisões de código e definição de soluções arquiteturais",
      "Componentização e reutilização de componentes entre marcas",
      "Otimização de performance, organização e qualidade do código",
      "Preparação e sustentação de performance para alto volume de acessos na Black Friday",
    ],
    projects: [
      "Sistema de Tracking",
      "Gamificação",
      "Carteira Digital",
      "Extratos Financeiros",
      "Manutenção de e-commerces",
    ],
    technologies: ["React", "Node.js", "GraphQL", "VTEX", "TypeScript"],
  },
  {
    company: "Samsung Argentina",
    summary:
      "Atuação em projetos de e-commerce com foco em arquitetura Front-end, checkout personalizado, integrações com VTEX e performance.",
    evolution: ["Arquitetura Front-end & Desenvolvimento"],
    responsibilities: [
      "Desenvolvimento de checkout personalizado e regras de negócio",
      "Arquitetura Front-end e otimização de performance",
      "Refatoração de sistemas legados e definição de boas práticas",
      "Revisões de código",
      "Desenvolvimento de APIs com Node.js e Backend for Frontend (BFF)",
      "Integrações com VTEX e implementação de regras de negócio",
    ],
    technologies: ["Node.js", "VTEX", "APIs REST", "BFF", "TypeScript"],
  },
];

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
    "Plataforma web em tempo real com base de 1.000 clientes ativos diariamente: backend autoritativo em Go, comunicação via WebSockets, pagamentos integrados e deploy na AWS.",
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

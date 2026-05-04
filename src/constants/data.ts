export const PERSONAL_INFO = {
  name: "Douglas Mateus",
  title: "Desenvolvedor Front End",
  tagline: "Do requisito ao código, front-end que comunica, performa e escala.",
  location: "Remoto / Freelancer",
  bio: [
    "Desenvolvedor Frontend com mais de 7 anos de experiência na criação de aplicações web escaláveis, de alta performance e plataformas SaaS B2B/B2C. Atualmente na TOTVS, atuo fortemente no ecossistema React, Next.js e TypeScript, participando desde a concepção de novas arquiteturas até a refatoração e modernização de sistemas legados.",
    "Tenho vivência na construção de e-commerces, HUBs de integração e ferramentas internas de observabilidade, lidando com gerenciamento de estados complexos (Redux, TanStack Query) e estilização otimizada (Tailwind CSS, Styled-Components).",
    "Sou movido por solucionar problemas 'fora da caixa' e acredito que a tecnologia só atinge seu potencial máximo quando é bem comunicada. Por isso, tenho grande facilidade em traduzir requisitos complexos de negócios para o código de forma clara, garantindo que desde a equipe técnica até as áreas de negócio e usuários finais tenham a melhor experiência possível.",
  ],
  favoriteTechs: ["React", "Next.js", "TypeScript"],
  socials: {
    github: "https://github.com/followmedoug",
    linkedin: "https://www.linkedin.com/in/douglas-mateus/",
  },
  avatar: "/avatar.jpeg",
  resumeUrl: "/resume.pdf",
};

export const SKILLS = {
  frontend: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TailwindCSS", icon: "tailwindcss" },
    { name: "TanStack Query", icon: "tanstack" },
    { name: "TanStack Router", icon: "tanstack" },
    { name: "CSS", icon: "css" },
    { name: "HTML", icon: "html" },
  ],
  backend: [
    { name: "Node.js", icon: "nodejs" },
    { name: "Express", icon: "express" },
  ],
};

export const EXPERIENCE = [
  {
    company: "TOTVS",
    role: "Desenvolvedor Frontend Sênior",
    period: "Outubro de 2020 — presente",
    current: true,
    description:
      "Atuação no ecossistema React, Next.js e TypeScript, participando desde a concepção de novas arquiteturas até a refatoração e modernização de sistemas legados em plataformas SaaS B2B/B2C.",
  },
  {
    company: "CMV Solutions",
    role: "Desenvolvedor Frontend Pleno",
    period: "Abril de 2020 — Outubro de 2020",
    current: false,
    description:
      "Desenvolvimento de aplicações web escaláveis, construção de e-commerces e HUBs de integração com foco em performance e experiência do usuário.",
  },
  {
    company: "FCamara Consulting & Training",
    role: "Desenvolvedor FullStack Jr",
    period: "Março de 2018 — Abril de 2020",
    current: false,
    description:
      "Desenvolvimento fullstack de aplicações web, atuando em projetos de consultoria e treinamento com foco em React no front-end e Node.js no back-end.",
  },
];

export const PROJECTS: {
  id: number;
  name: string;
  description: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  thumbnail: string;
  featured: boolean;
}[] = [
  {
    id: 1,
    name: "Barbearia Imperial",
    description:
      "Landing page completa para barbearia com agendamento, apresentação de serviços, equipe de barbeiros, depoimentos e localização. Design elegante com paleta escura e tipografia clássica.",
    tags: ["React", "TypeScript", "TailwindCSS"],
    demoUrl: "https://barbearia-red-two.vercel.app/",
    repoUrl: "",
    thumbnail: "/assets/barbearia-imperial.png",
    featured: true,
  },
  {
    id: 2,
    name: "Escola Infantil Estrela Guia",
    description:
      "Site institucional para escola infantil com apresentação de turmas (berçário, maternal e pré-escola), atividades pedagógicas, diferenciais e formulário de matrícula.",
    tags: ["React", "TypeScript", "TailwindCSS"],
    demoUrl: "https://estrela-guia.vercel.app/",
    repoUrl: "",
    thumbnail: "/assets/estrela-guia.png",
    featured: false,
  },
];

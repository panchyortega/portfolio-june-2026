// About me page — English version. Same shape as about.js (the Spanish source).
// If you change about.js, update this file too.

export const intro = {
  name: 'Francisca Ortega',
  bio: 'UX/UI designer by training, with a degree in user experience from PUCV. I work between visual design, design systems and AI applied to user experience. I care about building products that make sense, for the people who use them and for the business that keeps them going.',
  tags: ['Product Design', 'Design Systems', 'Figma', 'Santiago, Chile', 'Spanish · English · Italian']
};

export const experience = [
  {
    id: 'racional',
    empresa: 'Racional',
    rol: 'Product Designer',
    fecha: '02/2026 — present',
    tags: ['Fintech', 'Startup', 'Mobile', 'Investing', 'Figma', 'Agile'],
    como: 'A small team where design, product and engineering share the same table. Short sprints, constant feedback and a lot of autonomy. We work hybrid, at a good pace, rely heavily on data to make decisions and iterate quickly with AI.',
    logro: 'I led the redesign of the referral program, and in the first days after launch, accounts making their first investment thanks to a referral grew 4x. I also design investment flows, deposit allocation and onboarding, and contribute to the Figma design system.',
    aprendi: {
      lead: 'That in a fintech, user trust is non-negotiable.',
      rest: 'Every design decision carries legal, emotional and business weight at the same time. I also learned that making something "simple" is the hardest part.'
    }
  },
  {
    id: 'ulern',
    empresa: 'Ulern',
    rol: 'UX/UI Designer',
    fecha: '02/2025 — 02/2026',
    tags: ['Edtech', 'Startup', 'Mobile & Web', 'AI', 'Tailwind', 'PrimeVue'],
    como: 'I was the junior designer, with support from a senior. I worked in an agile way, with direct handoff to developers and lots of coordination with technical and data profiles. There were three products in parallel, each with different user profiles.',
    logro: 'End-to-end design of two of the company’s three products, including complex data dashboards and adaptive learning flows generated with AI. Built and maintained the design system in sync with the tech stack.',
    aprendi: {
      lead: 'My first professional job taught me how to work in a team.',
      rest: 'I learned to manage my time and my projects, to work with agile methodologies, to communicate with the team and to defend my ideas. And I absorbed everything I could from the senior designer.'
    }
  },
  {
    id: 'freelance',
    empresa: 'Freelance',
    rol: 'Graphic & Web Designer',
    fecha: '2022 — 2024',
    tags: ['Web Design', 'Graphic design', 'Direct clients'],
    como: 'I started freelancing while I was studying because I wanted to face professional practice with specific clients, something the controlled environment of university didn’t give me. I worked directly with them and organized myself, alongside my studies.',
    logro: 'Designed landing pages, websites, portfolios and graphic pieces for clients across different industries. I handled the whole process, from briefing and proposal to execution and delivery.',
    aprendi: {
      lead: 'To defend my design decisions with real arguments.',
      rest: 'And to know when to give in to the client and when not to.'
    }
  },
  {
    id: 'cortexia',
    empresa: 'Analitic Cortexia',
    rol: 'UX/UI Design Intern',
    fecha: '12/2023 — 01/2024',
    tags: ['B2B SaaS', 'Web', 'Internship'],
    como: 'My first experience in a real product team. Two short but intense months working with marketing people and senior developers in a B2B setting.',
    logro: 'I proposed navigation and experience improvements for a digital web product. I made wireframes, prototypes and usability tests, took the first steps of the design system and contributed to one of the dashboards.',
    aprendi: {
      lead: 'To lose the fear of asking questions.',
      rest: 'I constantly consulted the teams to understand the product. It was also my first encounter with design systems, and I became so interested that I developed my degree project on them.'
    }
  }
];

export const education = [
  {
    titulo: 'Designer, specialization in Interaction Design',
    institucion: 'Pontificia Universidad Católica de Valparaíso',
    periodo: '2020 — 2024'
  },
  {
    titulo: 'Minor in Innovation and Entrepreneurship',
    institucion: 'Pontificia Universidad Católica de Valparaíso',
    periodo: '2021 — 2024'
  }
];

// Herramientas del día a día (sus stickers viven en aboutStickers.js)
export const tools = [
  { id: 'claude', name: 'Claude', desc: 'AI for prototyping' },
  { id: 'figma', name: 'Figma', desc: 'Interface design' },
  { id: 'useberry', name: 'Useberry', desc: 'Usability tests' },
  { id: 'mobbin', name: 'Mobbin', desc: 'UI references' },
  { id: 'github', name: 'GitHub', desc: 'Code and versions' },
  { id: 'slack', name: 'Slack', desc: 'Communication' },
  { id: 'jira', name: 'Jira', desc: 'Tasks and sprints' },
  { id: 'granola', name: 'Granola', desc: 'Meeting notes' },
  { id: 'notion', name: 'Notion', desc: 'Documentation' },
  { id: 'bigquery', name: 'BigQuery', desc: 'Product data' },
];

export const skills = [
  { group: 'UX / Product', items: ['User flows', 'Wireframing', 'Prototyping', 'Usability testing', 'Handoff'] },
  { group: 'UI / Visual', items: ['Interface design', 'Design systems', 'Tokens', 'Components'] },
  { group: 'Tools', items: ['Figma', 'Adobe CC', 'Notion', 'HTML/CSS'] },
  { group: 'Methodologies', items: ['Agile / Scrum', 'Kanban', 'Design thinking'] }
];

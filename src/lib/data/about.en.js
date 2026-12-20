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
    desc: 'I work on a multidisciplinary team with a lot of autonomy, where we use data, experimentation and AI to design and iterate quickly. I led the redesign of the referral program, quadrupling the accounts that make their first investment thanks to a referral. Today I design financial experiences and contribute to the design system.'
  },
  {
    id: 'ulern',
    empresa: 'Ulern',
    rol: 'UX/UI Designer',
    fecha: '02/2025 — 02/2026',
    tags: ['Edtech', 'Startup', 'Mobile & Web', 'AI', 'Tailwind', 'PrimeVue'],
    desc: 'I designed two educational products from start to finish, working on data dashboards and AI-personalized learning experiences. It was my first professional experience, where I learned to manage projects, work with technical teams and build a design system together.'
  },
  {
    id: 'freelance',
    empresa: 'Freelance',
    rol: 'Graphic & Web Designer',
    fecha: '2022 — 2024',
    tags: ['Web Design', 'Graphic design', 'Direct clients'],
    desc: 'While studying, I worked directly with clients from different industries, designing websites, landing pages and graphic pieces. I managed each project on my own, from defining the needs to the final delivery.'
  },
  {
    id: 'cortexia',
    empresa: 'Analitic Cortexia',
    rol: 'UX/UI Design Intern',
    fecha: '12/2023 — 01/2024',
    tags: ['B2B SaaS', 'Web', 'Internship'],
    desc: 'It was my first contact with a digital product team. I worked on navigation improvements, prototyping, usability testing and components for a B2B platform. This is where my interest in design systems began, which later became the topic of my degree project.'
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
  { group: 'Methodologies', items: ['Agile / Scrum', 'Kanban', 'Design thinking'] }
];

// Captions of the header polaroids, in the same order as PHOTO_STACK (aboutStickers.js): bottom to top
export const fotos = [
  { caption: 'Cazuela down south', alt: 'Cazuela in a clay bowl, with a Chilean tomato salad and a juice' },
  { caption: 'Me before getting altitude sickness in the Atacama Desert', alt: 'Me standing in the Atacama Desert, with hills and a salt flat behind' },
  { caption: 'Matcha maxxing', alt: 'Top view of an iced matcha and an iced coffee on the street' },
  { caption: 'The beach in Antofa', alt: 'Waves breaking on the rocks of a beach in Antofagasta' },
  { caption: 'Korean food in Viña', alt: 'Table with dumplings, ramen, quail eggs, kimchi and bubble tea' },
  { caption: 'At a wedding, 2026', alt: 'Me sitting on a garden bench at a wedding' },
  { caption: 'Coffeeee time', alt: 'Café table with red velvet cake, cheesecake, a croissant and tea' },
  { caption: 'That’s me', alt: 'Me leaning on a wall with leaf shadows' }
];

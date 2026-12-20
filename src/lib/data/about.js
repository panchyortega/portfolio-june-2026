// Datos de la página Sobre mí — fuente única.

export const intro = {
  name: 'Francisca Ortega',
  bio: 'Diseñadora UX/UI de formación, titulada en experiencia de usuario en la PUCV. Trabajo en el espacio entre visual design, sistemas de diseño e IA aplicada a experiencia de usuario. Me interesa hacer productos que tengan sentido — para quien los usa y para el negocio que los sostiene.',
  tags: ['Product Design', 'Design Systems', 'Figma', 'Santiago, Chile', 'Español · English · Italiano']
};

export const experience = [
  {
    id: 'racional',
    empresa: 'Racional',
    rol: 'Product Designer',
    fecha: '02/2026 — presente',
    tags: ['Fintech', 'Startup', 'Mobile', 'Inversiones', 'Figma', 'Agile'],
    como: 'Equipo chico donde diseño, producto y tecnología compartimos la misma mesa. Sprints cortos, feedback constante y harta autonomía. Trabajamos híbrido, a buen ritmo, nos basamos mucho en los datos para decidir e iteramos rápido con IA.',
    logro: 'Lideré el rediseño del programa de referidos, y en los primeros días desde su lanzamiento las cuentas que invierten por primera vez gracias a un referido se multiplicaron por 4. También diseño flujos de inversión, distribución de depósitos y onboarding, y contribuyo al design system de Figma.',
    aprendi: {
      lead: 'Que en una fintech la confianza del usuario es innegociable.',
      rest: 'Cada decisión de diseño pesa a la vez en lo legal, lo emocional y el negocio. También aprendí que hacer algo "simple" es lo más difícil.'
    }
  },
  {
    id: 'ulern',
    empresa: 'Ulern',
    rol: 'UX/UI Designer',
    fecha: '02/2025 — 02/2026',
    tags: ['Edtech', 'Startup', 'Mobile & Web', 'IA', 'Tailwind', 'PrimeVue'],
    como: 'Era la diseñadora junior, con apoyo de una senior. Trabajaba ágil, con handoff directo a dev y mucha coordinación con perfiles técnicos y de datos. Eran tres productos en paralelo, cada uno con perfiles de usuario distintos.',
    logro: 'Diseñé de punta a punta dos de los tres productos, incluyendo dashboards de datos complejos y flujos de aprendizaje adaptativo generados con IA. También desarrollé y mantuve el design system junto al equipo técnico.',
    aprendi: {
      lead: 'Mi primera pega profesional me enseñó a trabajar en equipo.',
      rest: 'Aprendí a gestionar mi tiempo y mis proyectos, a trabajar con metodologías ágiles, a comunicarme con el equipo y a defender mis ideas. Y absorbí todo lo que pude de la senior.'
    }
  },
  {
    id: 'freelance',
    empresa: 'Freelance',
    rol: 'Graphic & Web Designer',
    fecha: '2022 — 2024',
    tags: ['Web Design', 'Gráfica', 'Clientes directos'],
    como: 'Empecé a freelancear mientras estudiaba porque quería enfrentarme a la práctica con clientes concretos, algo que el entorno controlado de la universidad no me daba. Trabajaba directo con ellos y me organizaba sola, a la par de mis estudios.',
    logro: 'Diseñé landing pages, sitios web, portafolios y piezas gráficas para clientes de distintas industrias. Me hacía cargo de todo el proceso, desde el briefing y la propuesta hasta la ejecución y la entrega.',
    aprendi: {
      lead: 'A defender mis decisiones de diseño con argumentos reales.',
      rest: 'Y a saber cuándo ceder ante el cliente y cuándo no.'
    }
  },
  {
    id: 'cortexia',
    empresa: 'Analitic Cortexia',
    rol: 'UX/UI Design Intern',
    fecha: '12/2023 — 01/2024',
    tags: ['SaaS B2B', 'Web', 'Pasantía'],
    como: 'Fue mi primera experiencia en un equipo de producto real. Dos meses cortos pero intensos, trabajando con gente de marketing y desarrolladores senior en un entorno B2B.',
    logro: 'Propuse mejoras de navegación y experiencia en un producto digital web. Hice wireframes, prototipos y testing de usabilidad, di los primeros pasos del design system y aporté en uno de los dashboards.',
    aprendi: {
      lead: 'A perder el miedo a preguntar.',
      rest: 'Consultaba constantemente a los equipos para comprender el producto. Además fue mi primer acercamiento a los design systems, y me interesaron tanto que desarrollé mi proyecto de título sobre ellos.'
    }
  }
];

export const education = [
  {
    titulo: 'Diseñadora titulada con mención en Diseño de Interacción',
    institucion: 'Pontificia Universidad Católica de Valparaíso',
    periodo: '2020 — 2024'
  },
  {
    titulo: 'Minor en Innovación y Emprendimiento',
    institucion: 'Pontificia Universidad Católica de Valparaíso',
    periodo: '2021 — 2024'
  }
];

// Herramientas del día a día (sus stickers viven en aboutStickers.js)
export const tools = [
  { id: 'claude', name: 'Claude', desc: 'IA para prototipar' },
  { id: 'figma', name: 'Figma', desc: 'Diseño de interfaces' },
  { id: 'useberry', name: 'Useberry', desc: 'Tests de usabilidad' },
  { id: 'mobbin', name: 'Mobbin', desc: 'Referencias de UI' },
  { id: 'github', name: 'GitHub', desc: 'Código y versiones' },
  { id: 'slack', name: 'Slack', desc: 'Comunicación' },
  { id: 'jira', name: 'Jira', desc: 'Tareas y sprints' },
  { id: 'granola', name: 'Granola', desc: 'Notas de reuniones' },
  { id: 'notion', name: 'Notion', desc: 'Documentación' },
  { id: 'bigquery', name: 'BigQuery', desc: 'Datos de producto' },
];

export const skills = [
  { group: 'UX / Producto', items: ['User flows', 'Wireframing', 'Prototipado', 'Usability testing', 'Handoff'] },
  { group: 'UI / Visual', items: ['Interface design', 'Design systems', 'Tokens', 'Componentes'] },
  { group: 'Herramientas', items: ['Figma', 'Adobe CC', 'Notion', 'HTML/CSS'] },
  { group: 'Metodologías', items: ['Agile / Scrum', 'Kanban', 'Design thinking'] }
];

// ── Idiomas ── la versión en inglés vive en about.en.js
import * as en from './about.en.js';

export function aboutFor(lang = 'es') {
  return lang === 'en' ? en : { intro, experience, education, tools, skills };
}

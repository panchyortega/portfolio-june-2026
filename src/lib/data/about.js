// Datos de la página Sobre mí — fuente única.

export const intro = {
  name: 'Francisca Ortega',
  bio: 'Mi nombre es Francisca Ortega, aunque todos me dicen Panchi. Soy Product Designer con 2 años de experiencia en fintech y edtech, titulada en Diseño de Interacción (UX) en la PUCV.',
  parrafos: [
    'Mi nombre es Francisca Ortega, aunque todos me dicen Panchi. Soy Product Designer con 2 años de experiencia en fintech y edtech, titulada en Diseño de Interacción (UX) en la PUCV.',
    'Hoy diseño productos financieros en Racional con autonomía, en colaboración con Producto e Ingeniería. Soy una persona inquieta y me gusta el momento que está viviendo el diseño y cómo las nuevas tecnologías nos permiten ampliar lo que somos capaces de hacer. Por eso trabajo con un enfoque AI-first que potencia mi criterio.',
    'Fuera del trabajo me encanta viajar, descubrir cafés y restaurantes, visitar museos y pintar. Hace poco también empecé clases de HYROX para moverme un poco más.',
  ],
  tags: ['Product Design', 'Design Systems', 'Figma', 'Santiago, Chile', 'Español · English · Italiano']
};

export const experience = [
  {
    id: 'racional',
    empresa: 'Racional',
    rol: 'Product Designer',
    fecha: '02/2026 — presente',
    tags: ['Fintech', 'Startup', 'Mobile', 'Inversiones', 'Figma', 'Agile'],
    desc: 'Trabajo en un equipo multidisciplinario con bastante autonomía, donde utilizamos datos, experimentación e IA para diseñar e iterar rápidamente. Lideré el rediseño del programa de referidos, con el que los referidos que depositaron casi se triplicaron durante los primeros días del lanzamiento. Actualmente diseño experiencias financieras y contribuyo al sistema de diseño.'
  },
  {
    id: 'ulern',
    empresa: 'Ulern',
    rol: 'UX/UI Designer',
    fecha: '02/2025 — 02/2026',
    tags: ['Edtech', 'Startup', 'Mobile & Web', 'IA', 'Tailwind', 'PrimeVue'],
    desc: 'Diseñé de principio a fin dos productos educativos, trabajando en dashboards de datos y experiencias de aprendizaje personalizado con IA. Fue mi primera experiencia profesional, donde aprendí a gestionar proyectos, colaborar con equipos técnicos y construir un sistema de diseño en conjunto.'
  },
  {
    id: 'freelance',
    empresa: 'Freelance part time',
    rol: 'Graphic & Web Designer',
    fecha: '2022 — 2024',
    tags: ['Web Design', 'Gráfica', 'Clientes directos'],
    desc: 'Mientras estudiaba, trabajé directamente con clientes de distintas industrias diseñando sitios web, landing pages y piezas gráficas. Gestionaba cada proyecto de forma autónoma, desde la definición de las necesidades hasta la entrega final.'
  },
  {
    id: 'cortexia',
    empresa: 'Analitic Cortexia',
    rol: 'UX/UI Design Intern',
    fecha: '12/2023 — 01/2024',
    tags: ['SaaS B2B', 'Web', 'Pasantía'],
    desc: 'Fue mi primer acercamiento a un equipo de producto digital. Trabajé en mejoras de navegación, prototipado, pruebas de usabilidad y componentes para una plataforma B2B. Aquí nació mi interés por los sistemas de diseño, que posteriormente se convirtió en el tema de mi proyecto de título.'
  }
];

// Sitio de cada experiencia: el nombre de la empresa es un enlace con vista previa (LinkPreview), como "Racional" en el home.
// Las capturas viven en static/images/sobre-mi/previews/ (la de Racional es la del home). w y h = tamaño real de la
// imagen, para que la card tome su proporción y no la recorte. Sin href, el nombre queda como texto normal.
export const EXP_WEB = {
  racional: { href: 'https://racional.cl/', img: 'home/racional-preview.webp', w: 1508, h: 855 },
  ulern: { href: 'https://www.ulern.app/', img: 'sobre-mi/previews/ulern.webp', w: 1508, h: 786 },
  cortexia: { href: 'https://www.analitic.cl/cortexia', img: 'sobre-mi/previews/cortexia.webp', w: 1508, h: 832 }
};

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
  { group: 'Metodologías', items: ['Agile / Scrum', 'Kanban', 'Design thinking'] }
];

// Textos alternativos de las polaroids del encabezado (sin pie visible), en el mismo orden que PHOTO_STACK (aboutStickers.js): de abajo hacia arriba
export const fotos = [
  { alt: 'Olas rompiendo en las rocas de una playa de Antofagasta' },
  { alt: 'Yo de niña disfrazada de bruja para Halloween' },
  { alt: 'Mesa de café con torta red velvet, cheesecake, croissant y té' },
  { alt: 'Yo de pie en el desierto de Atacama, con cerros y un salar de fondo' },
  { alt: 'Yo en un museo, frente a una pintura enorme con marco dorado' },
  { alt: 'Mesa con gyozas, ramen, huevos de codorniz, kimchi y bubble tea' },
  { alt: 'Yo sentada en una banca de un jardín, en un matrimonio' },
  { alt: 'Vista desde arriba de un matcha helado y un café helado en la calle' },
  { alt: 'Yo apoyada en una pared con sombras de hojas' }
];

// ── Idiomas ── la versión en inglés vive en about.en.js
import * as en from './about.en.js';

export function aboutFor(lang = 'es') {
  return lang === 'en' ? en : { intro, experience, education, tools, skills, fotos };
}

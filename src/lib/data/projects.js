// Lista de proyectos — fuente única usada por la nav, la home y las
// páginas de detalle. Cuando montemos el Google Sheet, este archivo
// se generará automáticamente a partir de la planilla.
//
// Cada proyecto tiene:
//   slug, label, title, desc, imageLabel, tags  → listado y cards
//   meta    → filas del sidebar en la página de detalle
//   content → cuerpo del caso de estudio en Markdown (## genera la TOC)

import racionalResumenDeposito from './proyectos/racional-resumen-deposito.md?raw';
import racionalMovimientos from './proyectos/racional-movimientos.md?raw';
import racionalReferidos from './proyectos/racional-referidos.md?raw';
import ucapMd from './proyectos/ucap.md?raw';
import ulernMd from './proyectos/ulern.md?raw';
import auroraMd from './proyectos/aurora.md?raw';
import glukkoMd from './proyectos/glukko.md?raw';
import otrosMd from './proyectos/otros.md?raw';
import { projectsEn } from './projects.en.js';

export const projects = [
  {
    slug: 'racional-referidos',
    favorito: true, // tag "Mi favorito" sobre la portada del home (uno solo, para que destaque)
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Rediseñé el flujo completo para su versión 2.0. Antes, quien llegaba invitado a Racional recibía dinero para invertir, pero como era nuevo, no sabía en qué. Hoy el premio es una acción al azar que elimina esa decisión, y la animación que la revela hace que el primer contacto con invertir se sienta como abrir un regalo.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Etapa', value: 'Lanzado · dic 2026' }, { label: 'Referidos que depositan', value: 'casi ×3' }, { label: 'Códigos usados', value: '+70%' }]
    },
    label: 'Racional: Referidos',
    title: 'Programa de referidos de Racional',
    desc: 'Rediseñé el flujo completo para su versión 2.0. Antes, quien llegaba invitado a Racional recibía dinero para invertir, pero como era nuevo, no sabía en qué. Hoy el premio es una acción al azar que elimina esa decisión, y la animación que la revela hace que el primer contacto con invertir se sienta como abrir un regalo.',
    imageLabel: 'imagen — Racional: programa de referidos',
    image: '/videos/proyectos/racional-referidos/portada.mp4',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Empresa', value: 'Racional' },
      { label: 'Año', value: '2026' },
      { label: 'Mi rol', value: 'Product Designer encargada del rediseño completo del flujo de referidos, su validación y documentación.' },
      { label: 'Equipo', value: 'Growth y Desarrollo, con revisiones y feedback del equipo de Diseño.' }
    ],
    content: racionalReferidos
  },
  {
    slug: 'racional-movimientos',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Mejora de los filtros existentes e incorporación de un feature para exportar transacciones. Estas mejoras permiten encontrar movimientos específicos y facilitan la gestión de las inversiones.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Equipo', value: 'Diseño y Desarrollo' }, { label: 'Plataforma', value: 'Mobile' }, { label: 'Etapa', value: 'En implementación' }]
    },
    label: 'Racional: Movimientos',
    title: 'Historial de movimientos de Racional',
    desc: 'Mejora de los filtros existentes e incorporación de un feature para exportar transacciones. Estas mejoras permiten encontrar movimientos específicos y facilitan la gestión de las inversiones.',
    imageLabel: 'imagen — Racional: filtros y exportación de movimientos',
    image: '/videos/proyectos/racional-movimientos/portada-morph.mp4',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Empresa', value: 'Racional' },
      { label: 'Año', value: '2026' },
      { label: 'Mi rol', value: 'Product Designer encargada de identificar la oportunidad, explorar alternativas y diseñar las nuevas funcionalidades.' },
      { label: 'Equipo', value: 'Soporte para validar la necesidad, Diseño para revisiones y feedback, y Desarrollo para la implementación.' }
    ],
    content: racionalMovimientos
  },
  {
    slug: 'racional-resumen-deposito',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Diseño de una nueva pantalla de resumen previo a la confirmación de un depósito en Portafolios de Racional, donde la persona puede ver cómo se repartirá su plata y por qué una parte podría quedar sin invertir.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Producto', value: 'Portafolios' }, { label: 'Pruebas', value: '111 usuarios' }, { label: 'Etapa', value: 'Experimento en curso' }]
    },
    label: 'Racional: Resumen pre-inversión',
    title: 'Flujo de depósito en Racional',
    desc: 'Diseño de una nueva pantalla de resumen previo a la confirmación de un depósito en Portafolios de Racional, donde la persona puede ver cómo se repartirá su plata y por qué una parte podría quedar sin invertir.',
    image: '/videos/proyectos/racional-resumen-deposito/portada-v9.mp4',
    imageLabel: 'imagen — Racional: resumen pre-confirmación',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Empresa', value: 'Racional' },
      { label: 'Año', value: '2026' },
      { label: 'Mi rol', value: 'Product Designer encargada del diseño, las pruebas de usabilidad y la iteración de las propuestas.' },
      { label: 'Equipo', value: 'Producto y Diseño para revisiones, feedback y definición de requerimientos.' }
    ],
    // El contenido vive en un .md aparte para editarlo cómodo (ver AGENTS.md)
    content: racionalResumenDeposito
  },
  {
    slug: 'ulern',
    image: '/images/proyectos/ulern/portada.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Diseño de la pantalla de cierre de una sesión de estudio en Ulern, incorporando feedback sobre el aprendizaje y animaciones basadas en datos, con un enfoque de UX sustentado en fundamentos pedagógicos.',
      chips: ['Mobile', 'Edtech'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Empresa', value: 'Ulern' }, { label: 'Industria', value: 'Edtech' }, { label: 'Año', value: '2025' }]
    },
    label: 'Ulern: Cierre de sesión',
    title: 'Cierre de sesión de estudio en Ulern',
    desc: 'Diseño de la pantalla de cierre de una sesión de estudio en Ulern, incorporando feedback sobre el aprendizaje y animaciones basadas en datos, con un enfoque de UX sustentado en fundamentos pedagógicos.',
    imageLabel: 'imagen — Ulern',
    tags: [{ label: 'Ulern', variant: 'primary' }, { label: '2025', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Empresa', value: 'Ulern' },
      { label: 'Año', value: '2025' },
      { label: 'Mi rol', value: 'Product Designer encargada de la definición funcional, los flujos, el diseño visual y la documentación del feature.' },
      { label: 'Equipo', value: 'Producto y especialista en educación, con revisiones y feedback de la diseñadora senior.' }
    ],
    content: ulernMd
  },
  {
    slug: 'ucap',
    image: '/images/proyectos/ucap/portada.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Diseño end-to-end de una plataforma B2B de aprendizaje corporativo con IA. Dashboards complejos, visualización de datos y colaboración interdisciplinaria.',
      chips: ['Web', 'Edtech'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Empresa', value: 'Ulern' }, { label: 'Industria', value: 'Edtech' }, { label: 'Año', value: '2025' }]
    },
    label: 'Ucap: Dashboard',
    title: 'Dashboard de Ucap',
    desc: 'Diseño end-to-end de una plataforma B2B de aprendizaje corporativo con IA. Dashboards complejos, visualización de datos y colaboración interdisciplinaria.',
    imageLabel: 'imagen — Ucap Dashboard',
    tags: [{ label: 'Ulern', variant: 'primary' }, { label: '2025', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Empresa', value: 'Ulern' },
      { label: 'Año', value: '2025' },
      { label: 'Mi rol', value: 'Product Designer encargada del diseño end-to-end del MVP, desde la definición del producto hasta el handoff.' },
      { label: 'Equipo', value: 'Producto, Desarrollo y Data Science, con revisiones y feedback de la diseñadora senior.' }
    ],
    content: ucapMd
  },
  {
    slug: 'aurora',
    image: '/images/proyectos/aurora/portada.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Creación de un sistema de diseño completo para una plataforma académica, desde la investigación y el diseño en Figma hasta su implementación en código.',
      chips: ['Web', 'Sistema de diseño'],
      datos: [{ label: 'Mi rol', value: 'Lead Designer' }, { label: 'Contexto', value: 'Tesis PUCV' }, { label: 'Research', value: '60 encuestas · 12 entrevistas' }, { label: 'Estado', value: 'Entregado' }]
    },
    label: 'Aurora Design System',
    title: 'Aurora Design System',
    desc: 'Creación de un sistema de diseño completo para una plataforma académica, desde la investigación y el diseño en Figma hasta su implementación en código.',
    imageLabel: 'imagen — Aurora DS',
    tags: [{ label: 'Proyecto de título', variant: 'primary' }, { label: '2024', variant: 'primary' }],
    meta: [
      { label: 'Tipo de proyecto', tags: [{ label: 'Proyecto de título', variant: 'primary' }] },
      { label: 'Año', value: '2024' },
      { label: 'Mi rol', value: 'Diseñadora encargada de crear el sistema de diseño, su documentación y su implementación en código.' },
      { label: 'Equipo', value: 'Dos compañeras de carrera encargadas de otras áreas de la plataforma y dos profesores guía. El desarrollo del sistema de diseño estuvo a mi cargo.' }
    ],
    content: auroraMd
  },
  {
    slug: 'glukko',
    // Oculto: se conserva el caso completo (la URL sigue existiendo), pero no sale en la home ni en la navegación.
    // Una versión resumida vive dentro de 'otros' (sección 05).
    oculto: true,
    image: '/images/proyectos/glukko/portada.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Aplicación de soporte para personas con diabetes. Research, prototipado y testing de usabilidad.',
      chips: ['Mobile', 'Salud'],
      datos: [{ label: 'Mi rol', value: 'UX Designer' }, { label: 'Contexto', value: 'Académico' }, { label: 'Año', value: '2024' }]
    },
    label: 'Glukko App',
    title: 'Glukko App',
    desc: 'Aplicación de soporte para personas con diabetes. Research, prototipado y testing de usabilidad.',
    imageLabel: 'imagen — Glukko',
    tags: [{ label: 'Académico', variant: 'primary' }, { label: '2024', variant: 'primary' }],
    meta: [
      { label: 'Tipo', tags: [{ label: 'Académico' }] },
      { label: 'Año', value: '2024' },
      { label: 'Mi rol', value: 'UX Designer' },
      { label: 'Herramientas', value: 'Figma · Maze' }
    ],
    content: glukkoMd
  },
  {
    slug: 'otros',
    image: '/images/proyectos/otros/portada.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Piezas gráficas, email marketing, presentaciones, diseño editorial y más.',
      chips: [],
      datos: [{ label: 'Mi rol', value: 'Diseñadora' }, { label: 'Contexto', value: 'Freelance' }, { label: 'Período', value: '2023–2025' }]
    },
    label: 'Otros proyectos',
    title: 'Otros proyectos',
    desc: 'Piezas gráficas, email marketing, presentaciones, diseño editorial y más.',
    imageLabel: 'imagen — Otros proyectos',
    tags: [{ label: 'Freelance', variant: 'primary' }, { label: '2023–2025', variant: 'primary' }],
    meta: [
      { label: 'Tipo', tags: [{ label: 'Varios' }] },
      { label: 'Período', value: '2023–2025' }
    ],
    content: otrosMd
  }
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

// ── Idiomas ──
// La versión en inglés de cada proyecto vive en projects.en.js (por slug) y
// pisa solo los campos que define; lo que falte se ve en español.
export function localizeProject(p, lang = 'es') {
  const en = lang === 'en' ? projectsEn[p.slug] : null;
  if (!en) return p;
  return { ...p, ...en, ficha: p.ficha ? { ...p.ficha, ...(en.ficha || {}) } : en.ficha };
}

const projectsEnList = projects.map((p) => localizeProject(p, 'en'));

// Proyectos visibles (home y navegación): sin los marcados `oculto`.
export const visibleProjects = projects.filter((p) => !p.oculto);
const visibleEnList = projectsEnList.filter((p) => !p.oculto);

export function localizedProjects(lang = 'es') {
  return lang === 'en' ? visibleEnList : visibleProjects;
}

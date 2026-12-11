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

export const projects = [
  {
    slug: 'racional-referidos',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Quien llegaba invitado a Racional recibía plata para invertir, pero no sabía en qué. Lideré el rediseño para que el premio fuera una acción al azar que se revela con una animación, y las cuentas que hacen su primera inversión gracias a un referido se multiplicaron por 4.',
      subtitle: 'App mobile',
      chips: ['Fintech', 'Growth', 'Mobile', 'Motion'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Etapa', value: 'Lanzado · dic 2026' }, { label: 'Primeras inversiones', value: '×4' }, { label: 'Registros con código', value: '×2,4' }]
    },
    label: 'Racional: Referidos',
    title: 'Programa de referidos',
    desc: 'Antes, quien llegaba invitado a Racional recibía dinero para invertir, pero como era nuevo, no sabía en qué. Hoy el premio es una acción al azar que elimina esa decisión, y la animación que la revela hace que el primer contacto con invertir se sienta como abrir un regalo y no como un trámite.',
    imageLabel: 'imagen — Racional: programa de referidos',
    image: '/images/proyectos/racional-referidos/portada.png',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026' }],
    meta: [
      { label: 'Empresa', value: 'Racional / Fintech' },
      { label: 'Año', value: '2026' },
      { label: 'Tipo', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Mi rol', value: 'Product Designer' },
      { label: 'Equipo', value: 'Growth, Diseño y Desarrollo' },
      { label: 'Tiempo de diseño', value: '6 semanas, en distintos hitos' },
      { label: 'Estado', tags: [{ label: 'Lanzado · Dic 2026' }] },
      { label: 'Herramientas', value: 'Figma · Figma Make' }
    ],
    content: racionalReferidos
  },
  {
    slug: 'racional-movimientos',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Los usuarios más activos copiaban sus movimientos a mano y recorrían todo el historial para encontrar una operación. Detecté la necesidad en una entrevista, prototipé con IA y diseñé filtros por fecha y producto con exportación a CSV, sin tocar los flujos existentes.',
      subtitle: 'App mobile',
      chips: ['Fintech', 'Mobile', 'Funcionalidad'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Equipo', value: 'Diseño y Desarrollo' }, { label: 'Plataforma', value: 'Mobile' }, { label: 'Etapa', value: 'En implementación' }]
    },
    label: 'Racional: Movimientos',
    title: 'Filtros y exportación de movimientos',
    desc: 'Una mejora al historial de movimientos de Racional que permite encontrar transacciones específicas y exportarlas para facilitar la gestión de las inversiones.',
    imageLabel: 'imagen — Racional: filtros y exportación de movimientos',
    image: '/images/proyectos/racional-movimientos/portada-v2.png',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026' }],
    meta: [
      { label: 'Empresa', value: 'Racional / Fintech' },
      { label: 'Año', value: '2026' },
      { label: 'Tipo', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Mi rol', value: 'Product Designer' },
      { label: 'Plataforma', value: 'Mobile' },
      { label: 'Equipo', value: 'Diseño y Desarrollo' },
      { label: 'Estado', tags: [{ label: 'En implementación' }] },
      { label: 'Herramientas', value: 'Figma · Mobbin · Claude' }
    ],
    content: racionalMovimientos
  },
  {
    slug: 'racional-resumen-deposito',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Al depositar en un portafolio, parte de la plata quedaba sin invertir y la gente se enteraba después. Diseñé un resumen previo a confirmar, validado con 111 usuarios, que hoy se mide en un experimento con tres variantes.',
      subtitle: 'Flujo de depósito',
      chips: ['Fintech', 'Inversión', 'UX writing'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Producto', value: 'Portafolios' }, { label: 'Pruebas', value: '111 usuarios' }, { label: 'Etapa', value: 'Experimento en curso' }]
    },
    label: 'Racional: Resumen pre-inversión',
    title: 'Resumen pre-confirmación de depósito',
    desc: 'Pantalla que se muestra antes de confirmar un depósito en Portafolios de Racional: la persona ve cómo se repartirá su plata y por qué una parte podría quedar sin invertir.',
    imageLabel: 'imagen — Racional: resumen pre-confirmación',
    tags: [{ label: 'Racional', variant: 'primary' }, { label: '2026' }],
    meta: [
      { label: 'Empresa', value: 'Racional / Fintech' },
      { label: 'Año', value: '2026' },
      { label: 'Tipo', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Mi rol', value: 'Product Designer' },
      { label: 'Estado', tags: [{ label: 'Experimento en curso' }] },
      { label: 'Herramientas', value: 'Figma' }
    ],
    // El contenido vive en un .md aparte para editarlo cómodo (ver AGENTS.md)
    content: racionalResumenDeposito
  },
  {
    slug: 'ucap',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      subtitle: 'Plataforma web B2B',
      chips: ['Edtech', 'B2B', 'IA', 'Dashboards'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Empresa', value: 'Ulern' }, { label: 'Industria', value: 'Edtech' }, { label: 'Año', value: '2025' }]
    },
    label: 'Ucap: Dashboard',
    title: 'Ucap: Dashboard',
    desc: 'Diseño end-to-end de una plataforma B2B de aprendizaje corporativo con IA. Dashboards complejos, visualización de datos y colaboración interdisciplinar.',
    imageLabel: 'imagen — Ucap Dashboard',
    tags: [{ label: 'Ulern', variant: 'primary' }, { label: '2025' }],
    meta: [
      { label: 'Empresa', value: 'Ulern / Edtech' },
      { label: 'Año', value: '2025' },
      { label: 'Tipo', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Mi rol', value: 'Product Designer' },
      { label: 'Herramientas', value: 'Figma · Notion' }
    ],
    content: `## Contexto\n\nContenido en preparación. Este caso de estudio se completará pronto.\n\n## El problema\n\nPróximamente.`
  },
  {
    slug: 'ulern',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      subtitle: 'Pantalla de cierre',
      chips: ['Edtech', 'Animación', 'Datos'],
      datos: [{ label: 'Mi rol', value: 'Product Designer' }, { label: 'Empresa', value: 'Ulern' }, { label: 'Industria', value: 'Edtech' }, { label: 'Año', value: '2025' }]
    },
    label: 'Ulern: Study Session',
    title: 'Ulern: Study Session End Screen',
    desc: 'Diseño de la pantalla de cierre de sesión de estudio para Ulern. UX, animaciones con datos y fundamentos pedagógicos.',
    imageLabel: 'imagen — Ulern',
    tags: [{ label: 'Ulern', variant: 'primary' }, { label: '2025' }],
    meta: [
      { label: 'Empresa', value: 'Ulern / Edtech' },
      { label: 'Año', value: '2025' },
      { label: 'Tipo', tags: [{ label: 'Profesional', variant: 'primary' }] },
      { label: 'Mi rol', value: 'Product Designer' },
      { label: 'Herramientas', value: 'Figma' }
    ],
    content: `## Contexto\n\nContenido en preparación. Este caso de estudio se completará pronto.\n\n## El problema\n\nPróximamente.`
  },
  {
    slug: 'aurora',
    image: '/images/proyectos/aurora/dashboard.png',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      resumen: 'Wiki Casiopea, la wiki académica más grande de Chile, exigía conocimiento técnico para editarla. Lideré el diseño de una interfaz más simple y su sistema de diseño, desde la investigación hasta la implementación en código.',
      subtitle: 'Sistema de diseño',
      chips: ['Design System', 'Front-end', 'Research'],
      datos: [{ label: 'Mi rol', value: 'Lead Designer' }, { label: 'Contexto', value: 'Tesis PUCV' }, { label: 'Research', value: '60 encuestas · 12 entrevistas' }, { label: 'Estado', value: 'Entregado' }]
    },
    label: 'Aurora Design System',
    title: 'Aurora Design System',
    desc: 'Sistema de diseño completo para una plataforma académica: investigación, diseño en Figma e implementación en código.',
    imageLabel: 'imagen — Aurora DS',
    tags: [{ label: 'PUCV' }, { label: '2024' }],
    meta: [
      { label: 'Empresa', value: 'PUCV — Wiki Casiopea' },
      { label: 'Año', value: '2024' },
      { label: 'Tipo', tags: [{ label: 'Capstone' }, { label: 'UI & Front-End' }] },
      { label: 'Mi rol', value: 'Lead Designer' },
      { label: 'Estado', tags: [{ label: 'Entregado', variant: 'primary' }] },
      { label: 'Herramientas', value: 'Figma · GitHub · VS Code' }
    ],
    content: `## Contexto

Este proyecto corresponde a mi tesis de pregrado, desarrollada entre marzo y diciembre de 2024. Junto a dos compañeros y con la guía de nuestra profesora, trabajamos en el rediseño de la plataforma Wiki Casiopea.

Mi foco personal fue crear una nueva skin visual que modernizara la apariencia de la plataforma y mejorara significativamente la experiencia de usuario. Durante el primer semestre realizamos investigación con usuarios y propusimos una dirección de diseño inicial. Desde ahí, tomé la responsabilidad de diseñar un sistema de diseño completo en Figma, para luego implementarlo en código.

## El problema

Wiki Casiopea es la wiki académica más grande de Chile. Estudiantes y profesores de la Escuela de Arquitectura y Diseño de la PUCV la usan para documentar cursos, proyectos y eventos. Sin embargo, la investigación reveló que la interfaz compleja y poco intuitiva era la principal barrera para su uso efectivo.

### Hallazgos de investigación

Realizamos encuestas con 60 participantes y entrevistas con 12 usuarios — profesores y estudiantes de Diseño y Arquitectura. Los hallazgos fueron consistentes: la plataforma requería conocimiento técnico para editar contenido, la curva de aprendizaje era demasiado empinada, y los estudiantes de Arquitectura la percibían como inaccesible y desorganizada.

> La complejidad de la interfaz y la falta de intuitividad son las principales barreras para la adopción efectiva de Wiki Casiopea.

## Propuesta

El proyecto apuntaba a mejorar la usabilidad y accesibilidad de Wiki Casiopea rediseñando su interfaz para hacerla más moderna, intuitiva y amigable, mientras se reforzaba su filosofía abierta y colaborativa.

La propuesta incluía: una sidebar fija para navegación interna en una misma página, modificaciones al menú para encontrar información más fácilmente, un diseño limpio y accesible compatible con dispositivos móviles, y un sistema de diseño modular con documentación clara.

## Sistema de diseño en Figma

Creé un sistema de diseño que contiene todos los componentes base y estilos, lo que permitirá el desarrollo posterior de templates en Mustache y LESS para la nueva skin. La documentación clara fue clave: necesitaba ser comprensible tanto para desarrolladores avanzados como para estudiantes de diseño desde tercer año en adelante. Cada componente fue documentado con convenciones de nombres claras, variantes y estados.

![Dashboard del sistema Aurora con componentes y visualización de datos](/images/proyectos/aurora/dashboard.png "Vista general del sistema Aurora aplicado a un dashboard")

## Implementación en código

Una vez estructurado el sistema de diseño y definido el diseño visual, se crearon templates usando Mustache, que luego se renderizaron como páginas HTML. Para el manejo de estilos se usó LESS, un preprocesador CSS que permite mejor organización de variables y estilos, de manera similar a cómo se gestionan en Figma. Todo el proceso se llevó a cabo usando Visual Studio Code y GitHub.

\`\`\`mermaid
flowchart TD
    A((Inicio)) --> B[Definir componente en Figma]
    B --> C{¿Cumple con los tokens?}
    C -- No --> D[Ajustar variables y estilos]
    D --> C
    C -- Sí --> E[Crear template en Mustache]
    E --> F[Aplicar estilos en LESS]
    F --> G{¿Pasa revisión visual?}
    G -- No --> D
    G -- Sí --> H[Renderizar a HTML]
    H --> I((Fin))
\`\`\`

## Entregable final

Se creó una página de documentación de componentes usando el mismo sistema de diseño desarrollado para el proyecto. Esta documentación está disponible públicamente y el repositorio del proyecto se puede encontrar en GitHub.

## Aprendizajes

Este proyecto me permitió entender en profundidad el puente entre diseño y desarrollo — crear documentación que funciona tanto para diseñadores como para desarrolladores, llevar un sistema de diseño desde Figma hasta producción, y trabajar con las restricciones reales de un stack tecnológico preexistente.`
  },
  {
    slug: 'glukko',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      subtitle: 'App mobile',
      chips: ['Salud', 'Research', 'Usabilidad'],
      datos: [{ label: 'Mi rol', value: 'UX Designer' }, { label: 'Contexto', value: 'Académico' }, { label: 'Año', value: '2024' }]
    },
    label: 'Glukko App',
    title: 'Glukko App',
    desc: 'Aplicación de soporte para personas con diabetes. Research, prototipado y testing de usabilidad.',
    imageLabel: 'imagen — Glukko',
    tags: [{ label: 'Académico' }, { label: '2024' }],
    meta: [
      { label: 'Tipo', tags: [{ label: 'Académico' }] },
      { label: 'Año', value: '2024' },
      { label: 'Mi rol', value: 'UX Designer' },
      { label: 'Herramientas', value: 'Figma' }
    ],
    content: `## Contexto\n\nContenido en preparación. Este caso de estudio se completará pronto.\n\n## El problema\n\nPróximamente.`
  },
  {
    slug: 'otros',
    // Ficha para la home en columna (propuesta 'columna'): resumen antes → después → mi parte (+ métrica si hay),
    // subtítulo, chips y datos clave. Sin resumen, la fila usa desc.
    ficha: {
      subtitle: 'Trabajos varios',
      chips: ['Gráfico', 'Editorial', 'Email'],
      datos: [{ label: 'Mi rol', value: 'Diseñadora' }, { label: 'Contexto', value: 'Freelance' }, { label: 'Período', value: '2023–2025' }]
    },
    label: 'Otros proyectos',
    title: 'Otros proyectos',
    desc: 'Piezas gráficas, email marketing, presentaciones, diseño editorial y más.',
    imageLabel: 'imagen — Otros proyectos',
    tags: [{ label: 'Freelance' }, { label: '2023–2025' }],
    meta: [
      { label: 'Tipo', tags: [{ label: 'Varios' }] },
      { label: 'Período', value: '2023–2025' }
    ],
    content: `## Trabajos varios\n\nContenido en preparación. Esta sección reunirá piezas gráficas, email marketing, presentaciones y diseño editorial.`
  }
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

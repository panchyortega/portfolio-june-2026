// Proyectos en inglés — se superponen a projects.js por slug (localizeProject).
// Solo van los campos con texto; imagen, orden y slug salen de projects.js.
// Si cambias un proyecto en projects.js, actualiza aquí su versión en inglés.

import racionalResumenDeposito from './proyectos/en/racional-resumen-deposito.md?raw';
import racionalMovimientos from './proyectos/en/racional-movimientos.md?raw';
import racionalReferidos from './proyectos/en/racional-referidos.md?raw';
import ucapMd from './proyectos/en/ucap.md?raw';
import ulernMd from './proyectos/en/ulern.md?raw';
import auroraMd from './proyectos/en/aurora.md?raw';
import glukkoMd from './proyectos/en/glukko.md?raw';
import otrosMd from './proyectos/en/otros.md?raw';

const professional = { label: 'Professional', variant: 'primary' };

export const projectsEn = {
  'racional-referidos': {
    ficha: {
      resumen: 'I redesigned the complete flow for its 2.0 release. Previously, referred users received money to invest but, as newcomers, often didn’t know what to invest in. The new reward is a randomly selected stock that removes that decision, while its reveal animation makes the first investing experience feel like opening a gift.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Stage', value: 'Launched · Dec 2026' }, { label: 'Referrals who deposit', value: 'almost ×3' }, { label: 'Codes used', value: '+70%' }]
    },
    label: 'Racional: Referrals',
    title: 'Racional’s Referral Program',
    desc: 'I redesigned the complete flow for its 2.0 release. Previously, referred users received money to invest but, as newcomers, often didn’t know what to invest in. The new reward is a randomly selected stock that removes that decision, while its reveal animation makes the first investing experience feel like opening a gift.',
    imageLabel: 'image — Racional: referral program',
    meta: [
      { label: 'Project type', tags: [professional] },
      { label: 'Company', value: 'Racional' },
      { label: 'Year', value: '2026' },
      { label: 'My role', value: 'Product Designer in charge of the complete redesign of the referral flow, its validation and documentation.' },
      { label: 'Team', value: 'Growth and Engineering, with reviews and feedback from the Design team.' }
    ],
    content: racionalReferidos
  },
  'racional-movimientos': {
    ficha: {
      resumen: 'Improvement of existing filters and introduction of a transaction export feature. These enhancements make it easier to find specific transactions and manage investments.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Team', value: 'Design and Engineering' }, { label: 'Platform', value: 'Mobile' }, { label: 'Stage', value: 'In development' }]
    },
    label: 'Racional: Transactions',
    title: 'Racional’s Transaction History',
    desc: 'Improvement of existing filters and introduction of a transaction export feature. These enhancements make it easier to find specific transactions and manage investments.',
    imageLabel: 'image — Racional: transaction filters and export',
    meta: [
      { label: 'Project type', tags: [professional] },
      { label: 'Company', value: 'Racional' },
      { label: 'Year', value: '2026' },
      { label: 'My role', value: 'Product Designer in charge of identifying the opportunity, exploring alternatives and designing the new features.' },
      { label: 'Team', value: 'Support to validate the need, Design for reviews and feedback, and Engineering for implementation.' }
    ],
    content: racionalMovimientos
  },
  'racional-resumen-deposito': {
    ficha: {
      resumen: 'Design of a new summary screen before confirming a deposit into Racional Portfolios, allowing users to understand how their money will be allocated and why some of it might remain uninvested.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Product', value: 'Portfolios' }, { label: 'Tests', value: '111 users' }, { label: 'Stage', value: 'Experiment running' }]
    },
    label: 'Racional: Pre-investment summary',
    title: 'Racional’s Deposit Flow',
    desc: 'Design of a new summary screen before confirming a deposit into Racional Portfolios, allowing users to understand how their money will be allocated and why some of it might remain uninvested.',
    imageLabel: 'image — Racional: summary before confirming',
    meta: [
      { label: 'Project type', tags: [professional] },
      { label: 'Company', value: 'Racional' },
      { label: 'Year', value: '2026' },
      { label: 'My role', value: 'Product Designer in charge of the design, usability testing and iteration of the proposals.' },
      { label: 'Team', value: 'Product and Design for reviews, feedback and requirements definition.' }
    ],
    content: racionalResumenDeposito
  },
  ulern: {
    ficha: {
      resumen: 'Design of an end-of-session screen for Ulern, incorporating learning feedback and data-driven animations, with a UX approach grounded in educational principles.',
      chips: ['Mobile', 'Edtech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ulern: Session ending',
    title: 'Ulern’s End-of-Study Session',
    desc: 'Design of an end-of-session screen for Ulern, incorporating learning feedback and data-driven animations, with a UX approach grounded in educational principles.',
    imageLabel: 'image — Ulern',
    meta: [
      { label: 'Project type', tags: [professional] },
      { label: 'Company', value: 'Ulern' },
      { label: 'Year', value: '2025' },
      { label: 'My role', value: 'Product Designer in charge of the functional definition, flows, visual design and documentation of the feature.' },
      { label: 'Team', value: 'Product and an education specialist, with reviews and feedback from the senior designer.' }
    ],
    content: ulernMd
  },
  ucap: {
    ficha: {
      resumen: 'End-to-end design of an AI-powered B2B corporate learning platform. Complex dashboards, data visualization, and cross-functional collaboration.',
      chips: ['Web', 'Edtech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ucap: Dashboard',
    title: 'Ucap Dashboard',
    desc: 'End-to-end design of an AI-powered B2B corporate learning platform. Complex dashboards, data visualization, and cross-functional collaboration.',
    imageLabel: 'image — Ucap Dashboard',
    meta: [
      { label: 'Project type', tags: [professional] },
      { label: 'Company', value: 'Ulern' },
      { label: 'Year', value: '2025' },
      { label: 'My role', value: 'Product Designer in charge of the end-to-end design of the MVP, from product definition to handoff.' },
      { label: 'Team', value: 'Product, Engineering and Data Science, with reviews and feedback from the senior designer.' }
    ],
    content: ucapMd
  },
  aurora: {
    ficha: {
      resumen: 'Creation of a complete design system for an academic platform, from research and design in Figma to implementation in code.',
      chips: ['Web', 'Design system'],
      datos: [{ label: 'My role', value: 'Lead Designer' }, { label: 'Context', value: 'PUCV thesis' }, { label: 'Research', value: '60 surveys · 12 interviews' }, { label: 'Status', value: 'Delivered' }]
    },
    label: 'Aurora Design System',
    title: 'Aurora Design System',
    desc: 'Creation of a complete design system for an academic platform, from research and design in Figma to implementation in code.',
    imageLabel: 'image — Aurora DS',
    tags: [{ label: 'Thesis project', variant: 'primary' }, { label: '2024', variant: 'primary' }],
    meta: [
      { label: 'Project type', tags: [{ label: 'Thesis project', variant: 'primary' }] },
      { label: 'Year', value: '2024' },
      { label: 'My role', value: 'Designer in charge of creating the design system, its documentation and its implementation in code.' },
      { label: 'Team', value: 'Two classmates in charge of other areas of the platform and two faculty advisors. I was responsible for developing the design system.' }
    ],
    content: auroraMd
  },
  glukko: {
    ficha: {
      resumen: 'A support app for people with diabetes. Research, prototyping and usability testing.',
      chips: ['Mobile', 'Health'],
      datos: [{ label: 'My role', value: 'UX Designer' }, { label: 'Context', value: 'Academic' }, { label: 'Year', value: '2024' }]
    },
    label: 'Glukko App',
    title: 'Glukko App',
    desc: 'A support app for people with diabetes. Research, prototyping and usability testing.',
    imageLabel: 'image — Glukko',
    tags: [{ label: 'Academic', variant: 'primary' }, { label: '2024', variant: 'primary' }],
    meta: [
      { label: 'Type', tags: [{ label: 'Academic' }] },
      { label: 'Year', value: '2024' },
      { label: 'My role', value: 'UX Designer' },
      { label: 'Tools', value: 'Figma · Maze' }
    ],
    content: glukkoMd
  },
  otros: {
    ficha: {
      resumen: 'Graphic design, email marketing, presentations, editorial design, and more.',
      chips: [],
      datos: [{ label: 'My role', value: 'Designer' }, { label: 'Context', value: 'Freelance' }, { label: 'Period', value: '2023–2025' }]
    },
    label: 'Other projects',
    title: 'Other Projects',
    desc: 'Graphic design, email marketing, presentations, editorial design, and more.',
    imageLabel: 'image — Other projects',
    meta: [
      { label: 'Type', tags: [{ label: 'Various' }] },
      { label: 'Period', value: '2023–2025' }
    ],
    content: otrosMd
  }
};

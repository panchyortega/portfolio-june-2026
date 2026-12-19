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
      resumen: 'Before, people invited to Racional got money to invest, but since they were new, they didn’t know what to invest in. Now the reward is a random stock that removes that decision, and the animation that reveals it makes the first contact with investing feel like opening a gift instead of filling out paperwork.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Stage', value: 'Launched · Dec 2026' }, { label: 'Referrals who deposit', value: 'almost ×3' }, { label: 'Codes used', value: '+70%' }]
    },
    label: 'Racional: Referrals',
    title: 'Racional’s Referral Program: complete flow redesign for its 2.0 release',
    desc: 'Before, people invited to Racional got money to invest, but since they were new, they didn’t know what to invest in. Now the reward is a random stock that removes that decision, and the animation that reveals it makes the first contact with investing feel like opening a gift instead of filling out paperwork.',
    imageLabel: 'image — Racional: referral program',
    meta: [
      { label: 'Company', value: 'Racional / Fintech' },
      { label: 'Year', value: '2026' },
      { label: 'Type', tags: [professional] },
      { label: 'My role', value: 'Product Designer' },
      { label: 'Team', value: 'Growth, Design and Engineering' },
      { label: 'Design time', value: '6 weeks, across several milestones' },
      { label: 'Status', tags: [{ label: 'Launched · Dec 2026' }] },
      { label: 'Tools', value: 'Figma · Figma Make' }
    ],
    content: racionalReferidos
  },
  'racional-movimientos': {
    ficha: {
      resumen: 'An improvement to Racional’s transaction history that lets people find specific transactions and export them to make managing their investments easier.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Team', value: 'Design and Engineering' }, { label: 'Platform', value: 'Mobile' }, { label: 'Stage', value: 'In development' }]
    },
    label: 'Racional: Transactions',
    title: 'Racional’s Transaction History: improving filters and introducing a transaction export feature',
    desc: 'An improvement to Racional’s transaction history that lets people find specific transactions and export them to make managing their investments easier.',
    imageLabel: 'image — Racional: transaction filters and export',
    meta: [
      { label: 'Company', value: 'Racional / Fintech' },
      { label: 'Year', value: '2026' },
      { label: 'Type', tags: [professional] },
      { label: 'My role', value: 'Product Designer' },
      { label: 'Platform', value: 'Mobile' },
      { label: 'Team', value: 'Design and Engineering' },
      { label: 'Status', tags: [{ label: 'In development' }] },
      { label: 'Tools', value: 'Figma · Mobbin · Claude' }
    ],
    content: racionalMovimientos
  },
  'racional-resumen-deposito': {
    ficha: {
      resumen: 'A screen shown before confirming a deposit in Racional Portfolios: people see how their money will be split and why part of it might stay uninvested.',
      chips: ['Mobile', 'Fintech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Product', value: 'Portfolios' }, { label: 'Tests', value: '111 users' }, { label: 'Stage', value: 'Experiment running' }]
    },
    label: 'Racional: Pre-investment summary',
    title: 'Racional’s Deposit Flow: designing a new summary screen before deposit confirmation',
    desc: 'A screen shown before confirming a deposit in Racional Portfolios: people see how their money will be split and why part of it might stay uninvested.',
    imageLabel: 'image — Racional: summary before confirming',
    meta: [
      { label: 'Company', value: 'Racional / Fintech' },
      { label: 'Year', value: '2026' },
      { label: 'Type', tags: [professional] },
      { label: 'My role', value: 'Product Designer' },
      { label: 'Status', tags: [{ label: 'Experiment running' }] },
      { label: 'Tools', value: 'Figma' }
    ],
    content: racionalResumenDeposito
  },
  ulern: {
    ficha: {
      resumen: 'Design of the study session ending screen for Ulern. UX, data-driven animations and learning principles.',
      chips: ['Mobile', 'Edtech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ulern: Session ending',
    title: 'Ulern’s End-of-Session Experience: designing a learning feedback experience',
    desc: 'Design of the study session ending screen for Ulern. UX, data-driven animations and learning principles.',
    imageLabel: 'image — Ulern',
    meta: [
      { label: 'Company', value: 'Ulern / Edtech' },
      { label: 'Year', value: '2025' },
      { label: 'Type', tags: [professional] },
      { label: 'My role', value: 'Product Designer' },
      { label: 'Tools', value: 'Figma · Notion · Whimsical' }
    ],
    content: ulernMd
  },
  ucap: {
    ficha: {
      resumen: 'End-to-end design of a B2B corporate learning platform powered by AI. Complex dashboards, data visualization and cross-functional collaboration.',
      chips: ['Web', 'Edtech'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ucap: Dashboard',
    title: 'Ucap’s Dashboard: end-to-end design of an AI-powered corporate learning platform',
    desc: 'End-to-end design of a B2B corporate learning platform powered by AI. Complex dashboards, data visualization and cross-functional collaboration.',
    imageLabel: 'image — Ucap Dashboard',
    meta: [
      { label: 'Company', value: 'Ulern / Edtech' },
      { label: 'Year', value: '2025' },
      { label: 'Type', tags: [professional] },
      { label: 'My role', value: 'Product Designer' },
      { label: 'Tools', value: 'Figma · Notion · PrimeVue · Tailwind' }
    ],
    content: ucapMd
  },
  aurora: {
    ficha: {
      resumen: 'A complete design system for an academic platform: research, design in Figma and implementation in code.',
      chips: ['Web', 'Design system'],
      datos: [{ label: 'My role', value: 'Lead Designer' }, { label: 'Context', value: 'PUCV thesis' }, { label: 'Research', value: '60 surveys · 12 interviews' }, { label: 'Status', value: 'Delivered' }]
    },
    label: 'Aurora Design System',
    title: 'Aurora Design System: designing and implementing a design system for an academic wiki',
    desc: 'A complete design system for an academic platform: research, design in Figma and implementation in code.',
    imageLabel: 'image — Aurora DS',
    tags: [{ label: 'Thesis project', variant: 'primary' }, { label: '2024', variant: 'primary' }],
    meta: [
      { label: 'Company', value: 'PUCV — Wiki Casiopea' },
      { label: 'Year', value: '2024' },
      { label: 'Type', tags: [{ label: 'Capstone' }, { label: 'UI & Front-End' }] },
      { label: 'My role', value: 'Lead Designer' },
      { label: 'Status', tags: [{ label: 'Delivered', variant: 'primary' }] },
      { label: 'Tools', value: 'Figma · GitHub · VS Code' }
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
      resumen: 'Graphic pieces, email marketing, presentations, editorial design and more.',
      chips: [],
      datos: [{ label: 'My role', value: 'Designer' }, { label: 'Context', value: 'Freelance' }, { label: 'Period', value: '2023–2025' }]
    },
    label: 'Other projects',
    title: 'Other projects',
    desc: 'Graphic pieces, email marketing, presentations, editorial design and more.',
    imageLabel: 'image — Other projects',
    meta: [
      { label: 'Type', tags: [{ label: 'Various' }] },
      { label: 'Period', value: '2023–2025' }
    ],
    content: otrosMd
  }
};

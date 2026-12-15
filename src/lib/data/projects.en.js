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
      resumen: 'People invited to Racional got money to invest, but didn’t know what to invest it in. I led the redesign so the reward became a random stock revealed with an animation, and accounts making their first investment thanks to a referral grew 4x.',
      chips: ['Fintech', 'Growth', 'Mobile', 'Motion'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Stage', value: 'Launched · Dec 2026' }, { label: 'First investments', value: '×4' }, { label: 'Sign-ups with code', value: '×2.4' }]
    },
    label: 'Racional: Referrals',
    title: 'Referral program',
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
      resumen: 'The most active users copied their transactions by hand and scrolled through their whole history to find a single operation. I spotted the need in an interview, prototyped with AI and designed filters by date and product with CSV export, without touching the existing flows.',
      chips: ['Fintech', 'Mobile', 'Feature'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Team', value: 'Design and Engineering' }, { label: 'Platform', value: 'Mobile' }, { label: 'Stage', value: 'In development' }]
    },
    label: 'Racional: Transactions',
    title: 'Transaction filters and export',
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
      resumen: 'When depositing into a portfolio, part of the money stayed uninvested and people only found out afterwards. I designed a summary before confirming, validated with 111 users, which is now being measured in an experiment with three variants.',
      chips: ['Fintech', 'Investing', 'UX writing'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Product', value: 'Portfolios' }, { label: 'Tests', value: '111 users' }, { label: 'Stage', value: 'Experiment running' }]
    },
    label: 'Racional: Pre-investment summary',
    title: 'Deposit summary before confirming',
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
      resumen: 'Study sessions ended with no sense of achievement and no path to keep going. I designed an ending with clear results, personalized next steps based on performance and export in three formats.',
      chips: ['Edtech', 'Animation', 'Data'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ulern: Session ending',
    title: 'Ulern: Study session ending',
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
      resumen: 'HR invested in training without knowing whether it was working. I designed Ucap’s dashboard end to end, turning participation and micro-practice results into clear signals to make decisions.',
      chips: ['Edtech', 'B2B', 'AI', 'Dashboards'],
      datos: [{ label: 'My role', value: 'Product Designer' }, { label: 'Company', value: 'Ulern' }, { label: 'Industry', value: 'Edtech' }, { label: 'Year', value: '2025' }]
    },
    label: 'Ucap: Dashboard',
    title: 'Ucap: Dashboard',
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
      resumen: 'Wiki Casiopea, Chile’s largest academic wiki, required technical knowledge to edit. I led the design of a simpler interface and its design system, from research to implementation in code.',
      chips: ['Design System', 'Front-end', 'Research'],
      datos: [{ label: 'My role', value: 'Lead Designer' }, { label: 'Context', value: 'PUCV thesis' }, { label: 'Research', value: '60 surveys · 12 interviews' }, { label: 'Status', value: 'Delivered' }]
    },
    label: 'Aurora Design System',
    title: 'Aurora Design System',
    desc: 'A complete design system for an academic platform: research, design in Figma and implementation in code.',
    imageLabel: 'image — Aurora DS',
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
      resumen: 'Managing diabetes is exhausting even with treatment. I led the design of an app that reminds people of routines, medication and appointments, from interviews to usability tests in Maze.',
      chips: ['Health', 'Research', 'Usability'],
      datos: [{ label: 'My role', value: 'UX Designer' }, { label: 'Context', value: 'Academic' }, { label: 'Year', value: '2024' }]
    },
    label: 'Glukko App',
    title: 'Glukko App',
    desc: 'A support app for people with diabetes. Research, prototyping and usability testing.',
    imageLabel: 'image — Glukko',
    tags: [{ label: 'Academic' }, { label: '2024' }],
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
      resumen: 'Graphic pieces, templates, mailing and editorial work, plus Ulern’s PAES Calculator, which grew the app’s daily active users by 47% in its launch week.',
      chips: ['Graphic', 'Editorial', 'Email'],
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

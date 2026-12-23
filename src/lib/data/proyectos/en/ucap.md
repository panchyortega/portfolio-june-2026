<!--
  English version of ../ucap.md. Images are shared with the Spanish version;
  if you change the case, update both files.
-->

![Ucap dashboard on a computer and the Ucap app on a phone](/images/proyectos/ucap/producto-web-y-mobile.png)

:::titulo 01. TL;DR
Summary
:::

HR teams had trouble evaluating the effectiveness of their training programs and detecting learning gaps. I designed a B2B platform that turns complex data into useful information for decision-making, working directly with technical and business profiles. The dashboard reached production, although its validation with pilot companies was still pending.

:::titulo 02. Problem
HR invested in training without knowing whether it worked
:::

The same thing happens in many companies: they run training programs, but afterwards it's hard to answer key questions like who actually took part, how well the content was understood or where the main knowledge gaps are.

The available information was fragmented, late or based on signals that didn't reflect real learning. That made it hard to spot when people got stuck and to make decisions in time.

:::titulo 03. Ucap
Reinforcing learning with micro-practices, not another LMS
:::

Ucap is a B2B platform by Ulern to reinforce and measure corporate learning with AI. The company creates a training program, each employee answers micro-practices and gets feedback, and HR gets results that help them decide what to do next.

:::flujo
**The Ucap cycle**

- Employer creates a training program
- Employee answers questions and gets feedback
- **Employer gets actionable results**

With those results, the employer adjusts the next program and the cycle starts again.
:::

:::titulo 04. My role
The only designer on a real MVP, from definition to handoff
:::

I was the only UX/UI designer dedicated to Ucap, with occasional support from a senior designer on the team. I worked directly with the CEO, the CTO and a data scientist, and took part in the whole process: product definition, benchmark, information architecture, flows, wireframes, visual design, documentation and handoff.

The product was built on PrimeVue and Tailwind, so I designed around real implementation constraints, reuse and consistency with the rest of the Ulern ecosystem.

:::titulo 05. Challenge
A dashboard useful for HR without turning it into a control tool
:::

The Company dashboard was the biggest challenge of the project. It wasn't only about data and visualization; we also had to define how HR would interpret that information without falling into micromanagement.

:::item numero-1
**My first experience with complex dashboards**
<small>Freshly graduated and in my first job, with real data and users I didn't know.</small>
:::

:::item numero-2
**Working directly with a data scientist**
<small>To understand which data existed, which was reliable and how to calculate it.</small>
:::

:::item numero-3
**Data for non-experts**
<small>Turning metrics into information anyone in HR could read.</small>
:::

:::titulo 06. Questions
Before designing charts, defining which questions the dashboard had to answer
:::

At this stage I didn't work with macro flows. The focus was on understanding which questions the dashboard had to answer (participation, progress, difficulties and actionable patterns) and how the different states of the information related to each other.

![Map of the questions the Ucap dashboard had to answer, grouped by topic](/images/proyectos/ucap/preguntas-del-dashboard.png)

![HR task flow inside the dashboard](/images/proyectos/ucap/flujo-de-tareas.png)

:::titulo 07. Wireframes
Hierarchy and reading levels before any visual decision
:::

The wireframes helped define hierarchies, reading levels and the priority of each piece of data before making visual or interaction decisions.

![Wireframes of the overall dashboard structure](/images/proyectos/ucap/wireframes-estructura.png)

![Wireframes detailing each section of the dashboard](/images/proyectos/ucap/wireframes-detalle.png)

:::titulo 08. Interaction
Charts you can understand even if you've never used a dashboard
:::

The focus was on designing clear interactions (hover, selection and filters), making sure the data made sense even to people with no dashboard experience.

![States of the different dashboard charts](/images/proyectos/ucap/estados-de-graficos.png "**Chart states**")

![Variants of the participation chart with its download option](/images/proyectos/ucap/flujo-de-descarga.png "**Download flow**")

:::titulo 09. Handoff
Documenting charts, states and interactions for a development team still taking shape
:::

I documented the chart types, their states and their interactions to make implementation easier, since the development team wasn't complete yet.

![Documentation of the dashboard charts in Figma](/images/proyectos/ucap/handoff-graficos.png)

![Documentation of the states of a dashboard table in Figma](/images/proyectos/ucap/handoff-estados.png)

:::titulo 10. Scope
Leaving out of the MVP what depended on data that wasn't validated yet
:::

Some features were left out on purpose, like comparisons by area or more complex groupings, because they required a data structure that wasn't validated yet. We decided to leave them for a second version.

![Comparison by segment proposal, left for a second version](/images/proyectos/ucap/comparacion-por-segmento.png)

We also didn't get to run the beta test, although I designed the evaluation instrument so it could be used with pilot companies in a later stage.

:::titulo 11. Result
The Company dashboard, from HR's questions to screens in production
:::

![Program performance screen](/images/proyectos/ucap/pantalla-rendimiento.png)

![Progress screen with employees' daily participation](/images/proyectos/ucap/pantalla-progreso.png)

![Statistics by employee screen](/images/proyectos/ucap/pantalla-estadisticas.png)

![Progress screen with the program's current status and completed practices](/images/proyectos/ucap/pantalla-progreso-programa.png)

:::titulo 12. Learnings
Designing complete products, not just screens
:::

Ucap was my first project at Ulern and, in practice, the first thing I designed when I entered the working world. The biggest challenge was putting myself in the shoes of HR people, a role completely foreign to me. To get there I leaned a lot on my team, my manager and interviews with potential users.

![Photo of the dashboard in production next to the design in Figma](/images/proyectos/ucap/produccion-vs-figma.webp "The dashboard in production and its design in Figma")

If I could do it again, I'd put more emphasis on copy, naming and early testing from the start. There were moments when the concepts weren't aligned (for example, what we called programs, practices or sessions), which caused internal confusion and small rework.

This project taught me to understand how UX decisions affect the system's logic, the business and the technical implementation, to turn complex information into something useful for making decisions, and to build a real product from scratch alongside technical and business profiles.

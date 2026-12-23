<!--
  English version of ../ulern.md. Images are shared with the Spanish version;
  if you change the case, update both files.
-->

![Three Ulern screens: session results, performance by learning goal and export](/images/proyectos/ulern/portada.png)

:::titulo 01. TL;DR
Summary
:::

Study sessions ended without giving students a sense of achievement or guidance on how to continue. I designed a session ending that communicates learning results and suggests personalized next steps, considering educational principles and business goals. The session ending and the continuation paths are in production, and they are expected to help increase the session completion rate and the perceived value of the product.

:::titulo 02. Problem
Study sessions ended at a dead end
:::

Ulern is a B2C study app powered by AI. One of its pillars is study sessions, a structured format of about 45 minutes that goes from learning goals and a diagnostic test to guided and independent practice.

Even though the learning flow was well defined, the ending wasn't designed as part of the experience: it gave no sense of achievement and didn't help students decide what to do next.

:::item numero-1
**Users**
<small>Finished without guidance or motivation to keep studying.</small>
:::

:::item numero-2
**Business**
<small>Sessions abandoned before completion, with unnecessary AI generation costs and a lower perceived value of the paid plan.</small>
:::

:::item numero-3
**Product**
<small>An incomplete experience that didn't connect results with what came next.</small>
:::

The challenge wasn't just showing results, but organizing information and actions without overwhelming the user.

:::titulo 03. Context
A feature inside an evolving product, not a redesign
:::

I was the UX/UI designer in charge of the feature: functional definition, flows, UI and documentation. I didn't do primary research; I built on the team's previous research, conversations with an education specialist, an analysis of the existing flow and internal hypotheses about the post-session moment.

The session ending and the continuation paths are in production; the AI flows and the full export were left in development and testing.

:::titulo 04. Decisions
Prioritizing session completion over showing everything
:::

I started by proposing a "complete" post-session screen, with results, review, feedback, next steps and export. The amount of information made it impossible to fit everything without adding friction, so I proposed these decisions and validated them with the team:

- Use session completion as the feature's main metric.
- Show results from general to specific, connected to the learning goals.
- Personalize the continuation paths based on performance, instead of offering generic buttons.
- Keep export visible as a high-value feature, even if it shipped in stages.

I also left things out on purpose, like showing every question on the final screen or including advanced AI-generated insights in the first version.

![Decision map of what to show when a session ends](/images/proyectos/ulern/mapa-de-decisiones.png)

:::titulo 05. Flows
Three flow proposals for the post-session moment
:::

![First flow proposal for the session ending](/images/proyectos/ulern/flujo-propuesta-1.png)

![Second flow proposal for the session ending](/images/proyectos/ulern/flujo-propuesta-2.png)

![Third flow proposal for the session ending, with reference screens](/images/proyectos/ulern/flujo-propuesta-3.png)

:::titulo 06. Iterations
From a screen with everything to one that guides without overwhelming
:::

![First iteration of the results screen wireframes](/images/proyectos/ulern/wireframes-iteracion-1.png)

![Second wireframe iteration with all the ending screens](/images/proyectos/ulern/wireframes-iteracion-2.png)

![Third wireframe iteration with variants for results and next steps](/images/proyectos/ulern/wireframes-iteracion-3.png)

![Comparison between the previous session and the new results proposal](/images/proyectos/ulern/iteracion-diseno-1.png)

![Design iteration of the results screen with annotations](/images/proyectos/ulern/iteracion-diseno-2.png)

:::titulo 07. Export
Taking the session out of the app in three formats
:::

I designed the export flow, one of the parts I enjoyed most in the project. We defined three types: session results to share on social media, the session as a presentation (16:9) and the session as a printable document (A4).

I researched export patterns in other apps and the operating system guidelines, and designed how each exported file should look. The whole process was documented in Notion to keep the team aligned.

![Screens to choose what to export: results, presentation or printable document](/images/proyectos/ulern/pantallas-exportacion.png)

:::figura
![A practice screen and an explanation screen inside the study session](/images/proyectos/ulern/sesion-interactiva.png)

**Students go from an interactive study session…**
:::

:::figura
![Cover and pages of the session exported as a document](/images/proyectos/ulern/documento-exportado.png)

**…to an expository document where they can review the material again**
:::

:::titulo 08. Result
An ending that gives a sense of achievement and a clear path forward
:::

The ending screen lets students understand the session is over, see their progress in a clear and motivating way, get concrete recommendations based on their performance and easily decide how to keep studying.

![Final results screens: overall performance, chart explanation and performance by goal](/images/proyectos/ulern/pantallas-finales-1.png)

![Final review screens: achievements, areas to improve, homework and new session](/images/proyectos/ulern/pantallas-finales-2.png)

Since the full version isn't in production yet, the expected impact is a higher session completion rate, a better perceived value of the paid plan, and more motivated and autonomous students.

:::titulo 09. Learnings
UX decisions that balance learning and business
:::

This project let me lead an end-to-end design inside an agile team, make decisions grounded in pedagogy and business, design complex flows without losing clarity, and go deeper into designing exports and visual systems.

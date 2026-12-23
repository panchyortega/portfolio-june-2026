<!--
  English version of ../aurora.md. Images and videos are shared with the
  Spanish version; if you change the case, update both files.
-->

![Aurora design system components morphing into one another: button, search field, radio buttons, tabs, infobox and table of contents, until they assemble the course page on web and mobile](/videos/proyectos/aurora/morph-componentes.mp4)

:::titulo 01. TL;DR
Summary
:::

The complexity of Wiki Casiopea made it hard to use and adopt within the university community. After doing research with students and faculty, I designed a modular design system to modernize its interface and make future collaboration easier. Although the technical limitations at the time prevented the proposal from being implemented on the platform, the component documentation and page templates were completed so the project can be picked up again in the future.

:::titulo 02. Context
A new skin for Chile's largest academic wiki
:::

This project was my undergraduate thesis, between March and December 2024. Together with two classmates and guided by our professor, we worked on redesigning the Wiki Casiopea platform.

My focus was creating a new skin that modernized the platform's look and improved the user experience. During the first semester we did user research and proposed an initial design direction. From there, I took charge of designing a complete design system in Figma and then implementing it in code.

:::titulo 03. Problem
Editing the wiki required technical knowledge almost nobody had
:::

Wiki Casiopea is the historical archive and collaborative space of the PUCV School of Architecture and Design, where students and faculty document courses, projects and events. Our research showed that its complex, unintuitive interface was the main barrier to using it.

We surveyed 60 people and interviewed 12 (6 faculty members and 6 Design and Architecture students). The findings were consistent: editing required knowing a markup language, the learning curve was too steep, and Architecture students saw it as inaccessible and disorganized.

![Diagram linking each interviewed group with the problems they mentioned](/images/proyectos/aurora/hallazgos-entrevistas.png "**Problems mentioned by each group of interviewees**")

> The complexity of the interface and its lack of intuitiveness are the main barriers to effectively adopting Wiki Casiopea.

:::titulo 04. Proposal
A simpler interface that reinforces the wiki's open philosophy
:::

The proposal aimed to improve the wiki's usability and accessibility with a more modern, intuitive and friendly interface: a fixed contents bar to navigate within a page, an easier menu, a clean mobile-friendly design, more visible editing tools and a modular design system with clear documentation.

![Hand sketches of the new skin's layout](/images/proyectos/aurora/bocetos-propuesta.webp "First layout sketches")

:::titulo 05. Design system
Documentation designed so third-year students can contribute
:::

I created a system with all the base components and styles, which was later used to build the Mustache and LESS templates for the new skin. For the project to keep having contributors, the documentation had to make sense both to advanced developers and to design students from third year onwards, so every component was documented with its variants, states and names.

![Index of the Aurora design system with foundations and components](/images/proyectos/aurora/indice-sistema.png)

![Tabs component documentation](/images/proyectos/aurora/componente-tabs.png)

![Table of contents component documentation](/images/proyectos/aurora/componente-tabla-de-contenidos.png)

![Button component documentation with all its variants and states](/images/proyectos/aurora/componente-botones.png)

![Radio button component documentation](/images/proyectos/aurora/componente-radio-button.png)

![Input component documentation](/images/proyectos/aurora/componente-input.png)

![Infobox component documentation](/images/proyectos/aurora/componente-infobox.png)

::::columnas 2
:::figura
![Button micro-interaction on hover](/videos/proyectos/aurora/microinteraccion-boton.mp4)

**Button micro-interaction**
:::
:::figura
![Checkbox micro-interaction](/videos/proyectos/aurora/microinteraccion-checkbox.mp4)

**Checkbox micro-interaction**
:::
::::

![Editing an input component with local variables in Figma](/videos/proyectos/aurora/edicion-de-componentes.mp4 "**Efficient component editing** with variables")

:::titulo 06. Before and after
From a dense page to organized reading with side navigation
:::

![Walkthrough of a Wiki Casiopea page with the current skin](/videos/proyectos/aurora/skin-actual.mp4 "**Current skin**")

![Walkthrough of the same page with the new Aurora skin](/videos/proyectos/aurora/skin-nueva.mp4 "**New Aurora skin**")

![Mobile screens of the new skin: page, menu and table of contents](/images/proyectos/aurora/pantallas-movil.png "**Mobile screens**")

:::titulo 07. Code
From Figma components to Mustache and LESS templates
:::

With the system structured and the visual design defined, I created Mustache templates that were then rendered as HTML pages. Just like in Figma, Mustache was used to assemble the components, which were then translated into HTML as a final prototype. For styles I used LESS, a CSS preprocessor that lets you organize variables and styles in a way similar to Figma. The whole process was done with Visual Studio Code and GitHub.

```mermaid
flowchart TD
    A((Start)) --> B[Define component in Figma]
    B --> C{Does it follow the tokens?}
    C -- No --> D[Adjust variables and styles]
    D --> C
    C -- Yes --> E[Create Mustache template]
    E --> F[Apply styles in LESS]
    F --> G{Does it pass visual review?}
    G -- No --> D
    G -- Yes --> H[Render to HTML]
    H --> I((End))
```

![Structure of the code project with its templates and styles](/images/proyectos/aurora/estructura-codigo.png)

:::titulo 08. Deliverable
A documentation page built with the same system
:::

The component documentation was published as a web page built with the same design system. You can see the [documentation page](https://panchyortega.github.io/mockups-aurora/) and the [GitHub repository](https://github.com/panchyortega/mockups-aurora/tree/main).

![Documentation page for the components and the grid](/images/proyectos/aurora/pagina-documentacion.png)

:::titulo 09. Learnings
The bridge between design and development
:::

This project let me create documentation that works for both designers and developers, take a design system from Figma to code, and work within the real constraints of an existing tech stack.

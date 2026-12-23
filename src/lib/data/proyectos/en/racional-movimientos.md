<!--
  English version of ../racional-movimientos.md. Images and videos are shared
  with the Spanish version; if you change the case, update both files.
-->

![Flow to filter transactions by date range and export them as CSV](/videos/proyectos/racional-movimientos/filtros-movimientos-loop-v2.mp4)

:::titulo 01. TL;DR
Summary
:::

Racional’s most active investors had trouble finding specific transactions and keeping a record of their investments. I identified this opportunity in an interview and checked it against support ticket data. I designed new filters and an export feature, using AI to explore and test different interactions quickly. Once implemented, it is expected to reduce support requests related to these needs, and we plan to measure filter usage and the number of monthly exports.

:::titulo 02. Problem
The most active users had no way to find or export their transactions
:::

Racional is an investing app for the Chilean and US markets. Some of its most active users make several transactions a day.

![Transaction history before the improvement, with filters by transaction type](/images/proyectos/racional-movimientos/experiencia-anterior.png "Previous experience")

During an interview, a user mentioned they needed to filter and export their transactions. I decided to explore a proposal and share it with the support team, who confirmed it was a known need among users, with between 5 and 27 requests a week over the previous 3 months.

### Needs

Users were logging their transactions by hand to keep their own records. These were the needs I found:

:::item numero-1
The most active investors copied their transactions one by one to keep their own records outside Racional.
:::

:::item numero-2
Finding an old transaction meant scrolling through the whole history, because there was no way to filter by date.
:::

:::item numero-3
People who invest in more than one product couldn't see the transactions of just one, because everything was mixed in the same history.
:::

Since this was an initiative outside the sprint, I decided to add these features without changing the structure of the history or its existing flows, to get to a solution quickly.

:::titulo 03. Exploration
Prototyping with AI to try several proposals quickly
:::

Our design system didn't have a date range picker, so I started by looking at how other apps solve it, and then built working prototypes with Claude to test the interactions before taking them to Figma.

:::figura
![Mobile date pickers curated on Mobbin: Lemonade, Expensify, Yahoo Finance, Klarna, Phantom, GoHenry, Hollister, Timepage, Whering, Bevel and Vivid](/images/proyectos/racional-movimientos/referencias-mobbin.png)

References: some of the date pickers we reviewed on Mobbin.
:::

:::figura
![Walkthrough of the six date picker proposals in the prototype built with Claude: two native iOS, two Android and two based on references](/videos/proyectos/racional-movimientos/exploraciones-selector-fechas.mp4)

Mid-fidelity explorations: date picker proposals in a clickable prototype built with Claude.
:::

The prototype was ready in a couple of hours and I tried it on my phone, also with other people. That's how you notice details that don't show up in Figma, like scrolling while selecting or how clear the chosen dates look.

### Comparing alternatives

After several iterations and reviews with the design team, I narrowed it down to two finalists, the ones that felt most intuitive to use.

:::figura
![Alternative A: a single filter sheet with product, type, status and date](/videos/proyectos/racional-movimientos/alternativa-a-hoja-filtros.mp4)

**Proposal A (chosen)**
:::

:::figura
![Alternative B: a chip bar with one sheet per filter and applied filters shown as chips](/videos/proyectos/racional-movimientos/alternativa-b-barra-chips.mp4)

**Proposal B (discarded)**
:::

A puts all the filters in one sheet, and B keeps them visible, with each filter applied separately. Even though B made it easier to remove applied filters, we chose A because the screen looked cleaner and all the filters were together, so you could apply them at once.

:::titulo 04. Solution
Filters by date and product, and CSV export
:::

![Filters by product and transaction type: applied in light mode and reset in dark mode](/videos/proyectos/racional-movimientos/filtros-aplicar-reiniciar-v2.mp4 "Product filters")

![Mobile date picker, in dark and light mode](/videos/proyectos/racional-movimientos/selector-fechas-mobile.mp4 "Date picker")

![The export button turns into the export modal and then into a success toast](/videos/proyectos/racional-movimientos/exportar-movimientos.mp4 "Exporting transactions")

![Main screens: date range, filters by product and type, filtered list and export](/images/proyectos/racional-movimientos/pantallas-principales.png "Main screens")

:::titulo 05. Takeaways
Small improvements with a big impact for the most active users
:::

You don't always need to build big features to improve a product's experience. For people who use Racional every day, being able to export their transactions means spending less time on manual, repetitive tasks that are part of managing their investments. Simplifying these everyday tasks is also a way to look after our most active users and give them reasons to keep using the product.

Once the solution is live, I'd propose measuring:

::::columnas 3
:::tarjeta funnel
**Adoption**

<small>Use of the new filters and custom ranges.</small>
:::
:::tarjeta download
**Exports**

<small>Users who download their transactions.</small>
:::
:::tarjeta headset
**Support**

<small>How requests related to these needs evolve.</small>
:::
::::

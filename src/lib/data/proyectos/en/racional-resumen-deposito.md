<!--
  English version of ../racional-resumen-deposito.md. Images and videos are shared
  with the Spanish version; if you change the case, update both files.
-->

![Deposit summary, its breakdown and the explanation of why a stock isn't bought](/videos/proyectos/racional-resumen-deposito/apertura-resumen-v3.mp4)

:::titulo 01. TL;DR
Summary
:::

Some users found out after depositing that part of their money stayed uninvested, without understanding why. I designed a summary screen that shows this information in advance and organizes the level of detail around the needs of different types of investors. Based on tests with 100+ people, we iterated on the proposal and launched a three-variant experiment to identify the best solution without hurting the flow’s conversion. In the long run, it is expected to reduce support requests and encourage recurring deposits.

:::titulo 02. Problem
Part of the money stayed uninvested and nobody knew why
:::

When depositing into a Racional portfolio (a basket of stocks traded in Chile), some people only found out after making the deposit that a significant part of their money stayed uninvested, and they didn't understand why.

![Original flow: enter the amount, confirm the deposit and find the uninvested balance](/images/proyectos/racional-resumen-deposito/flujo-original-v2.png "Original flow")

:::titulo 03. Goal
Knowing how much goes into each stock before confirming
:::

We wanted users to know, before confirming the deposit, how much would be invested in each stock, and if part of their money would stay uninvested, to understand why.

![Flow with summary: enter the amount, review the summary and confirm the deposit](/images/proyectos/racional-resumen-deposito/flujo-con-resumen-v2.png "Flow with summary")

:::titulo 04. Research
Beginners didn't need the breakdown, but advanced users asked for it
:::

### Tests on Useberry

We ran an unmoderated test on Useberry with 111 people. Each one saw one of the three proposals, so each screen was rated by about 37 people. With that sample, the results help spot trends and prioritize, not claim exact differences between proposals.

First we showed the flow and then the screen in detail, with a blur effect. With that in view, we asked which pieces of information would help them and which they didn't need. To separate beginners from advanced users, we used a self-perception question at the start of the survey, where each person described themselves.

![The three summary proposals we tested](/images/proyectos/racional-resumen-deposito/pantallas-testeadas.png "Proposals A, B and C")

![Walkthrough of the Useberry test](/videos/proyectos/racional-resumen-deposito/prueba-useberry-v2.mp4 "Walkthrough of the Useberry test")

### What we found and what we decided

This screen is a moment of verification: the person has already decided how much to deposit and just wants to confirm everything is right. That's why what they looked for most was the cost and where their money was going.

::::columnas 2
:::tarjeta
**They want to see the fee to feel at ease**

<small>7 out of 10 asked for it.</small>

The fee stayed on the first layer, because for some people seeing CLP 0 is what puts them at ease.
:::
:::tarjeta
**Knowing it's "5 ETFs" isn't enough, they want to know which ones**

<small>Of those who only saw "5 ETFs", 6 out of 10 preferred the screen with the names.</small>

Knowing what the money goes into weighed the most when comparing screens, so showing it became a priority.
:::
:::tarjeta
**Advanced users don't need the risk level, beginners do**

<small>Half of the beginners and 1 in 3 advanced users asked for it.</small>

Risk stayed visible even though advanced users don't need it, because beginners don't know it exists if it's hidden.
:::
:::tarjeta
**What they don't know has to be explained**

<small>About 3 out of 10 didn't understand "Cash reinvestment" or found it unnecessary.</small>

"Cash reinvestment" moved to the breakdown with an informative text, an idea suggested by a user.
:::
:::tarjeta
**Shares and prices matter to people who want to do the math**

They stayed in the breakdown, one click away.
:::
:::tarjeta
**According to the data, the payment method would leave the screen**

It stays in some states because of a product requirement.
:::
::::

Also, the people who felt less confident asked for more detail, not less. That's why the information was organized in layers instead of being removed: the basics at first glance and the breakdown one click away.

:::titulo 05. Solution
Layered information: the basics at first glance and the details for those who look for them
:::

Based on those results, I designed and iterated on the summary and the purchase breakdown, with reviews from the senior designer and the Product team. We ended up with two versions of the summary, a detailed one and a simplified one.

![Summary, breakdown, deposit created and deposit detail](/images/proyectos/racional-resumen-deposito/pantallas-finales-v2.png "Main screens")

![Full flow: amount, summary, breakdown, confirmation and deposit detail](/videos/proyectos/racional-resumen-deposito/flujo-solucion-v6.mp4 "Full experience")

:::anotada /images/proyectos/racional-resumen-deposito/resumen-detallado-pantalla.png | Detailed summary with annotations
izq 3.5 42.6 | Estimated amount to buy
der 96.5 47.1 | Fee in plain sight
izq 3.5 51.5 | Portfolio risk
der 96.5 58.4 | Breakdown one click away
izq 3.5 70.6 | Goal progress
pie | Detailed summary
:::

:::anotada /images/proyectos/racional-resumen-deposito/resumen-simplificado-pantalla.png | Simplified summary with annotations
izq 3.5 38.0 | When the order is sent
der 96.5 45.1 | Breakdown one click away
pie | Simplified summary
:::

:::titulo 06. What we learned
An experiment with three variants to measure the impact
:::

We launched an experiment with three variants (the flow without a summary, the detailed summary and a simplified one). We're still evaluating whether people who saw a summary completed more deposits and, in the long run, contacted support less and deposited again more often.

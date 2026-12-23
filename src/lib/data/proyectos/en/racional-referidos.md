<!--
  English version of ../racional-referidos.md. Images and videos are shared
  with the Spanish version; if you change the case, update both files.
-->

![Referral program walkthrough: sharing the code, entering it and seeing the reward](/videos/proyectos/racional-referidos/recorrido-referidos.mp4)

:::titulo 01. TL;DR
Summary
:::

The referral program had barriers for people who came to Racional with no investing experience. I redesigned the complete flow for its 2.0 release, considering the different onboarding states, the reward experience and the tracking of invitations. In the first days after launch, the number of referrals who deposited almost tripled and code usage went up by about 70% compared to equivalent periods in previous months.

:::titulo 02. Context
The reward was already decided, my job was to make it work
:::

Racional is an investing platform, and its referral program is one of its main acquisition channels. When I joined, the team had already decided to change the reward so new users wouldn't have to choose their first investment. There was also a roulette prototype to reveal the reward.

::::columnas 2
:::tarjeta
Before, money to invest.
:::
:::tarjeta
After, a random stock.
:::
::::

We validated the idea by talking to 20 people on the street.

::::columnas 2
:::tarjeta
14 out of 20 wouldn't have known what to invest in when starting out.
:::
:::tarjeta
18 out of 20 liked the idea of getting a random stock as a reward.
:::
::::

This was the first project I led at Racional. My part was turning that idea into a flow that was easy to understand, worked at any point of onboarding and couldn't be abused.

:::titulo 03. Risk
Revealing the reward before identity verification let people create accounts until they got a bigger one
:::

We wanted the reward to motivate people to finish onboarding, which at Racional means verifying your identity, sharing personal details and signing a contract. The first proposal revealed the reward as soon as the account was created.

:::flujo
**Initial proposed flow**

- Enter email and referral code
- **Reveal reward**
- Verify identity and complete account
- Deposit and redeem
:::

When the flow was almost ready, I noticed that one person could create several accounts without verifying their identity until they got a bigger reward. I proposed separating the notice from the reveal. People know from the start that a reward is waiting for them, but they only find out what it is after verifying their identity.

:::flujo
**Revised flow**

- Enter email and referral code
- **Pending reward**
- Verify identity and complete account
- **Reveal reward**
- Deposit and redeem
:::

:::titulo 04. Account states
Each point of onboarding needed its own version of the program
:::

Not everyone arrives with an invitation or finishes onboarding in one go. They can pause it, explore the app or finish without depositing, so the program had to work at any of those points. Together with Growth and Engineering, I mapped the states an account could be in and what had to happen in each one. Depending on where they are, people see what's missing to reveal and redeem their reward.

![Screens for four account states: during sign-up, incomplete account, verified identity and reward pending redemption](/images/proyectos/racional-referidos/recorrido-estados-cuenta.png)

Since all those paths shared screens and decisions, I documented them in Figma as flow diagrams with conditions and branches, and reviewed them with Engineering so every scenario was easy to understand and find.

![Design documentation](/images/proyectos/racional-referidos/documentacion-flujos.jpg "Example of the Figma documentation: a section with its conditions and the screen for each case")

:::titulo 05. Reward animation
From a roulette to an animation that feels part of the product
:::

During my first weeks, we showed the roulette to Racional users in a survey. The answers kept comparing it to Temu and online casinos, associations that don't fit the trust an investing platform needs. We decided to drop the roulette but keep the anticipation of discovering the reward.

![Initial proposal: the roulette](/videos/proyectos/racional-referidos/ruleta-blanco-negro.mp4)

I explored alternatives in Figma Make and we went with a visual language that already existed in the buy and sell flows, where rings rise from the bottom of the screen. For the reward, the rings come out from the center, so it feels part of the product without copying those screens.

::::columnas 2
:::figura
![Existing animation](/images/proyectos/racional-referidos/animacion-existente-anillos.png)

**Buy/sell flow animation**
:::
:::figura
![New exploration](/images/proyectos/racional-referidos/nueva-exploracion-anillos.png)

**Exploration for referrals**
:::
::::

The animation keeps the roulette's rhythm: it starts fast and slows down before revealing the reward, with a simpler execution that's consistent with the product.

![Final animation](/videos/proyectos/racional-referidos/animacion-final-premio.mp4 "Video of the reward experience as shipped")

:::titulo 06. The referrer
The program was clear, but it was hard to find where to share the code
:::

For existing users we designed three moments: discovering they can invite, sharing their invitation and tracking the status of their referrals.

![Discovery, invitation and tracking screens](/images/proyectos/racional-referidos/recorrido-quien-invita.png "Discovery · Invitation · Tracking")

The new program couldn't leave the old rewards behind, so I designed a single tracking screen for both programs. The total earned sits at the top, each reward is listed separately, and people who signed up but haven't invested yet show up as pending.

:::anotada /images/proyectos/racional-referidos/mis-referidos-pantalla.png | My referrals screen with annotations
izq 16.3 18.4 | Program summary
der 74.1 40.8 | Reward earned
der 54.8 60.5 | Pending referral
:::

Before closing the design we ran usability tests to see whether the program was clear and the main tasks were easy to do.

**What worked well**

::::columnas 2
:::tarjeta
**8 out of 10 people understood the program.**

<small>81% · 437 responses</small>
:::
:::tarjeta
**8 out of 10 noticed when a friend was missing a step.**

<small>81% · 154 responses</small>
:::
:::tarjeta
**7 out of 10 understood what they had to do to get the reward.**

<small>70% · 184 responses</small>
:::
:::tarjeta
**7 out of 10 easily found their referrals and what they had earned.**

<small>70% · 151 responses</small>
:::
::::

**What we decided to improve**

:::tarjeta
**Only 6 out of 10 easily found where to share their code from the home screen.**

<small>57% · 185 responses</small>
:::

Many people didn't open the program from the gift icon on Home; they looked for it in My account instead. Before launch we added a big invite button there, plus a banner encouraging referrals while the campaign lasted.

:::anotada /images/proyectos/racional-referidos/ajustes-mi-cuenta-pantalla.png | My account screen with annotations
izq 49.9 52.8 | Invite button
der 95.1 58.8 | Campaign banner
pie | My account after the changes.
:::

:::titulo 07. Solution
The flows to invite a friend and to redeem a code with an existing account
:::

### Invite a friend

![Screen flow for inviting a friend](/images/proyectos/racional-referidos/recorrido-invitar.png "Screen flow")

![Invite a friend](/videos/proyectos/racional-referidos/invitar-a-un-amigo.mp4 "Full experience")

### Enter a code with an existing account

![Screen flow for entering a code with an existing account](/images/proyectos/racional-referidos/recorrido-codigo-cuenta-creada.png "Screen flow")

![Enter a code with an existing account](/videos/proyectos/racional-referidos/codigo-cuenta-creada.mp4 "Full experience")

:::titulo 08. Results
Referrals who deposit almost tripled in the first days after launch
:::

The program launched in December 2026. We compared its first days with the same days in September, October and November.

::::columnas 2
:::tarjeta
Referrals who deposit almost tripled

<small>Compares the first 11 days of December with the same days in September to November, without counting the reward as a deposit.</small>
:::
:::tarjeta
Referrals who make a first deposit went up by about 50%

<small>Compares the first 11 days of December with the same days in September to November. Before, the reward was given without a deposit, and now it is given after the first deposit.</small>
:::
:::tarjeta
The share of referrals among new customers who deposit more than doubled

<small>It went from 12 out of every 100 new customers to 28 out of every 100, comparing the first 9 days of December with the September to November average.</small>
:::
:::tarjeta
Codes used went up by about 70%

<small>Compares the first 11 days of December with the September to November average, on the same days of each month.</small>
:::
::::

These are early results, and the launch overlapped with the campaign banner and with December. That's why we keep measuring the full journey with Growth, from the invitation to what people invest afterwards, to separate how much is due to the redesign and to understand where users drop off.

### An opportunity to improve

Today, tapping the gift icon always takes you to the invite screen, and to see your referrals and what you've earned you have to open another screen. I proposed that, if you've already invited someone, the first thing you see is your history, with the invite option one tap away.

![Current experience and proposal to explore](/videos/proyectos/racional-referidos/oportunidad-de-mejora.mp4 "Current experience and proposal to explore")

The team decided to wait for more usage data before making changes.

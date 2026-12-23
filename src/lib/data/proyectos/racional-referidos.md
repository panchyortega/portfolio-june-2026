<!--
  CÓMO EDITAR ESTE ARCHIVO
  - Texto en Markdown normal: ## para secciones (arman el índice de la derecha).
  - Cada "PENDIENTE" marca un hueco para una imagen, video o dato. Cuando lo tengas,
    borra el comentario y reemplaza el placeholder por:
      ![texto alternativo](/images/proyectos/racional-referidos/archivo.png "Caption")
    (sube el archivo a static/images/proyectos/racional-referidos/)
  - Videos: MP4 en static/videos/proyectos/racional-referidos/, misma sintaxis (ver AGENTS.md).
  - Esquemas: bloque :::flujo (cada lista es una fila, ↓ separa filas, **negrita** = paso destacado).
  - La versión anterior de este caso quedó en racional-referidos-anterior.md (no se publica).
-->

<!-- PENDIENTE · En este video, reemplazar "este-es-un-link.cl" del mensaje de WhatsApp por un link creíble. -->

![Recorrido del programa de referidos: compartir el código, ingresarlo y ver el premio](/videos/proyectos/racional-referidos/recorrido-referidos.mp4)

:::titulo 01. TL;DR
Resumen
:::

El programa de referidos presentaba barreras para quienes llegaban a Racional sin experiencia invirtiendo. Rediseñé el flujo completo para su versión 2.0, considerando los distintos estados del onboarding, la experiencia de premiación y el seguimiento de las invitaciones. Durante los primeros días del lanzamiento, los referidos que depositaron casi se triplicaron y el uso de códigos aumentó cerca de un 70% respecto a períodos equivalentes de los meses anteriores.

:::titulo 02. Contexto
El premio ya estaba decidido, mi trabajo fue hacer que funcionara
:::

Racional es una plataforma de inversiones y su programa de referidos es uno de sus principales canales de adquisición. Cuando llegué, el equipo ya había decidido cambiar el premio para que la persona nueva no tuviera que elegir su primera inversión. También existía un prototipo de ruleta para revelar el premio.

::::columnas 2
:::tarjeta
Antes, dinero para invertir.
:::
:::tarjeta
Después, una acción al azar.
:::
::::

Validamos esta idea conversando con 20 personas en la calle.

::::columnas 2
:::tarjeta
14 de 20 no habrían sabido en qué invertir al comenzar.
:::
:::tarjeta
18 de 20 veían bien recibir una acción al azar como premio.
:::
::::

Fue mi primer proyecto a cargo en Racional. Mi parte fue convertir esa idea en un flujo que se entendiera, que funcionara en cualquier punto del onboarding y que no se pudiera abusar.

:::titulo 03. Riesgo
Revelar el premio antes de verificar la identidad permitía crear cuentas hasta sacar uno mayor
:::

Queríamos que el premio motivara a terminar el onboarding, que en Racional implica verificar la identidad, entregar datos personales y firmar un contrato. La primera propuesta revelaba el premio apenas se creaba la cuenta.

:::flujo
**Flujo inicial propuesto**

- Ingresar mail y código de referidos
- **Descubrir premio**
- Verificar identidad y completar cuenta
- Depositar y canjear
:::

Cuando el flujo estaba casi listo, detecté que una misma persona podía crear varias cuentas sin verificar su identidad hasta sacar un premio mayor. Propuse separar el aviso de la revelación. La persona sabe desde el inicio que tiene un premio esperándola, pero solo descubre cuál es después de verificar su identidad.

:::flujo
**Flujo replanteado**

- Ingresar mail y código de referidos
- **Premio pendiente**
- Verificar identidad y completar cuenta
- **Descubrir premio**
- Depositar y canjear
:::

:::titulo 04. Estados de cuenta
Cada punto del onboarding necesitaba su propia versión del programa
:::

No todas las personas llegan con una invitación ni terminan el onboarding de una vez. Pueden pausarlo, explorar la aplicación o terminarlo sin depositar, así que el programa tenía que funcionar en cualquiera de esos puntos. Junto a Growth y Desarrollo mapeé los estados en que podía estar una cuenta y qué debía pasar en cada uno. Según dónde esté la persona, ve lo que le falta para descubrir y canjear su premio.

![Pantallas de cuatro estados de la cuenta: durante la creación, cuenta incompleta, identidad verificada y premio pendiente de canje](/images/proyectos/racional-referidos/recorrido-estados-cuenta.png)

Como todos esos recorridos compartían pantallas y decisiones, los documenté en Figma como diagramas de flujo con condiciones y bifurcaciones, y los revisé con Desarrollo para que cada escenario fuera fácil de entender y de encontrar.

![Documentación de diseño](/images/proyectos/racional-referidos/documentacion-flujos.jpg "Ejemplo de la documentación en Figma: una sección con sus condiciones y la pantalla que corresponde a cada caso")

:::titulo 05. Animación del premio
De una ruleta a una animación que se siente parte del producto
:::

Durante mis primeras semanas les mostramos la ruleta a usuarios de Racional en una encuesta. Entre las respuestas se repetían comparaciones con Temu y casinos online, asociaciones que no calzan con la confianza que necesita una plataforma de inversiones. Decidimos descartar la ruleta, pero conservar la expectativa de descubrir el premio.

![Propuesta inicial: la ruleta](/videos/proyectos/racional-referidos/ruleta-blanco-negro.mp4)

Exploré alternativas en Figma Make y nos quedamos con un lenguaje que ya existía en los flujos de compra y venta, donde unos anillos emergen desde la parte inferior de la pantalla. Para el premio, los anillos salen desde el centro, de modo que se siente parte del producto sin copiar esas pantallas.

::::columnas 2
:::figura
![Animación existente](/images/proyectos/racional-referidos/animacion-existente-anillos.png)

**Animación del flujo de compra/venta**
:::
:::figura
![Nueva exploración](/images/proyectos/racional-referidos/nueva-exploracion-anillos.png)

**Exploración para referidos**
:::
::::

La animación conserva el ritmo de la ruleta: parte rápido y desacelera antes de revelar el premio, con una ejecución más sencilla y consistente con el producto.

![Animación final](/videos/proyectos/racional-referidos/animacion-final-premio.mp4 "Video de la experiencia de premiación implementada")

:::titulo 06. Quien invita
El programa se entendía, pero costaba encontrar dónde compartir el código
:::

Para los usuarios existentes diseñamos tres momentos: descubrir que pueden invitar, compartir su invitación y seguir el estado de sus referidos.

![Pantallas de descubrimiento, invitación y seguimiento](/images/proyectos/racional-referidos/recorrido-quien-invita.png "Descubrimiento · Invitación · Seguimiento")

El cambio de programa no debía dejar atrás las recompensas anteriores, así que diseñé una sola pantalla de seguimiento para ambos programas. Arriba se ve el total ganado, cada recompensa queda registrada por separado y quienes se registraron pero todavía no invierten aparecen como pendientes.

:::anotada /images/proyectos/racional-referidos/mis-referidos-pantalla.png | Pantalla Mis referidos con anotaciones
izq 16.3 18.4 | Resumen del programa
der 74.1 40.8 | Recompensa obtenida
der 54.8 60.5 | Referido pendiente
:::

Antes de cerrar el diseño hicimos pruebas de usabilidad para ver si el programa se entendía y si las tareas principales eran fáciles de hacer.

**Lo que funcionó bien**

::::columnas 2
:::tarjeta
**8 de cada 10 personas entendieron el programa.**

<small>81 % · 437 respuestas</small>
:::
:::tarjeta
**8 de cada 10 se dieron cuenta cuando a un amigo le faltaba un paso.**

<small>81 % · 154 respuestas</small>
:::
:::tarjeta
**7 de cada 10 entendieron qué tenían que hacer para ganar el premio.**

<small>70 % · 184 respuestas</small>
:::
:::tarjeta
**7 de cada 10 encontraron fácilmente sus referidos y lo que habían ganado.**

<small>70 % · 151 respuestas</small>
:::
::::

**Lo que decidimos mejorar**

:::tarjeta
**Solo 6 de cada 10 encontraron fácilmente desde dónde compartir el código desde el home.**

<small>57 % · 185 respuestas</small>
:::

Muchas personas no entraban al programa desde el ícono de regalo de Inicio, sino que lo buscaban en Mi cuenta. Antes del lanzamiento agregamos ahí un botón grande para invitar y un banner que invitaba a referir mientras duró la campaña.

<!-- PENDIENTE · En esta pantalla, cambiar "Jair silva" por un nombre ficticio con mayúscula. -->

:::anotada /images/proyectos/racional-referidos/ajustes-mi-cuenta-pantalla.png | Pantalla Mi cuenta con anotaciones
izq 49.9 52.8 | Botón para invitar
der 95.1 58.8 | Banner de la campaña
pie | Mi cuenta después de los ajustes.
:::

:::titulo 07. Solución
Los flujos para invitar a un amigo y para canjear un código con la cuenta ya creada
:::

### Invitar a un amigo

![Recorrido de pantallas para invitar a un amigo](/images/proyectos/racional-referidos/recorrido-invitar.png "Recorrido de pantallas")

![Invitar a un amigo](/videos/proyectos/racional-referidos/invitar-a-un-amigo.mp4 "Experiencia completa")

### Ingresar un código con la cuenta ya creada

![Recorrido de pantallas para ingresar un código con la cuenta creada](/images/proyectos/racional-referidos/recorrido-codigo-cuenta-creada.png "Recorrido de pantallas")

![Ingresar un código con la cuenta ya creada](/videos/proyectos/racional-referidos/codigo-cuenta-creada.mp4 "Experiencia completa")

:::titulo 08. Resultados
Los referidos que depositan casi se triplicaron en los primeros días del lanzamiento
:::

El programa se lanzó en diciembre de 2026. Comparamos sus primeros días con los mismos días de septiembre, octubre y noviembre.

::::columnas 2
:::tarjeta
Los referidos que depositan casi se triplicaron

<small>Compara los primeros 11 días de diciembre con los mismos días de septiembre a noviembre, sin contar el premio como depósito.</small>
:::
:::tarjeta
Los referidos que hacen su primer depósito subieron cerca de 50%

<small>Compara los primeros 11 días de diciembre con los mismos días de septiembre a noviembre. Antes el premio se entregaba sin depósito, y ahora se entrega después del primer depósito.</small>
:::
:::tarjeta
El peso de los referidos entre los clientes nuevos que depositan más que se duplicó

<small>Pasó de 12 de cada 100 clientes nuevos a 28 de cada 100, comparando los primeros 9 días de diciembre con el promedio de septiembre a noviembre.</small>
:::
:::tarjeta
Los códigos usados subieron cerca de 70%

<small>Compara los primeros 11 días de diciembre con el promedio de septiembre a noviembre, en los mismos días de cada mes.</small>
:::
::::

Son resultados iniciales, y el lanzamiento coincidió con el banner de campaña y con diciembre. Por eso, con Growth seguimos midiendo el recorrido completo, desde la invitación hasta lo que la persona invierte después, para separar cuánto se debe al rediseño y entender en qué punto se caen los usuarios.

### Una oportunidad de mejora

Hoy, al tocar el ícono de regalo siempre llegas a la pantalla para invitar, y para ver a tus referidos y lo que ganaste tienes que entrar a otra pantalla más. Propuse que, si ya invitaste a alguien, lo primero que veas sea tu historial, y que la opción de invitar quede a un toque.

![Experiencia actual y propuesta por explorar](/videos/proyectos/racional-referidos/oportunidad-de-mejora.mp4 "Experiencia actual y propuesta por explorar")

El equipo decidió esperar a tener más datos de uso antes de hacer cambios.

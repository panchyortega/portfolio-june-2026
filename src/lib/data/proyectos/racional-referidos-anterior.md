<!--
  VERSIÓN ANTERIOR (dic 2026). Copia de respaldo: no se importa en projects.js, así que no aparece en el sitio.
  Para volver a usarla, importa este archivo en lugar de racional-referidos.md.
  CÓMO EDITAR ESTE ARCHIVO
  - Texto en Markdown normal: ## para secciones (arman el índice de la derecha).
  - Cada "PENDIENTE" marca un hueco para una imagen, video o dato. Cuando lo tengas,
    borra el comentario y reemplaza el placeholder por:
      ![texto alternativo](/images/proyectos/racional-referidos/archivo.png "Caption")
    (sube el archivo a static/images/proyectos/racional-referidos/)
  - Videos: MP4 en static/videos/proyectos/racional-referidos/, misma sintaxis (ver AGENTS.md).
  - Esquemas: bloque :::flujo (cada lista es una fila, ↓ separa filas, **negrita** = paso destacado).
-->

![Recorrido del programa de referidos: compartir el código, ingresarlo y ver el premio](/videos/proyectos/racional-referidos/recorrido-referidos.mp4)

:::titulo 01. Contexto y problema
Renovando el principal canal de adquisición de Racional
:::

Racional es una plataforma de inversiones y su programa de referidos es uno de sus principales canales de adquisición de usuarios. Cuando llegué se estaba trabajando en renovarlo, y fue mi primer proyecto a cargo en Racional.

Los objetivos del cambio eran que más personas llegaran a Racional, que subiera la conversión del onboarding y simplificar la primera experiencia de inversión. Para esto, entregaríamos directamente una acción como premio, porque así les quitamos la carga de elegir su primera acción.

::::columnas 2
:::tarjeta
<small>Antes</small>

**Premio en dinero para invertir**

El referido recibía dinero y debía decidir por su cuenta en dónde invertirlo.
:::
:::tarjeta
<small>Después</small>

**Premio de una acción al azar**

Tanto el referido como quien lo invita reciben directamente una acción, sin tener que elegirla.
:::
::::

Validamos esta idea conversando con 20 personas en la calle.

::::columnas 2
:::tarjeta
**14/20**

No habrían sabido en qué invertir al comenzar.
:::
:::tarjeta
**18/20**

Veían bien recibir una acción al azar como premio.
:::
::::

Para saber si funcionaba, luego de lanzar lo mediríamos con funnels que siguen al referido desde la invitación hasta su primera inversión, comparando los números con los del programa anterior.

:::titulo 02. Animación del premio
Generar emoción sin perder seriedad
:::

La propuesta inicial era revelar el premio mediante una ruleta, cuyos prototipos ya existían cuando llegué. Durante mis primeras semanas les presentamos la idea a usuarios de Racional mediante una encuesta.

![Propuesta inicial: la ruleta](/videos/proyectos/racional-referidos/ruleta-blanco-negro.mp4)

Entre las respuestas se repetían comparaciones con Temu y casinos online, asociaciones que no eran coherentes con la seriedad y confianza que buscábamos transmitir. Decidimos descartar la ruleta, pero conservar la expectativa de descubrir el premio.

### Explorando otras formas de revelar el premio

Exploré distintas animaciones en Figma Make, probando transiciones, ritmos y tiempos de espera.

![Exploraciones de movimiento](/videos/proyectos/racional-referidos/exploraciones-movimiento.mp4 "Distintas exploraciones de movimiento realizadas en Figma Make")

Al final nos quedamos con una animación cercana a la que ya usamos en los flujos de compra y venta, donde unos anillos emergen desde la parte inferior de la pantalla. Para el premio seguimos ese mismo lenguaje, pero con los anillos saliendo desde el centro, de modo que se sintiera parte del producto sin ser una copia de esas pantallas.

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

La animación conservaba el ritmo de la ruleta: comenzaba rápido y luego desaceleraba antes de revelar el premio, con una ejecución más sencilla y consistente con el producto.

![Animación final](/videos/proyectos/racional-referidos/animacion-final-premio.mp4 "Video de la experiencia de premiación implementada")

:::titulo 03. Flujo del premio
El premio se revela después de verificar la identidad, para evitar cuentas duplicadas
:::

Queríamos que el premio motivara a terminar el onboarding, que en Racional implica verificar la identidad, entregar datos personales y firmar un contrato. Primero propusimos revelarlo apenas se creaba la cuenta.

:::flujo
**Flujo inicial propuesto**

- Ingresar mail y código de referidos
- **Descubrir premio**
- Verificar identidad y completar cuenta
- Depositar y canjear
:::

Cuando el flujo estaba casi listo, detecté un riesgo: sin verificar la identidad, una misma persona podría crear varias cuentas hasta sacar un premio mayor. La solución fue separar el aviso de la revelación. El usuario sabría desde el inicio que tiene un premio esperándolo, pero solo una vez verificado sabría cuál es.

:::flujo
**Flujo replanteado**

- Ingresar mail y código de referidos
- **Premio pendiente**
- Verificar identidad y completar cuenta
- **Descubrir premio**
- Depositar y canjear
:::

:::titulo 04. Estados de cuenta
Cada estado de creación de la cuenta necesitaba su propio flujo
:::

Quien se registra no siempre llega con una invitación ni completa el onboarding en una sola sesión: puede pausarlo, explorar la aplicación o terminarlo sin depositar. Por eso el programa tenía que funcionar en cualquier punto de ese recorrido, no solo al crear la cuenta.

:::flujo
- Correo y teléfono
- Verificación de identidad
- Datos legales
- Firma de contrato

↓

- Explorar la aplicación · Posibilidad de pausar el onboarding

↓

- **Ingresar código de referido**
:::

Junto a Growth y Desarrollo, mapeé los estados en que podía estar una cuenta y qué debía pasar en cada uno. La experiencia se ajusta a lo que le falta a cada persona: si está creando la cuenta, conoce los requisitos para descubrir y canjear el premio; si la dejó incompleta, ve qué pasos le faltan; si ya verificó su identidad, descubre el premio de inmediato; y si tiene un premio sin canjear, recibe recordatorios para retomarlo.

![Pantallas de cuatro estados de la cuenta: durante la creación, cuenta incompleta, identidad verificada y premio pendiente de canje](/images/proyectos/racional-referidos/recorrido-estados-cuenta.png)

Como todos esos recorridos compartían pantallas y decisiones, los documenté en Figma como diagramas de flujo con condiciones y bifurcaciones, y los revisé con Desarrollo para que cada escenario fuera fácil de entender y de encontrar.

![Documentación de diseño](/images/proyectos/racional-referidos/documentacion-flujos.jpg "Ejemplo de la documentación en Figma: una sección con sus condiciones y la pantalla que corresponde a cada caso")

:::titulo 05. Quien invita
Compartir el código y seguir el avance de los referidos
:::

Para los usuarios existentes, diseñamos tres momentos: descubrir que pueden invitar, compartir su invitación y seguir el estado de sus referidos.

![Pantallas de descubrimiento, invitación y seguimiento](/images/proyectos/racional-referidos/recorrido-quien-invita.png "Descubrimiento · Invitación · Seguimiento")

El seguimiento tenía una complicación: el cambio de programa no debía dejar atrás las recompensas anteriores. Por eso diseñé una sola pantalla para ambos programas. Arriba se ve un resumen con el total ganado, y cada recompensa queda registrada por separado, así que el historial del programa anterior se mantiene. Quienes se registraron pero todavía no invierten aparecen como pendientes.

:::anotada /images/proyectos/racional-referidos/mis-referidos-pantalla.png | Pantalla Mis referidos con anotaciones
izq 16.3 18.4 | Resumen del programa
der 74.1 40.8 | Recompensa obtenida
der 54.8 60.5 | Referido pendiente
:::

:::titulo 06. Validación
El programa se entendía, pero costaba encontrar dónde compartir el código
:::

Antes de cerrar el diseño, hicimos pruebas de usabilidad para ver si el programa se entendía y si las tareas principales eran fáciles de hacer.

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

Vimos que muchas personas no entraban al programa desde el ícono de regalo de la navegación superior de Inicio, sino que lo buscaban en Mi cuenta. Por eso, antes del lanzamiento agregamos ahí un botón grande para invitar y un banner que invitaba a referir mientras duró la campaña.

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
Casi 4 veces más cuentas invirtiendo en los primeros días del lanzamiento
:::

El programa se lanzó en diciembre de 2026. Aunque lleva pocos días, las primeras señales son claras. Las cuentas que hicieron su primer depósito con dinero propio gracias a referidos fueron casi 4 veces más que en el mismo período de los meses anteriores, quienes entraron con un código se multiplicaron por 2,4 y la cantidad de personas compartiendo su código se duplicó.

::::columnas 3
:::tarjeta dato
#### ×4

Más cuentas que invirtieron por primera vez gracias a un referido
:::
:::tarjeta dato
#### ×2,4

Más registros con código de referido
:::
:::tarjeta dato
#### ×2

Más personas compartiendo su código
:::
::::

Como son resultados iniciales, con Growth seguimos midiendo el recorrido completo, desde la invitación hasta el comportamiento de inversión posterior, para entender en qué punto se caen los usuarios.

### Una oportunidad de mejora

Si pudiera cambiar algo, exploraría otra forma de entrar al programa para quienes ya invitaron a alguien. Hoy, al tocar el ícono de regalo siempre llegas a la pantalla para invitar, y para ver a tus referidos y lo que ganaste tienes que entrar a otra pantalla más. Mi idea es que, si ya invitaste, lo primero que veas sea tu historial, y que la opción de invitar quede a un toque.

![Experiencia actual y propuesta por explorar](/videos/proyectos/racional-referidos/oportunidad-de-mejora.mp4 "Experiencia actual y propuesta por explorar")

Se la propuse al equipo y decidimos esperar a tener más datos de uso antes de hacer cambios.

### Lo que me dejó este proyecto

Este primer proyecto me permitió entender cómo se relacionaban el onboarding, las restricciones de inversión y las necesidades del negocio. Trabajar cerca de Growth y Desarrollo fue clave para incorporar esas perspectivas a mis decisiones.

El proyecto comenzó con una propuesta de premiación y terminó convirtiéndose en una experiencia que acompaña a los usuarios desde su llegada a Racional hasta su primera inversión.

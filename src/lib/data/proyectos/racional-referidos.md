<!--
  CÓMO EDITAR ESTE ARCHIVO
  - Texto en Markdown normal: ## para secciones (arman el índice de la derecha).
  - Cada "PENDIENTE" marca un hueco para una imagen, video o dato. Cuando lo tengas,
    borra el comentario y reemplaza el placeholder por:
      ![texto alternativo](/images/proyectos/racional-referidos/archivo.png "Caption")
    (sube el archivo a static/images/proyectos/racional-referidos/)
  - Videos: MP4 en static/videos/proyectos/racional-referidos/, misma sintaxis (ver AGENTS.md).
  - Esquemas: bloque :::flujo (cada lista es una fila, ↓ separa filas, **negrita** = paso destacado).
-->

<!-- PENDIENTE · Portada: interfaces finales y momento de premiación. -->

![Portada del proyecto](placeholder "Interfaces finales y momento de premiación")

## 01. Contexto

Racional es una plataforma de inversiones cuyo programa de referidos es uno de sus principales canales de adquisición de nuevos usuarios.

Cuando me incorporé al equipo en febrero de 2026, la renovación del programa llevaba cerca de dos años pendiente de priorización. Con Racional 2.0 se retomó la iniciativa y fue el primer proyecto de diseño a mi cargo.

### Una nueva modalidad de recompensas

::::columnas 2
:::tarjeta
<small>Programa anterior</small>

**Dinero para invertir**

El referido recibía dinero y debía decidir cómo invertirlo.
:::
:::tarjeta
<small>Nuevo programa</small>

**Una acción al azar**

Tanto quien invita como quien es invitado pueden ganar una acción.
:::
::::

Con este cambio buscábamos:

:::item user-plus
Aumentar la adquisición de nuevos usuarios.
:::

:::item user-check
Incentivar la finalización del onboarding.
:::

:::item trending-up
Facilitar la primera experiencia de inversión.
:::

### Validando la nueva propuesta

Junto al equipo de Growth, conversamos con 20 personas en la calle para entender qué preferían recibir: dinero para invertir o una acción al azar.

:::tarjeta
<small>Principal hallazgo</small>

**Muchas personas no sabían en qué invertir.**

La mayoría prefería recibir directamente una acción, ya que les permitía comenzar a invertir sin tener que tomar esa decisión.
:::

Esto reforzó la propuesta inicial: el premio podía ser también una forma de acercar a las personas al mundo de las inversiones.

## 02. Generar emoción sin perder seriedad

La propuesta inicial era revelar el premio mediante una ruleta, cuyos prototipos ya existían cuando llegué.

Durante mis primeras semanas presentamos un video de la propuesta a usuarios de Racional mediante una encuesta.

![Propuesta inicial: la ruleta](/videos/proyectos/racional-referidos/ruleta-blanco-negro.mp4 "Video del prototipo utilizado en la investigación")

Entre las respuestas se repetían comparaciones con Temu y casinos online, asociaciones que no eran coherentes con la seriedad y confianza que buscábamos transmitir.

Decidimos descartar la ruleta, pero conservar la expectativa de descubrir el premio.

### Explorando otras formas de revelar el premio

Exploré distintas animaciones en Figma Make, probando transiciones, ritmos y tiempos de espera.

![Exploraciones de movimiento](/videos/proyectos/racional-referidos/exploraciones-movimiento.mp4 "Distintas exploraciones de movimiento realizadas en Figma Make")

Durante la búsqueda encontré una referencia que me recordó a la animación de depósito de Racional. Adapté esa lógica visual para que los anillos emergieran desde el centro.

::::columnas 2
:::figura
![Animación existente](/images/proyectos/racional-referidos/animacion-existente-anillos.png)

**Animación existente**

Anillos que emergen desde la parte inferior.
:::
:::figura
![Nueva exploración](/images/proyectos/racional-referidos/nueva-exploracion-anillos.png)

**Nueva exploración**

Anillos desde el centro con un ritmo más pausado antes de revelar el premio.
:::
::::

La animación conservaba el ritmo de la ruleta: comenzaba rápido y luego desaceleraba antes de revelar el premio, con una ejecución más sencilla y consistente con el producto.

![Animación final](/videos/proyectos/racional-referidos/animacion-final-premio.mp4 "Video de la experiencia de premiación implementada")

## 03. ¿Cuándo debería el usuario descubrir su premio?

Queríamos incentivar a los nuevos usuarios a completar el onboarding, que en Racional requiere verificar la identidad, entregar información personal y firmar un contrato.

La propuesta inicial era revelar el premio al comenzar la creación de la cuenta.

:::flujo
Flujo inicial propuesto

- Ingresar código al crear la cuenta
- **Descubrir premio**
- Completar cuenta
- Depositar y canjear

El premio funcionaría como incentivo para continuar el onboarding.
:::

Avanzamos con los flujos y, cuando creíamos que la propuesta estaba casi lista, identifiqué un problema: todavía no podíamos confirmar que se tratara de una persona única. Alguien podría crear distintas cuentas para intentar obtener un premio mayor.

Tuvimos que replantear parte del trabajo sin perder el incentivo para completar el onboarding.

Separamos dos momentos: comunicar que había un premio y revelar cuál era una vez verificada la identidad.

:::flujo
Flujo replanteado

- Ingresar código
- **Premio pendiente**
- Verificar identidad
- **Descubrir premio**
- Depositar y canjear

Flujo conceptual simplificado: mantener la motivación y revelar el premio una vez validada la identidad.
:::

## 04. Un programa que se adapta al usuario

No todos los usuarios llegan mediante una invitación ni completan el onboarding en una sesión. Pueden pausarlo, explorar la aplicación o terminarlo sin depositar. Queríamos que pudieran ingresar un código mientras siguieran siendo elegibles.

### Entendiendo los estados de una cuenta

:::flujo
Proceso de creación de cuenta

- Correo y teléfono
- Verificación de identidad
- Datos legales
- Firma de contrato

↓

- Explorar la aplicación · Posibilidad de pausar el onboarding

↓

- **Ingresar código de referido, según elegibilidad de la cuenta**

Esquema simplificado de cómo el programa convive con la creación de una cuenta.
:::

Con Growth y Desarrollo, mapeé los estados de la cuenta, los puntos de entrada y las condiciones para revelar o canjear el premio.

::::columnas 2
:::figura
![Modal de código](/images/proyectos/racional-referidos/modal-codigo.png)

**Durante la creación de la cuenta**

Puede ingresar su código desde el primer paso y conocer los requisitos para descubrir y canjear el premio.
:::
:::figura
![Cuenta incompleta](/images/proyectos/racional-referidos/cuenta-incompleta.png)

**Con una cuenta incompleta**

Puede ingresar el código y consultar qué pasos le faltan para acceder al premio.
:::
:::figura
![Revelación del premio](/images/proyectos/racional-referidos/revelacion-premio.png)

**Con su identidad verificada**

Si sigue siendo elegible, puede ingresar el código y descubrir su premio de inmediato.
:::
:::figura
![Recordatorio de premio](/images/proyectos/racional-referidos/recordatorio-premio.png)

**Con un premio pendiente de canje**

Los recordatorios en la aplicación permiten retomar el canje si todavía no ha depositado.
:::
::::

### Documentar una experiencia con múltiples caminos

Los recorridos compartían pantallas, decisiones y estados, por lo que documenté las propuestas en Figma como diagramas de flujo, con condiciones y bifurcaciones.

Revisé la documentación con Desarrollo para asegurar que los distintos escenarios fueran comprensibles y fáciles de encontrar.

![Documentación de diseño](/images/proyectos/racional-referidos/documentacion-flujos.jpg "Vista general de los flujos originales en Figma")

## 05. La experiencia de quien invita

Para los usuarios existentes, diseñamos accesos al programa, formas de compartir una invitación y una experiencia de seguimiento de sus referidos.

::::columnas 3
:::figura
![Descubrimiento](/images/proyectos/racional-referidos/descubrimiento.png)

**Descubrimiento**

Accesos y comunicaciones dentro de la aplicación.
:::
:::figura
![Invitación](/images/proyectos/racional-referidos/invitacion.png)

**Invitación**

Premios disponibles y formas de compartir.
:::
:::figura
![Seguimiento](/images/proyectos/racional-referidos/seguimiento.png)

**Seguimiento**

Estado de los referidos y recompensas obtenidas.
:::
::::

Los puntos de contacto contemplaban tanto a quienes ya eran elegibles al lanzamiento como a quienes lo serían después.

### Un historial para ambos programas

El cambio de programa no debía dejar atrás las recompensas anteriores. Diseñé una pantalla de seguimiento con una estructura común para ambos programas.

![Mis referidos](/images/proyectos/racional-referidos/mis-referidos.png)

:::item users
**Resumen del programa**

<small>Personas invitadas, personas que han depositado y total de recompensas obtenidas.</small>
:::

:::item gift
**Recompensas obtenidas**

<small>Cada recompensa se registra individualmente, permitiendo conservar el historial de ambos programas.</small>
:::

:::item user-plus
**Referidos pendientes**

<small>Permite identificar a las personas que se han registrado, pero todavía no han realizado su primera inversión.</small>
:::

## 06. Validando la propuesta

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
**Solo 6 de cada 10 encontraron fácilmente dónde ingresar el código desde Inicio.**

<small>57 % · 185 respuestas</small>
:::

<small>Porcentaje de personas que respondió 4 o 5 en una escala de 1 a 5. Cada pregunta tuvo su propio número de respuestas.</small>

Vimos que muchas personas no entraban al programa desde el ícono de regalo de la navegación superior de Inicio, sino que lo buscaban en Mi cuenta. Por eso, antes del lanzamiento agregamos ahí un botón grande para invitar y un banner que invitaba a referir mientras duró la campaña.

Con estos ajustes, quedamos listos para el lanzamiento.

![Ajustes previos al lanzamiento](/images/proyectos/racional-referidos/ajustes-mi-cuenta.png "Mi cuenta después de los ajustes: acceso destacado para invitar y banner de la campaña.")

## 07. La experiencia final

### Invitar a un amigo

![Recorrido de pantallas para invitar a un amigo](/images/proyectos/racional-referidos/recorrido-invitar.png "Recorrido de pantallas")

![Invitar a un amigo](/videos/proyectos/racional-referidos/invitar-a-un-amigo.mp4 "Experiencia completa")

### Ingresar un código con la cuenta ya creada

![Recorrido de pantallas para ingresar un código con la cuenta creada](/images/proyectos/racional-referidos/recorrido-codigo-cuenta-creada.png "Recorrido de pantallas")

![Ingresar un código con la cuenta ya creada](/videos/proyectos/racional-referidos/codigo-cuenta-creada.mp4 "Experiencia completa")

### Ingresar un código durante el onboarding

<!-- PENDIENTE · Imagen con el recorrido de pantallas y video de la experiencia completa (MP4). -->

![Recorrido de pantallas para ingresar un código durante el onboarding](placeholder "Recorrido de pantallas")

![Ingresar un código durante el onboarding · video](placeholder "Experiencia completa")

## 08. Lanzamiento y próximos pasos

El programa se lanzó en diciembre de 2026. Aún no contamos con datos suficientes para evaluar su impacto.

Con Growth definimos el seguimiento de los siguientes comportamientos:

::::columnas 2
:::tarjeta user-plus
**Adquisición**

<small>Invitaciones y nuevos registros provenientes del programa.</small>
:::
:::tarjeta user-check
**Conversión del onboarding**

<small>Finalización de la creación de cuenta por parte de los referidos.</small>
:::
:::tarjeta wallet
**Activación y comportamiento**

<small>Primer depósito, canje del premio y comportamiento de inversión posterior.</small>
:::
:::tarjeta mouse-pointer-click
**Interacción**

<small>Navegación, accesos y uso de las distintas funcionalidades del programa.</small>
:::
::::

### Una oportunidad de mejora

Si pudiera cambiar algo, exploraría otra forma de entrar al programa para quienes ya invitaron a alguien. Hoy, al tocar el ícono de regalo siempre llegas a la pantalla para invitar, y para ver a tus referidos y lo que ganaste tienes que entrar a otra pantalla más. Mi idea es que, si ya invitaste, lo primero que veas sea tu historial, y que la opción de invitar quede a un toque.

![Experiencia actual y propuesta por explorar](/videos/proyectos/racional-referidos/oportunidad-de-mejora.mp4 "Experiencia actual y propuesta por explorar")

Se la propuse al equipo y decidimos esperar a tener datos de uso antes de hacer cambios.

### Lo que me dejó este proyecto

Este primer proyecto me permitió entender cómo se relacionaban el onboarding, las restricciones de inversión y las necesidades del negocio. Trabajar cerca de Growth y Desarrollo fue clave para incorporar esas perspectivas a mis decisiones.

El proyecto comenzó con una propuesta de premiación y terminó convirtiéndose en una experiencia que acompaña a los usuarios desde su llegada a Racional hasta su primera inversión.

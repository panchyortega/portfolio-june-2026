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

## 01. Mi primer proyecto en Racional

Racional permite invertir en acciones de Estados Unidos y en portafolios en Chile. Su programa de referidos es uno de sus principales canales de adquisición.

Cuando me incorporé en febrero de 2026, la renovación del programa llevaba cerca de dos años pendiente de priorización. Con Racional 2.0 se retomó la iniciativa y fue el primer proyecto de diseño a mi cargo.

Ya existían investigaciones y una propuesta de negocio. Mi desafío era integrarla al producto.

### Una nueva forma de recompensar

::::columnas 2
:::tarjeta wallet
**Programa anterior: dinero para invertir**

<small>El nuevo usuario recibía dinero y debía decidir cómo invertirlo. Quien invitaba recibía recompensas asociadas a las inversiones de su referido.</small>
:::
:::tarjeta gift
**Nuevo programa: una acción como premio**

<small>El nuevo usuario descubre qué acción ha ganado y puede canjearla al realizar su primer depósito. Quien invita también recibe un premio cuando su referido cumple las condiciones del programa.</small>
:::
::::

Con esta nueva modalidad, buscábamos potenciar tres aspectos:

::::columnas 3
:::tarjeta user-plus
**Adquisición**

<small>Incentivar a los usuarios existentes a invitar a más personas.</small>
:::
:::tarjeta user-check
**Activación**

<small>Motivar a los nuevos usuarios a completar la creación de su cuenta y realizar su primer depósito.</small>
:::
:::tarjeta trending-up
**Primera experiencia de inversión**

<small>Facilitar el acercamiento a las inversiones de quienes todavía no saben cómo empezar.</small>
:::
::::

## 02. Una recompensa que también fuera una primera inversión

Junto a Growth, conversamos con 20 personas en la calle para entender qué preferían recibir: dinero para invertir o una acción al azar.

La mayoría prefería recibir una acción. Muchas personas manifestaban no saber en qué invertir, por lo que entregarles una primera inversión sin tener que elegirla reforzaba el valor de la propuesta.

## 03. Generar emoción sin perder seriedad

La propuesta inicial era revelar el premio mediante una ruleta, cuyos prototipos ya existían cuando llegué.

Durante mis primeras semanas presentamos un video de la propuesta a usuarios de Racional mediante una encuesta.

<!-- PENDIENTE · Video del prototipo de la ruleta usado en la investigación (MP4). -->

![Propuesta inicial: la ruleta · video](placeholder "Video del prototipo utilizado en la investigación")

Entre las respuestas se repetían comparaciones con Temu y casinos online, asociaciones que no eran coherentes con la seriedad y confianza que buscábamos transmitir.

Decidimos descartar la ruleta, pero conservar la expectativa de descubrir el premio.

### Explorando otras formas de revelar el premio

Exploré distintas animaciones en Figma Make, probando transiciones, ritmos y tiempos de espera.

<!-- PENDIENTE · Un solo video con las exploraciones de movimiento hechas en Figma Make (MP4). -->

![Exploraciones de movimiento · video](placeholder "Distintas exploraciones de movimiento realizadas en Figma Make")

Durante la búsqueda encontré una referencia que me recordó a la animación de depósito de Racional. Adapté esa lógica visual para que los anillos emergieran desde el centro.

<!-- PENDIENTE · Animación existente (depósito) y nueva exploración (anillos desde el centro). -->

::::columnas 2
:::figura
![Animación existente](placeholder "4/3")

**Animación existente**

Anillos que emergen desde la parte inferior.
:::
:::figura
![Nueva exploración](placeholder "4/3")

**Nueva exploración**

Anillos desde el centro con un ritmo más pausado antes de revelar el premio.
:::
::::

La animación conservaba el ritmo de la ruleta: comenzaba rápido y luego desaceleraba antes de revelar el premio, con una ejecución más sencilla y consistente con el producto.

<!-- PENDIENTE · Video de la animación final implementada (MP4). -->

![Animación final · video](placeholder "Video de la experiencia de premiación implementada")

## 04. ¿Cuándo debería el usuario descubrir su premio?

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

## 05. Un programa que se adapta al usuario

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

<!-- PENDIENTE · Pantallas de cada estado: modal de código, cuenta incompleta, revelación del premio y recordatorio. -->

::::columnas 2
:::tarjeta
![Modal de código](placeholder "4/5")

**Durante la creación de la cuenta**

<small>Puede ingresar su código desde el primer paso y conocer los requisitos para descubrir y canjear el premio.</small>
:::
:::tarjeta
![Cuenta incompleta](placeholder "4/5")

**Con una cuenta incompleta**

<small>Puede ingresar el código y consultar qué pasos le faltan para acceder al premio.</small>
:::
:::tarjeta
![Revelación del premio](placeholder "4/5")

**Con su identidad verificada**

<small>Si sigue siendo elegible, puede ingresar el código y descubrir su premio de inmediato.</small>
:::
:::tarjeta
![Recordatorio de premio](placeholder "4/5")

**Con un premio pendiente de canje**

<small>Los recordatorios en la aplicación permiten retomar el canje si todavía no ha depositado.</small>
:::
::::

### Documentar una experiencia con múltiples caminos

Los recorridos compartían pantallas, decisiones y estados, por lo que documenté las propuestas en Figma como diagramas de flujo, con condiciones y bifurcaciones.

Revisé la documentación con Desarrollo para asegurar que los distintos escenarios fueran comprensibles y fáciles de encontrar.

<!-- PENDIENTE · Vista general de los flujos en Figma y detalle de una ramificación. -->

![Documentación de diseño](placeholder "Vista general de los flujos originales en Figma")

![Detalle de una ramificación](placeholder "Ejemplo de cómo se documentaron las condiciones y pantallas")

## 06. La experiencia de quien invita

Para los usuarios existentes, diseñamos accesos al programa, formas de compartir una invitación y una experiencia de seguimiento de sus referidos.

<!-- PENDIENTE · Pantallas de descubrimiento, invitación y seguimiento. -->

::::columnas 3
:::figura
![Descubrimiento](placeholder "4/5")

**Descubrimiento**

Accesos y comunicaciones dentro de la aplicación.
:::
:::figura
![Invitación](placeholder "4/5")

**Invitación**

Premios disponibles y formas de compartir.
:::
:::figura
![Seguimiento](placeholder "4/5")

**Seguimiento**

Estado de los referidos y recompensas obtenidas.
:::
::::

Los puntos de contacto contemplaban tanto a quienes ya eran elegibles al lanzamiento como a quienes lo serían después.

### Un historial para ambos programas

El cambio de programa no debía dejar atrás las recompensas anteriores. Diseñé una pantalla de seguimiento con una estructura común para ambos programas.

<!-- PENDIENTE · Pantalla "Mis referidos". -->

![Mis referidos](placeholder "4/5")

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

## 07. Validando la propuesta

Antes de finalizar el diseño, realizamos pruebas de usabilidad para evaluar la comprensión del programa y la facilidad percibida de sus principales tareas.

:::tarjeta
**81% · Comprensión general del programa**

<small>Calificó la claridad del programa con 4 o 5 de 5. Promedio 4,3 / 5 · 437 respuestas.</small>
:::

::::columnas 2
:::tarjeta
**57% · Encontrar dónde ingresar el código desde Inicio**

<small>Calificó la facilidad de encontrar el acceso con 4 o 5 de 5. Promedio 3,6 / 5 · 185 respuestas.</small>
:::
:::tarjeta
**70% · Comprensión de los requisitos del premio**

<small>Calificó la claridad de los pasos para obtener el premio con 4 o 5 de 5. Promedio 4,0 / 5 · 184 respuestas.</small>
:::
:::tarjeta
**70% · Encontrar referidos y ganancias**

<small>Calificó la facilidad de encontrar esta información con 4 o 5 de 5. Promedio 3,9 / 5 · 151 respuestas.</small>
:::
:::tarjeta
**81% · Identificar acciones pendientes de un referido**

<small>Calificó la facilidad de identificar que su amigo aún debía completar una acción con 4 o 5 de 5. Promedio 4,3 / 5 · 154 respuestas.</small>
:::
::::

<small>Porcentajes de respuestas 4 y 5 sobre 5, redondeados. Cada pregunta tiene su propia base. Resultados de percepción, no tasas de éxito.</small>

El programa y los estados de los referidos se comprendían bien. La principal dificultad fue encontrar dónde ingresar un código desde Inicio; también había margen para aclarar los requisitos del premio y facilitar el acceso al historial.

Incorporamos ajustes antes del lanzamiento, sin una nueva ronda de pruebas sobre la versión definitiva.

<!-- PENDIENTE · Ejemplos de las observaciones y cambios realizados después de las pruebas. -->

![Ajustes previos al lanzamiento](placeholder "Ejemplos de las observaciones y cambios realizados después de las pruebas")

## 08. La experiencia final

### Invitar a un amigo

<!-- PENDIENTE · Imagen con el recorrido de pantallas y video de la experiencia completa (MP4). -->

![Recorrido de pantallas para invitar a un amigo](placeholder "Recorrido de pantallas")

![Invitar a un amigo · video](placeholder "Experiencia completa")

### Ingresar un código con la cuenta ya creada

<!-- PENDIENTE · Imagen con el recorrido de pantallas y video de la experiencia completa (MP4). -->

![Recorrido de pantallas para ingresar un código con la cuenta creada](placeholder "Recorrido de pantallas")

![Ingresar un código con la cuenta ya creada · video](placeholder "Experiencia completa")

### Ingresar un código durante el onboarding

<!-- PENDIENTE · Imagen con el recorrido de pantallas y video de la experiencia completa (MP4). -->

![Recorrido de pantallas para ingresar un código durante el onboarding](placeholder "Recorrido de pantallas")

![Ingresar un código durante el onboarding · video](placeholder "Experiencia completa")

## 09. Lanzamiento y próximos pasos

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

Me gustaría explorar un acceso al programa que priorice el historial para quienes ya han invitado a otras personas, en lugar de llevarlos siempre a la pantalla de invitación.

<!-- PENDIENTE · Un solo video que muestre la experiencia actual y la propuesta por explorar (MP4). -->

![Experiencia actual y propuesta por explorar · video](placeholder "Experiencia actual y propuesta por explorar")

Compartí esta idea con el equipo y acordamos esperar datos de uso antes de introducir cambios.

### Lo que me dejó este proyecto

Este primer proyecto me permitió entender cómo se relacionaban el onboarding, las restricciones de inversión y las necesidades del negocio. Trabajar cerca de Growth y Desarrollo fue clave para incorporar esas perspectivas a mis decisiones.

El proyecto comenzó con una propuesta de premiación y terminó convirtiéndose en una experiencia que acompaña a los usuarios desde su llegada a Racional hasta su primera inversión.

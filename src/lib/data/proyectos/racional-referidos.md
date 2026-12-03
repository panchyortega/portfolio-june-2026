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

Racional es una plataforma de inversiones que permite a las personas invertir en acciones de Estados Unidos y en portafolios de inversión en Chile. Uno de sus principales canales de adquisición de nuevos usuarios es su programa de referidos.

Cuando me incorporé al equipo en febrero de 2026, la renovación de este programa era una iniciativa que llevaba cerca de dos años pendiente de priorización. Con el desarrollo de Racional 2.0, surgió la oportunidad de retomarla y fue el primer proyecto de diseño que quedó a mi cargo.

Ya existían investigaciones previas, documentación y una propuesta de negocio. El desafío era transformar esa propuesta en una experiencia que se integrara al producto.

### Una nueva forma de recompensar

El programa anterior entregaba dinero para invertir al nuevo usuario y recompensaba a quien lo había invitado en función de las inversiones de su referido.

La nueva propuesta buscaba que ambas personas pudieran recibir un premio aleatorio, más atractivo y fácil de entender.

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

Una de las primeras cosas que buscamos validar junto al equipo de Growth fue cómo las personas percibían recibir una acción al azar en lugar de dinero para invertir.

Conversamos con 20 personas en la calle, les presentamos ambas posibilidades y les preguntamos qué harían si recibieran alguno de estos premios.

La preferencia por recibir directamente una acción estuvo acompañada de un hallazgo interesante: muchas personas manifestaban no saber en qué invertir.

::::columnas 2
:::tarjeta wallet
**Recibir dinero**

<small>Implica buscar información, evaluar alternativas y decidir en qué invertir.</small>
:::
:::tarjeta chart-line
**Recibir una acción**

<small>Permite tener una primera inversión sin necesidad de elegirla y observar cómo evoluciona en el tiempo.</small>
:::
::::

Entregar directamente una acción no solo hacía más atractivo el programa, sino que también eliminaba una de las primeras decisiones a las que se enfrenta alguien que recién comienza a invertir.

Este hallazgo reforzó la propuesta inicial y nos permitió avanzar con mayor claridad sobre el valor que podía ofrecer el programa a los nuevos usuarios.

## 03. Generar emoción sin perder seriedad

La idea inicial era que los usuarios descubrieran su premio girando una ruleta. Era una interacción conocida, fácil de entender y que permitía generar expectativa sobre la recompensa.

Cuando llegué a Racional, ya existían prototipos de esta experiencia. Durante mis primeras semanas, realizamos una encuesta en la que presentamos un video de la propuesta a usuarios de la aplicación para conocer su percepción.

<!-- PENDIENTE · Video del prototipo de la ruleta usado en la investigación (MP4). -->

![Propuesta inicial: la ruleta · video](placeholder "Video del prototipo utilizado en la investigación")

Sin embargo, entre las respuestas se repetían comparaciones con plataformas de comercio electrónico como Temu y con casinos online.

Aunque queríamos generar entusiasmo alrededor del premio, estas asociaciones no eran coherentes con la seriedad y confianza que buscábamos transmitir como plataforma de inversiones.

Decidimos descartar la ruleta, pero conservar aquello que hacía interesante la interacción: la expectativa de descubrir qué premio habías ganado.

### Explorando otras formas de revelar el premio

Utilicé Figma Make para explorar distintas animaciones y probar cómo se sentían sus transiciones, ritmos y tiempos de espera.

<!-- PENDIENTE · Un solo video con las exploraciones de movimiento hechas en Figma Make (MP4). -->

![Exploraciones de movimiento · video](placeholder "Distintas exploraciones de movimiento realizadas en Figma Make")

Durante esta búsqueda encontré una referencia que me recordó a una animación que ya utilizábamos en Racional al realizar un depósito.

Esta utilizaba anillos que aparecían desde la parte inferior de la pantalla. Trabajé sobre una lógica visual similar, esta vez haciendo que los anillos aparecieran desde el centro y ajustando los tiempos de la animación para generar expectativa antes de revelar el premio.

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

La solución mantenía parte del ritmo de una ruleta, comenzando con movimientos rápidos que luego disminuían su velocidad, pero con una ejecución visual más sencilla y consistente con el resto del producto.

<!-- PENDIENTE · Video de la animación final implementada (MP4). -->

![Animación final · video](placeholder "Video de la experiencia de premiación implementada")

## 04. ¿Cuándo debería el usuario descubrir su premio?

Uno de los objetivos del programa era incentivar a las personas a completar su onboarding. En una aplicación financiera, este proceso requiere pasos adicionales, como verificar la identidad, entregar información personal y firmar un contrato.

Inicialmente, planteamos revelar el premio al comienzo de la creación de la cuenta, de manera que el usuario tuviera una motivación adicional para completar el proceso.

:::flujo
Flujo inicial propuesto

- Ingresar código al crear la cuenta
- **Descubrir premio**
- Completar cuenta
- Depositar y canjear

El premio funcionaría como incentivo para continuar el onboarding.
:::

Avanzamos en el diseño de los flujos bajo esta lógica y, cuando creíamos que la propuesta estaba casi lista, identifiqué un problema: en ese momento todavía no podíamos confirmar que el usuario correspondiera a una persona única. Esto abría la posibilidad de que alguien intentara obtener un premio de mayor valor creando distintas cuentas.

Tuvimos que replantear parte de lo que ya habíamos diseñado. Necesitábamos mantener el incentivo sin comprometer el funcionamiento del programa.

La solución fue separar dos momentos que hasta entonces ocurrían juntos: comunicarle al usuario que tenía un premio y revelarle cuál era.

:::flujo
Flujo replanteado

- Ingresar código
- **Premio pendiente**
- Verificar identidad
- **Descubrir premio**
- Depositar y canjear

Flujo conceptual simplificado: mantener la motivación y revelar el premio una vez validada la identidad.
:::

Así, el usuario podía saber desde el comienzo que tenía una recompensa esperándolo, pero solo descubrirla cuando su identidad estuviera verificada y accediera a la experiencia correspondiente.

Este cambio nos llevó a revisar cómo se relacionaba el programa con los distintos estados de creación de una cuenta.

## 05. Un programa que se adapta al usuario

No todas las personas llegan a Racional a través de una invitación ni completan su onboarding en una sola sesión.

Un usuario puede comenzar a crear su cuenta, abandonar el proceso, explorar la aplicación y retomarlo posteriormente. También puede haber terminado de crear su cuenta y todavía no haber realizado su primer depósito.

Queríamos que estas personas pudieran acceder al programa de referidos independientemente de cómo hubieran llegado a la aplicación, siempre que cumplieran las condiciones de elegibilidad.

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

Trabajé junto a los equipos de Growth y Desarrollo para entender las dependencias entre estos estados, identificar los distintos puntos de entrada al programa y definir qué debía ocurrir en cada uno.

A partir de este trabajo, diseñé experiencias que se adaptaban a la situación del usuario.

<!-- PENDIENTE · Pantallas de cada estado: modal de código, cuenta incompleta, revelación del premio y recordatorio. -->

::::columnas 2
:::tarjeta
![Modal de código](placeholder "4/5")

**Durante la creación de la cuenta**

<small>El usuario puede ingresar su código desde el primer paso del onboarding. Le informamos que tiene un premio y qué necesita hacer para descubrirlo y canjearlo.</small>
:::
:::tarjeta
![Cuenta incompleta](placeholder "4/5")

**Con una cuenta incompleta**

<small>Si el usuario explora la aplicación antes de verificar su identidad, puede ingresar su código y consultar los pasos que le faltan para acceder al premio.</small>
:::
:::tarjeta
![Revelación del premio](placeholder "4/5")

**Con su identidad verificada**

<small>Si todavía es elegible para el programa, puede ingresar un código y descubrir su premio inmediatamente, sin tener que volver a recorrer el onboarding.</small>
:::
:::tarjeta
![Recordatorio de premio](placeholder "4/5")

**Con un premio pendiente de canje**

<small>Si el usuario ya conoce su premio, pero todavía no ha depositado, incorporamos recordatorios en distintos puntos de la aplicación para que pueda retomar el proceso.</small>
:::
::::

### Adaptando la recompensa a las restricciones del producto

También existían usuarios que, debido a restricciones del broker, no podían invertir en acciones de Estados Unidos.

Para mantenerlos dentro del programa, contemplamos una recompensa alternativa que pudieran utilizar en Portafolios, el producto de inversiones de Racional en Chile.

Aprovechamos este momento para explicarles por qué su premio era diferente, evitando que la experiencia contradijera lo que les habíamos comunicado inicialmente.

### Documentar una experiencia con múltiples caminos

A medida que avanzaba el proyecto, los flujos dejaron de ser recorridos lineales y comenzaron a compartir pantallas, decisiones y estados.

Para facilitar su implementación, documenté las propuestas en Figma utilizando un lenguaje similar al de los diagramas de flujo, incorporando condiciones, bifurcaciones y conexiones entre pantallas.

Fui revisando esta documentación con los desarrolladores para asegurarme de que pudieran entender los distintos escenarios y encontrar fácilmente la información que necesitaban.

<!-- PENDIENTE · Vista general de los flujos en Figma y detalle de una ramificación. -->

![Documentación de diseño](placeholder "Vista general de los flujos originales en Figma")

![Detalle de una ramificación](placeholder "Ejemplo de cómo se documentaron las condiciones y pantallas")

## 06. La experiencia de quien invita

La otra parte del programa estaba dirigida a los usuarios existentes de Racional.

Además de comunicarles qué podían ganar, necesitábamos facilitar el acceso al programa, compartir una invitación y consultar qué había ocurrido con las personas que habían referido.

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

Diseñamos puntos de contacto tanto para los usuarios que ya cumplían las condiciones del programa al momento del lanzamiento como para quienes se volvieran elegibles posteriormente.

### Un historial para ambos programas

El lanzamiento del nuevo programa no significaba que los usuarios debieran perder el acceso a sus recompensas anteriores.

Diseñé una pantalla de seguimiento que permitiera consultar tanto los referidos del programa antiguo como los del nuevo, utilizando una estructura de información común.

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

Esto nos permitió mantener una única experiencia de seguimiento sin necesidad de separar los programas ni introducir nuevas distinciones que los usuarios tuvieran que aprender.

## 07. Validando la propuesta

Antes de finalizar el diseño, realizamos pruebas de usabilidad para evaluar las principales tareas del programa.

Buscábamos entender qué tan clara resultaba la propuesta para los usuarios, si podían encontrar las funcionalidades principales y si comprendían qué necesitaban hacer para obtener sus recompensas.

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

<small>Resultados de percepción declarada durante las pruebas de la propuesta previa a la versión final. Los porcentajes corresponden a las respuestas 4 y 5 combinadas, calculadas a partir de los recuentos originales y redondeadas al entero más cercano. Cada pregunta tiene su propia base de respuestas.</small>

Los resultados mostraron que el funcionamiento general del programa y los estados de los referidos se comprendían bien. La principal oportunidad de mejora estaba en encontrar dónde ingresar el código desde Inicio; también había espacio para comunicar con mayor claridad los requisitos para obtener el premio y facilitar el acceso al historial.

Incorporamos ajustes antes del lanzamiento a partir de las pruebas. No realizamos una nueva ronda de pruebas sobre la versión definitiva.

<!-- PENDIENTE · Ejemplos de las observaciones y cambios realizados después de las pruebas. -->

![Ajustes previos al lanzamiento](placeholder "Ejemplos de las observaciones y cambios realizados después de las pruebas")

## 08. La experiencia final

El nuevo programa permite invitar a otras personas, descubrir una recompensa y realizar una primera inversión a través de una experiencia integrada con los distintos estados de una cuenta en Racional.

### Invitar a un amigo

<!-- PENDIENTE · Pantallas finales: acceder al programa, compartir invitación, consultar referidos. -->

::::columnas 3
![Acceder al programa](placeholder "9/16 | Acceder al programa")

![Compartir invitación](placeholder "9/16 | Compartir invitación")

![Consultar referidos](placeholder "9/16 | Consultar referidos")
::::

### Recibir una invitación

<!-- PENDIENTE · Pantallas finales: ingresar código, descubrir el premio, depositar y canjear. -->

::::columnas 3
![Ingresar código](placeholder "9/16 | Ingresar código")

![Descubrir el premio](placeholder "9/16 | Descubrir el premio")

![Depositar y canjear](placeholder "9/16 | Depositar y canjear")
::::

<!-- PENDIENTE · Grabación del momento de descubrir el premio en producción (MP4). -->

![El momento de descubrir el premio · video](placeholder "Grabación de la experiencia en producción")

## 09. Lanzamiento y próximos pasos

El nuevo programa de referidos se lanzó en diciembre de 2026. Desde su lanzamiento, uno de los aspectos más valorados por el equipo fue el momento de descubrir el premio y su potencial como parte de la primera experiencia de un usuario en Racional.

Al momento de escribir este caso de estudio, el programa lleva pocos días en producción, por lo que todavía no contamos con datos suficientes para evaluar su impacto.

Junto al equipo de Growth, definimos el seguimiento de distintos comportamientos para entender cómo funciona el programa y dónde existen oportunidades de mejora.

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

Una de las mejoras que me gustaría explorar es adaptar la pantalla principal del programa según el comportamiento de cada usuario.

Actualmente, el acceso al programa lleva a la pantalla de invitación. Sin embargo, para alguien que ya ha referido a otras personas, consultar sus recompensas y el estado de sus referidos podría ser una tarea más relevante.

::::columnas 2
:::flujo
Experiencia actual

- Acceso al programa

↓

- **Invita a tus amigos · Pantalla principal**

↓

- Mis referidos
:::
:::flujo
Propuesta por explorar

- Acceso al programa

↓

- **Mis referidos · Para usuarios que ya han invitado**

↓

- Invita a tus amigos
:::
::::

Compartí esta oportunidad con el equipo y acordamos esperar a contar con información sobre el uso real del programa antes de introducir nuevos cambios.

## 10. Lo que me dejó este proyecto

Siendo mi primer proyecto en Racional, trabajar en el programa de referidos fue también una forma de aprender cómo funcionaba el producto.

A medida que avanzaba el diseño, fui entendiendo la relación entre el onboarding, las condiciones de inversión, las restricciones de los brokers y las distintas necesidades del negocio.

Trabajar cerca de Growth y Desarrollo me permitió incorporar estas perspectivas a mis decisiones de diseño y aprender a desenvolverme en un producto que todavía estaba conociendo.

El proyecto comenzó con una propuesta de premiación y terminó convirtiéndose en una experiencia que acompaña a los usuarios desde su llegada a Racional hasta su primera inversión.

<!--
  CÓMO EDITAR ESTE ARCHIVO
  - Texto en Markdown normal: ## para secciones (arman el índice de la derecha).
  - Cada "PENDIENTE" marca un hueco para una imagen, video o dato. Cuando lo tengas,
    borra el comentario y reemplaza el placeholder por:
      ![texto alternativo](/images/proyectos/racional-movimientos/archivo.png "Caption")
    (sube el archivo a static/images/proyectos/racional-movimientos/)
  - Videos: MP4 en static/videos/proyectos/racional-movimientos/, misma sintaxis (ver AGENTS.md).
-->

![Flujo para filtrar movimientos por rango de fechas y exportarlos en CSV](/videos/proyectos/racional-movimientos/filtros-movimientos-loop-v2.mp4)

:::titulo 01. TL;DR
Resumen
:::

Los inversionistas más activos de Racional tenían dificultades para encontrar transacciones específicas y llevar un registro de sus inversiones. Identifiqué esta oportunidad a partir de una entrevista y la contrasté con datos de tickets de soporte. Diseñé nuevos filtros y una funcionalidad de exportación, utilizando IA para explorar y probar distintas interacciones rápidamente. Tras su implementación, se espera reducir las consultas a soporte relacionadas con estas necesidades y medir el uso de los filtros y la cantidad de exportaciones mensuales.

:::titulo 02. Problema
Los usuarios más activos no tenían cómo encontrar ni exportar sus movimientos
:::

Racional es una aplicación de inversiones que permite invertir en Chile y Estados Unidos. Algunos de sus usuarios más activos realizan múltiples transacciones al día.

![Historial de movimientos antes de la mejora, con filtros por tipo de movimiento](/images/proyectos/racional-movimientos/experiencia-anterior.png "Experiencia anterior")

Durante una entrevista, un usuario mencionó la necesidad de filtrar y exportar sus movimientos. Decidí explorar una propuesta y compartirla con el equipo de soporte, que confirmó que era una necesidad conocida entre los usuarios, con entre 5 y 27 consultas semanales durante los últimos 3 meses.

### Necesidades

Registraban sus movimientos manualmente para llevar su propio registro. Estas eran las necesidades que encontré:

:::item numero-1
Los inversionistas más activos copiaban sus movimientos uno a uno para llevar su propio registro fuera de Racional.
:::

:::item numero-2
Encontrar una operación antigua obligaba a recorrer el historial completo, porque no existía una forma de filtrar por fecha.
:::

:::item numero-3
Quienes invierten en más de un producto no podían ver solo los movimientos de uno, porque todo se mezclaba en el mismo historial.
:::

Como era una iniciativa fuera del sprint, decidí incorporar estas funcionalidades sin modificar la estructura del historial ni sus flujos existentes, para llegar a una solución rápida.

:::titulo 03. Exploración
Prototipar con IA para probar múltiples propuestas rápidamente
:::

No contábamos con un selector de rangos de fechas en nuestro sistema de diseño, así que partí revisando cómo lo resuelven otras apps y luego construí prototipos funcionales con Claude para probar las interacciones antes de llevarlas a Figma.

:::figura
![Selectores de fecha de apps móviles curados en Mobbin: Lemonade, Expensify, Yahoo Finance, Klarna, Phantom, GoHenry, Hollister, Timepage, Whering, Bevel y Vivid](/images/proyectos/racional-movimientos/referencias-mobbin.png)

Referencias: algunos de los selectores de fecha que revisamos en Mobbin.
:::

:::figura
![Recorrido por las seis propuestas de selector de fechas del prototipo hecho con Claude: dos nativas de iOS, dos de Android y dos basadas en referencias](/videos/proyectos/racional-movimientos/exploraciones-selector-fechas.mp4)

Exploraciones de mediana fidelidad: propuestas de selector de fecha en un prototipo navegable hecho con Claude.
:::

El prototipo estuvo listo en un par de horas y lo probé en el celular, también con otras personas. Así aparecen detalles que en Figma no se notan, como el scroll al seleccionar o qué tan claras quedan las fechas elegidas.

### Evaluación de alternativas

Después de varias iteraciones y revisiones con el equipo de diseño, llegué a dos propuestas finalistas, las que se sentían más intuitivas al usarlas.

:::figura
![Alternativa A: hoja de filtros única con producto, tipo, estado y fecha](/videos/proyectos/racional-movimientos/alternativa-a-hoja-filtros.mp4)

**Propuesta A (elegida)**
:::

:::figura
![Alternativa B: barra de chips con una hoja por filtro y filtros aplicados como chips](/videos/proyectos/racional-movimientos/alternativa-b-barra-chips.mp4)

**Propuesta B (descartada)**
:::

La A reúne todos los filtros en una sola hoja y la B los deja a la vista, con cada filtro aplicado por separado. Aunque la B hacía más fácil quitar los que ya estaban aplicados, elegimos la A porque la pantalla se veía más limpia y tenía todos los filtros juntos, para aplicarlos de una vez.

:::titulo 04. Solución
Filtros por fecha y producto, y exportación en CSV
:::

![Filtros por producto y tipo de movimiento: se aplican en modo claro y se reinician en modo oscuro](/videos/proyectos/racional-movimientos/filtros-aplicar-reiniciar-v2.mp4 "Filtros por producto")

![Selector de fechas en mobile, en modo oscuro y claro](/videos/proyectos/racional-movimientos/selector-fechas-mobile.mp4 "Selector de fechas")

![El botón de exportar se transforma en el modal de exportación y luego en un toast de éxito](/videos/proyectos/racional-movimientos/exportar-movimientos.mp4 "Exportación de movimientos")

![Pantallas principales: rango de fechas, filtros por producto y tipo, lista filtrada y exportación](/images/proyectos/racional-movimientos/pantallas-principales.png "Pantallas principales")

:::titulo 05. Conclusiones
Mejoras pequeñas de alto impacto para los usuarios más activos
:::

No siempre es necesario desarrollar grandes funcionalidades para mejorar la experiencia de un producto. Para quienes utilizan Racional a diario, poder exportar sus movimientos significa dedicar menos tiempo a tareas manuales y repetitivas que forman parte de la gestión de sus inversiones. Simplificar estas tareas cotidianas también es una forma de cuidar la experiencia de nuestros usuarios más activos y darles razones para seguir utilizando el producto.

Una vez implementada la solución, propondría evaluar:

::::columnas 3
:::tarjeta funnel
**Adopción**

<small>Uso de los nuevos filtros y rangos personalizados.</small>
:::
:::tarjeta download
**Exportaciones**

<small>Usuarios que realizan descargas de movimientos.</small>
:::
:::tarjeta headset
**Soporte**

<small>Evolución de las consultas relacionadas con estas necesidades.</small>
:::
::::

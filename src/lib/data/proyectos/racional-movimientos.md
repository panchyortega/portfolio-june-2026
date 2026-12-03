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

## 01. Problema y oportunidad

Racional es una aplicación de inversiones que permite invertir en Chile y Estados Unidos. Algunos de sus usuarios más activos realizan múltiples transacciones al día.

![Historial de movimientos antes de la mejora, con filtros por tipo de movimiento](/images/proyectos/racional-movimientos/experiencia-anterior.png "Experiencia anterior")

Durante una entrevista, un usuario mencionó la necesidad de filtrar y exportar sus movimientos. Decidí explorar una propuesta y compartirla con el equipo de soporte, que confirmó que era una necesidad conocida entre los usuarios.

Como era una iniciativa fuera del sprint, opté por incorporar estas funcionalidades sin modificar la estructura del historial ni sus flujos existentes.

## 02. Entendiendo las necesidades

:::item table
**Organizar las inversiones fuera de Racional**

<small>Los usuarios más activos debían abrir sus transacciones individualmente y traspasar sus datos a herramientas externas para llevar sus propios registros.</small>
:::

:::item calendar-search
**Consultar movimientos antiguos**

<small>Los rangos de fechas predefinidos obligaban a recorrer manualmente el historial para encontrar transacciones específicas o verificar operaciones pasadas.</small>
:::

:::item layers
**Distinguir movimientos entre productos**

<small>Distintos productos de inversión compartían nombres de transacciones, como los depósitos, dificultando su identificación dentro del historial.</small>
:::

## 03. Exploración e iteraciones

No contábamos con un selector de rangos de fechas en nuestro sistema de diseño, así que partí revisando cómo lo resuelven otras apps y luego construí prototipos funcionales con Claude para probar las interacciones antes de llevarlas a Figma.

:::figura
![Selectores de fecha de apps móviles curados en Mobbin: Lemonade, Expensify, Yahoo Finance, Klarna, Phantom, GoHenry, Hollister, Timepage, Whering, Bevel y Vivid](/images/proyectos/racional-movimientos/referencias-mobbin.png)

**Referencias**

Algunos de los selectores de fecha que revisamos en Mobbin, en apps de finanzas, compras y productividad. Muestran distintas formas de cambiar de mes y de año, marcar un rango, deshabilitar días fuera de alcance y ubicar la confirmación: en una hoja, en un diálogo o dentro del mismo formulario.
:::

:::figura
![Recorrido por las seis propuestas de selector de fechas del prototipo hecho con Claude: dos nativas de iOS, dos de Android y dos basadas en referencias](/videos/proyectos/racional-movimientos/exploraciones-selector-fechas.mp4)

**Exploraciones**

A partir de esas referencias armé un prototipo navegable con seis propuestas, que se cambian desde el menú flotante: dos nativas de iOS (ruedas y calendario compacto), dos de Android Material 3 (rango en pantalla completa y fecha en diálogo) y dos basadas en referencias (meses en scroll con saltos de año y mes, y calendario con selector de año y mes). Cada una filtra la lista de movimientos con datos de ejemplo, así que pudimos comparar el esfuerzo de elegir un rango y no solo cómo se ve cada una.
:::

### Evaluación de alternativas

Después de varias iteraciones y revisiones con el equipo de diseño, llegué a dos propuestas finalistas.

<!-- PENDIENTE · Escribir la característica diferenciadora y el motivo por el que fue descartada. -->

:::figura
![Alternativa A: hoja de filtros única con producto, tipo, estado y fecha](/videos/proyectos/racional-movimientos/alternativa-a-hoja-filtros.mp4)

**Alternativa A**

[Característica diferenciadora y motivo por el que fue descartada.]
:::

<!-- PENDIENTE · Escribir la característica diferenciadora y el motivo por el que fue seleccionada. -->

:::figura
![Alternativa B: barra de chips con una hoja por filtro y filtros aplicados como chips](/videos/proyectos/racional-movimientos/alternativa-b-barra-chips.mp4)

**Alternativa B**

[Característica diferenciadora y motivo por el que fue seleccionada.]
:::

## 04. Solución final

![Filtros por producto y tipo de movimiento: se aplican en modo claro y se reinician en modo oscuro](/videos/proyectos/racional-movimientos/filtros-aplicar-reiniciar-v2.mp4 "Filtros por producto")

![Selector de fechas en mobile, en modo oscuro y claro](/videos/proyectos/racional-movimientos/selector-fechas-mobile.mp4 "Selector de fechas")

![El botón de exportar se transforma en el modal de exportación y luego en un toast de éxito](/videos/proyectos/racional-movimientos/exportar-movimientos.mp4 "Exportación de movimientos")

![Pantallas principales: rango de fechas, filtros por producto y tipo, lista filtrada y exportación](/images/proyectos/racional-movimientos/pantallas-principales.png "Pantallas principales")

## 05. Próximos pasos y medición del impacto

No siempre es necesario desarrollar grandes funcionalidades para mejorar la experiencia de un producto. Para quienes utilizan Racional a diario, poder exportar sus movimientos significa dedicar menos tiempo a tareas manuales y repetitivas que forman parte de la gestión de sus inversiones.

Simplificar estas tareas cotidianas también es una forma de cuidar la experiencia de nuestros usuarios más activos y darles razones para seguir utilizando el producto.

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

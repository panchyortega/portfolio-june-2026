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

Durante una entrevista, un usuario mencionó la necesidad de filtrar y exportar sus movimientos. Decidí explorar una propuesta y compartirla con el equipo de soporte, que confirmó que era una necesidad conocida entre los usuarios.

Como era una iniciativa fuera del sprint, opté por incorporar estas funcionalidades sin modificar la estructura del historial ni sus flujos existentes.

<!-- PENDIENTE · Experiencia anterior: capturas de la aplicación con anotaciones (filtros de fecha sin rangos personalizados; movimientos sin exportación ni filtros por producto). -->

![Experiencia anterior · Capturas de la aplicación con anotaciones](placeholder)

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

No contábamos con un selector de rangos de fechas en nuestro sistema de diseño. Exploré referencias en Mobbin y construí distintos prototipos funcionales con Claude para probar sus interacciones antes de llevarlos a Figma.

<!-- PENDIENTE · Referencias: colección de Mobbin. -->

![Referencias](placeholder "Referencias")

<!-- PENDIENTE · Exploración inicial: video (MP4). -->

![Exploración inicial · video](placeholder "Exploración inicial")

<!-- PENDIENTE · Prototipos funcionales hechos con Claude: video (MP4). -->

![Prototipos funcionales · video](placeholder "Prototipos funcionales")

### Evaluación de alternativas

Después de varias iteraciones y revisiones con el equipo de diseño, llegué a dos propuestas finalistas.

<!-- PENDIENTE · Prototipo A: video (MP4). -->

<!-- PENDIENTE · Escribir la característica diferenciadora y el motivo por el que fue descartada. -->

:::figura
![Prototipo A · video](placeholder)

**Alternativa A**

[Característica diferenciadora y motivo por el que fue descartada.]
:::

<!-- PENDIENTE · Prototipo B: video (MP4). -->

<!-- PENDIENTE · Escribir la característica diferenciadora y el motivo por el que fue seleccionada. -->

:::figura
![Prototipo B · video](placeholder)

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

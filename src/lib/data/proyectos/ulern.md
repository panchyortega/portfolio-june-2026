<!--
  Caso migrado desde el portafolio antiguo (Google Sites) en dic 2026.
  Imágenes en static/images/proyectos/ulern/.
-->

![Tres pantallas de Ulern: resultados de la sesión, desempeño por objetivo y exportación](/images/proyectos/ulern/portada.png)

:::titulo 01. TL;DR
Resumen
:::

Las sesiones de estudio terminaban sin entregar una sensación de logro ni orientar al estudiante sobre cómo continuar. Diseñé una experiencia de cierre que comunica los resultados de aprendizaje y propone próximos pasos personalizados, considerando fundamentos pedagógicos y objetivos de negocio. El cierre de sesión y las rutas de continuidad se encuentran en producción, y se espera que contribuyan a aumentar la tasa de finalización de sesiones y la percepción de valor del producto.

:::titulo 02. Problema
Las sesiones de estudio terminaban en un punto muerto
:::

Ulern es una app B2C de estudio con IA. Uno de sus pilares son las sesiones de estudio, una modalidad estructurada de unos 45 minutos que va de objetivos de aprendizaje y una prueba de diagnóstico a prácticas guiadas e independientes.

Aunque el flujo pedagógico estaba bien definido, el cierre no estaba diseñado como parte de la experiencia: no entregaba sensación de logro ni ayudaba a decidir qué hacer después.

:::item numero-1
**Usuarios**
<small>Terminaban sin guía ni motivación para seguir estudiando.</small>
:::

:::item numero-2
**Negocio**
<small>Sesiones abandonadas antes de completarse, con costos innecesarios de generación con IA y menor percepción de valor del plan pagado.</small>
:::

:::item numero-3
**Producto**
<small>Una experiencia incompleta que no conectaba los resultados con lo que venía después.</small>
:::

El desafío no era solo mostrar resultados, sino ordenar información y acciones sin saturar al usuario.

:::titulo 03. Contexto
Un feature dentro de un producto en evolución, no un rediseño
:::

Fui la diseñadora UX/UI encargada del feature: definición funcional, flujos, UI y documentación. No hice research primario; me basé en investigación previa del equipo, conversaciones con una especialista en educación, el análisis del flujo existente e hipótesis internas sobre el momento post-sesión.

El cierre de sesión y las rutas de continuidad están en producción; los flujos con IA y la exportación completa quedaron en desarrollo y testeo.

:::titulo 04. Decisiones
Priorizar que la sesión se complete, en vez de mostrarlo todo
:::

Partí proponiendo una pantalla post-sesión "completa", con resultados, repaso, feedback, continuidad y exportación. El volumen de información hacía inviable concentrarlo todo sin generar fricción, así que propuse y validé con el equipo estas decisiones:

- Usar la finalización de sesiones como métrica principal del feature.
- Mostrar los resultados de lo general a lo específico, conectados con los objetivos de aprendizaje.
- Personalizar las rutas de continuidad según el desempeño, en vez de ofrecer botones genéricos.
- Mantener la exportación visible como feature de alto valor, aunque se implementara por etapas.

También descarté cosas a propósito, como mostrar todas las preguntas en la pantalla final o incluir insights avanzados generados con IA en la primera versión.

![Mapa de decisiones sobre qué mostrar al cerrar una sesión](/images/proyectos/ulern/mapa-de-decisiones.png)

:::titulo 05. Flujos
Tres propuestas de flujo para el momento post-sesión
:::

![Primera propuesta de flujo del cierre de sesión](/images/proyectos/ulern/flujo-propuesta-1.png)

![Segunda propuesta de flujo del cierre de sesión](/images/proyectos/ulern/flujo-propuesta-2.png)

![Tercera propuesta de flujo del cierre de sesión, con pantallas de referencia](/images/proyectos/ulern/flujo-propuesta-3.png)

:::titulo 06. Iteraciones
De la pantalla completa a una que guía sin saturar
:::

![Primera iteración de wireframes de la pantalla de resultados](/images/proyectos/ulern/wireframes-iteracion-1.png)

![Segunda iteración de wireframes con todas las pantallas del cierre](/images/proyectos/ulern/wireframes-iteracion-2.png)

![Tercera iteración de wireframes con variantes de resultados y continuidad](/images/proyectos/ulern/wireframes-iteracion-3.png)

![Comparación entre la sesión anterior y la nueva propuesta de resultados](/images/proyectos/ulern/iteracion-diseno-1.png)

![Iteración del diseño de la pantalla de resultados con anotaciones](/images/proyectos/ulern/iteracion-diseno-2.png)

:::titulo 07. Exportación
Llevar la sesión fuera de la app en tres formatos
:::

Diseñé el flujo de exportación, una de las partes que más disfruté del proyecto. Definimos tres tipos: los resultados de la sesión para compartir en redes sociales, la sesión en formato presentación (16:9) y la sesión en formato imprimible (A4).

Investigué patrones de exportación en otras apps y los lineamientos de los sistemas operativos, y diseñé cómo debía verse cada archivo exportado. Todo el proceso quedó documentado en Notion para mantener alineado al equipo.

![Pantallas para elegir qué exportar: resultados, presentación o documento imprimible](/images/proyectos/ulern/pantallas-exportacion.png)

:::figura
![Pantalla de una práctica y de una explicación dentro de la sesión de estudio](/images/proyectos/ulern/sesion-interactiva.png)

**El estudiante pasa de una sesión de estudio interactiva…**
:::

:::figura
![Portada y páginas de la sesión exportada como documento](/images/proyectos/ulern/documento-exportado.png)

**…a un documento expositivo donde puede volver a revisar la materia**
:::

:::titulo 08. Resultado
Un cierre que da sensación de logro y una ruta clara para seguir
:::

La pantalla de cierre hace que el estudiante entienda que la sesión terminó, vea su progreso de forma clara y motivadora, reciba recomendaciones concretas según su desempeño y pueda decidir fácilmente cómo seguir estudiando.

![Pantallas finales de resultados: desempeño general, explicación del gráfico y desempeño por objetivo](/images/proyectos/ulern/pantallas-finales-1.png)

![Pantallas finales de repaso: logros, áreas de mejora, tareas para la casa y nueva sesión](/images/proyectos/ulern/pantallas-finales-2.png)

Como la versión completa todavía no está en producción, el impacto esperado es una mayor tasa de finalización de sesiones, una mejor percepción de valor del plan pagado y estudiantes más motivados y autónomos.

:::titulo 09. Aprendizajes
Decisiones de UX que equilibran pedagogía y negocio
:::

Este proyecto me permitió liderar un diseño end-to-end dentro de un equipo ágil, tomar decisiones basadas en pedagogía y negocio, diseñar flujos complejos sin perder claridad y profundizar en el diseño de exportaciones y sistemas visuales.

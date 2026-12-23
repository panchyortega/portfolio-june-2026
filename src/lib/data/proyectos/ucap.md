<!--
  Caso migrado desde el portafolio antiguo (Google Sites) en dic 2026.
  Imágenes en static/images/proyectos/ucap/.
-->

![Dashboard de Ucap en un computador y la app de Ucap en un celular](/images/proyectos/ucap/producto-web-y-mobile.png)

:::titulo 01. TL;DR
Resumen
:::

Los equipos de RRHH tenían dificultades para evaluar la efectividad de sus capacitaciones y detectar brechas de aprendizaje. Diseñé una plataforma B2B que transforma datos complejos en información útil para la toma de decisiones, trabajando directamente con perfiles técnicos y de negocio. El dashboard llegó a producción, aunque quedó pendiente su validación con empresas piloto.

:::titulo 02. Problema
RRHH invertía en capacitaciones sin saber si estaban funcionando
:::

En muchas empresas pasa lo mismo: se hacen capacitaciones, pero después es difícil responder preguntas clave como quiénes participaron de verdad, qué tan bien se entendieron los contenidos o dónde están las principales brechas de conocimiento.

La información disponible era fragmentada, tardía o basada en señales poco representativas del aprendizaje real. Eso hacía difícil detectar estancamientos y tomar decisiones a tiempo.

:::titulo 03. Ucap
Reforzar lo aprendido con microprácticas, no otro LMS
:::

Ucap es una plataforma B2B de Ulern para reforzar y medir el aprendizaje corporativo con IA. La empresa crea un programa de capacitación, cada colaborador responde microprácticas y recibe feedback, y RRHH recibe resultados que le sirven para decidir qué hacer después.

:::flujo
**El ciclo de Ucap**

- Empleador crea un programa de capacitación
- Colaborador responde preguntas y recibe feedback
- **Empleador recibe resultados accionables**

Con esos resultados, el empleador ajusta el siguiente programa y el ciclo vuelve a empezar.
:::

:::titulo 04. Mi rol
Única diseñadora en un MVP real, de la definición al handoff
:::

Fui la única diseñadora UX/UI dedicada a Ucap, con apoyo puntual de una diseñadora senior del equipo. Trabajé directamente con el CEO, el CTO y un data scientist, y participé en todo el proceso: definición del producto, benchmark, arquitectura de información, flujos, wireframes, diseño visual, documentación y handoff.

El producto se construyó sobre PrimeVue y Tailwind, así que diseñé considerando restricciones reales de implementación, reutilización y consistencia con el resto del ecosistema de Ulern.

:::titulo 05. Desafío
Un dashboard útil para RRHH sin convertirlo en una herramienta de control
:::

El dashboard Company fue el mayor reto del proyecto. No solo había que trabajar con datos y visualización, también había que definir cómo RRHH iba a interpretar esa información sin caer en micromanagement.

:::item numero-1
**Mi primera experiencia con dashboards complejos**
<small>Recién titulada y en mi primer trabajo, con datos reales y usuarios que no conocía.</small>
:::

:::item numero-2
**Colaboración directa con un data scientist**
<small>Para entender qué datos existían, cuáles eran confiables y cómo calcularlos.</small>
:::

:::item numero-3
**Datos para personas no expertas**
<small>Traducir métricas en información que cualquier persona de RRHH pudiera leer.</small>
:::

:::titulo 06. Preguntas
Antes de diseñar gráficos, definir qué preguntas debía responder el dashboard
:::

En esta etapa no trabajé con macroflujos. El foco estuvo en entender qué preguntas tenía que responder el dashboard (participación, avance, dificultades y patrones accionables) y cómo se relacionaban los distintos estados de la información.

![Mapa de las preguntas que debía responder el dashboard de Ucap, agrupadas por tema](/images/proyectos/ucap/preguntas-del-dashboard.png)

![Flujo de tareas de RRHH dentro del dashboard](/images/proyectos/ucap/flujo-de-tareas.png)

:::titulo 07. Wireframes
Jerarquía y niveles de lectura antes de cualquier decisión visual
:::

Los wireframes sirvieron para definir jerarquías, niveles de lectura y la prioridad de cada dato antes de tomar decisiones visuales o de interacción.

![Wireframes de la estructura general del dashboard](/images/proyectos/ucap/wireframes-estructura.png)

![Wireframes con el detalle de cada sección del dashboard](/images/proyectos/ucap/wireframes-detalle.png)

:::titulo 08. Interacción
Gráficos que se entienden aunque nunca hayas usado un dashboard
:::

El foco estuvo en diseñar interacciones claras (hover, selección y filtros), cuidando que los datos se entendieran incluso para personas sin experiencia en dashboards.

![Estados de los distintos gráficos del dashboard](/images/proyectos/ucap/estados-de-graficos.png "**Estados de gráficos**")

![Variantes del gráfico de participación con su opción de descarga](/images/proyectos/ucap/flujo-de-descarga.png "**Flujo de descarga**")

:::titulo 09. Handoff
Documentar gráficos, estados e interacciones para un equipo de desarrollo en formación
:::

Dejé documentados los tipos de gráficos, sus estados y sus interacciones para facilitar la implementación, considerando que el equipo de desarrollo todavía no estaba completo.

![Documentación de los gráficos del dashboard en Figma](/images/proyectos/ucap/handoff-graficos.png)

![Documentación de los estados de una tabla del dashboard en Figma](/images/proyectos/ucap/handoff-estados.png)

:::titulo 10. Alcance
Dejar fuera del MVP lo que dependía de datos aún no validados
:::

Algunas funcionalidades quedaron fuera a propósito, como las comparaciones por áreas o agrupaciones más complejas, porque requerían una estructura de datos que todavía no estaba validada. Decidimos dejarlas para una segunda versión.

![Propuesta de comparación por segmento que quedó para una segunda versión](/images/proyectos/ucap/comparacion-por-segmento.png)

Tampoco alcanzamos a hacer el testeo beta, aunque dejé diseñado el instrumento de evaluación para aplicarlo con empresas piloto en una siguiente etapa.

<!-- PENDIENTE: en el sitio antiguo había un Google Doc embebido con el instrumento de evaluación beta. Si quieres mostrarlo, exporta una imagen y agrégala aquí. -->

:::titulo 11. Resultado
El dashboard Company, de las preguntas de RRHH a pantallas en producción
:::

![Pantalla de rendimiento y desempeño de un programa](/images/proyectos/ucap/pantalla-rendimiento.png)

![Pantalla de progreso con la participación diaria de los empleados](/images/proyectos/ucap/pantalla-progreso.png)

![Pantalla de estadísticas por empleado](/images/proyectos/ucap/pantalla-estadisticas.png)

![Pantalla de progreso con el estado actual del programa y las prácticas completadas](/images/proyectos/ucap/pantalla-progreso-programa.png)

:::titulo 12. Aprendizajes
Diseñar productos completos, no solo pantallas
:::

Ucap fue mi primer proyecto en Ulern y, en la práctica, lo primero que diseñé al entrar al mundo laboral. El mayor desafío fue ponerme en los zapatos de personas de RRHH, un rol completamente ajeno para mí. Para lograrlo me apoyé mucho en mi equipo, en mi jefe y en entrevistas con potenciales usuarios.

![Foto del dashboard en producción junto al diseño en Figma](/images/proyectos/ucap/produccion-vs-figma.webp "El dashboard en producción y su diseño en Figma")

Si pudiera hacerlo de nuevo, pondría más énfasis desde el inicio en los textos, el naming y el testeo temprano. Hubo momentos en que los conceptos no estaban alineados (por ejemplo, cómo llamábamos a programas, prácticas o sesiones), lo que generó confusión interna y pequeños reprocesos.

Este proyecto me enseñó a entender cómo las decisiones de UX impactan en la lógica del sistema, el negocio y la implementación técnica, a transformar información compleja en algo útil para decidir, y a construir un producto real desde cero junto a perfiles técnicos y de negocio.

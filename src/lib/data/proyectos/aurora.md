<!--
  Caso actualizado en dic 2026 con las imágenes del portafolio antiguo (Google Sites).
  Imágenes en static/images/proyectos/aurora/ y videos en static/videos/proyectos/aurora/.
-->

![Componentes del sistema de diseño de Aurora transformándose uno en otro: botón, buscador, radio buttons, tabs, infobox y tabla de contenidos, hasta armar la página de curso en web y en celular](/videos/proyectos/aurora/morph-componentes.mp4)

:::titulo 01. TL;DR
Resumen
:::

La complejidad de Wiki Casiopea dificultaba su uso y adopción dentro de la comunidad universitaria. Tras investigar con estudiantes y docentes, diseñé un sistema de diseño modular para modernizar su interfaz y facilitar futuras colaboraciones. Si bien las limitaciones técnicas del momento impidieron implementar la propuesta en la plataforma, quedaron desarrolladas la documentación de componentes y las plantillas de páginas para retomar el proyecto en el futuro.

:::titulo 02. Contexto
Una nueva skin para la wiki académica más grande de Chile
:::

Este proyecto fue mi tesis de pregrado, entre marzo y diciembre de 2024. Junto a dos compañeros y con la guía de nuestra profesora, trabajamos en el rediseño de la plataforma Wiki Casiopea.

Mi foco fue crear una nueva skin que modernizara la apariencia de la plataforma y mejorara la experiencia de usuario. Durante el primer semestre investigamos con usuarios y propusimos una dirección de diseño inicial. Desde ahí, me hice cargo de diseñar un sistema de diseño completo en Figma para luego implementarlo en código.

:::titulo 03. Problema
Editar la wiki exigía conocimientos técnicos que casi nadie tenía
:::

Wiki Casiopea es el archivo histórico y espacio colaborativo de la Escuela de Arquitectura y Diseño de la PUCV, donde estudiantes y profesores documentan cursos, proyectos y eventos. La investigación mostró que su interfaz compleja y poco intuitiva era la principal barrera para usarla.

Hicimos encuestas a 60 personas y entrevistas a 12 (6 docentes y 6 estudiantes de Diseño y Arquitectura). Los hallazgos fueron consistentes: editar requería saber lenguaje de marcado, la curva de aprendizaje era demasiado empinada y los estudiantes de Arquitectura la percibían como inaccesible y desorganizada.

![Diagrama que relaciona a cada grupo entrevistado con los problemas que mencionó](/images/proyectos/aurora/hallazgos-entrevistas.png "**Problemas mencionados por grupo de entrevistados**")

> La complejidad de la interfaz y la falta de intuitividad son las principales barreras para la adopción efectiva de Wiki Casiopea.

:::titulo 04. Propuesta
Una interfaz más simple que refuerce la filosofía abierta de la wiki
:::

La propuesta buscaba mejorar la usabilidad y accesibilidad de la wiki con una interfaz más moderna, intuitiva y amigable: una barra de contenidos fija para navegar dentro de una misma página, un menú más fácil de recorrer, un diseño limpio y compatible con móviles, herramientas de edición más visibles y un sistema de diseño modular con documentación clara.

![Bocetos a mano de la distribución de la nueva skin](/images/proyectos/aurora/bocetos-propuesta.webp "Primeros bocetos de la distribución")

:::titulo 05. Sistema de diseño
Documentación pensada para que estudiantes de tercer año puedan colaborar
:::

Creé un sistema con todos los componentes base y estilos, desde el que luego se desarrollaron las plantillas en Mustache y LESS para la nueva skin. Para que el proyecto pudiera seguir teniendo colaboradores, la documentación tenía que entenderse tanto por desarrolladores avanzados como por estudiantes de diseño desde tercer año en adelante, así que cada componente quedó documentado con sus variantes, estados y nombres.

![Índice del sistema de diseño Aurora con fundamentos y componentes](/images/proyectos/aurora/indice-sistema.png)

![Documentación del componente de pestañas](/images/proyectos/aurora/componente-tabs.png)

![Documentación del componente de tabla de contenidos](/images/proyectos/aurora/componente-tabla-de-contenidos.png)

![Documentación del componente de botones con todas sus variantes y estados](/images/proyectos/aurora/componente-botones.png)

![Documentación del componente de radio button](/images/proyectos/aurora/componente-radio-button.png)

![Documentación del componente de input](/images/proyectos/aurora/componente-input.png)

![Documentación del componente de infobox](/images/proyectos/aurora/componente-infobox.png)

::::columnas 2
:::figura
![Microinteracción del botón al pasar el cursor](/videos/proyectos/aurora/microinteraccion-boton.mp4)

**Microinteracción de botón**
:::
:::figura
![Microinteracción de las casillas de verificación](/videos/proyectos/aurora/microinteraccion-checkbox.mp4)

**Microinteracción de checkbox**
:::
::::

![Edición de un componente de input con variables locales en Figma](/videos/proyectos/aurora/edicion-de-componentes.mp4 "**Edición eficiente de componentes** con variables")

:::titulo 06. Antes y después
De una página densa a una lectura ordenada con navegación lateral
:::

![Recorrido por una página de Wiki Casiopea con la skin actual](/videos/proyectos/aurora/skin-actual.mp4 "**Skin actual**")

![Recorrido por la misma página con la nueva skin Aurora](/videos/proyectos/aurora/skin-nueva.mp4 "**Nueva skin Aurora**")

![Pantallas móviles de la nueva skin: página, menú y tabla de contenidos](/images/proyectos/aurora/pantallas-movil.png "**Pantallas móviles**")

:::titulo 07. Código
De componentes en Figma a plantillas en Mustache y LESS
:::

Con el sistema estructurado y el diseño visual definido, creé plantillas en Mustache que luego se renderizaron como páginas HTML. Igual que en Figma, Mustache sirvió para armar los componentes, que después se tradujeron a HTML como un prototipo final. Para los estilos usé LESS, un preprocesador de CSS que permite organizar variables y estilos de forma parecida a Figma. Todo el proceso se hizo con Visual Studio Code y GitHub.

```mermaid
flowchart TD
    A((Inicio)) --> B[Definir componente en Figma]
    B --> C{¿Cumple con los tokens?}
    C -- No --> D[Ajustar variables y estilos]
    D --> C
    C -- Sí --> E[Crear template en Mustache]
    E --> F[Aplicar estilos en LESS]
    F --> G{¿Pasa revisión visual?}
    G -- No --> D
    G -- Sí --> H[Renderizar a HTML]
    H --> I((Fin))
```

![Estructura del proyecto de código con sus plantillas y estilos](/images/proyectos/aurora/estructura-codigo.png)

:::titulo 08. Entregable
Una página de documentación hecha con el mismo sistema
:::

La documentación de los componentes se publicó como una página web construida con el mismo sistema de diseño. Puedes ver la [página de documentación](https://panchyortega.github.io/mockups-aurora/) y el [repositorio en GitHub](https://github.com/panchyortega/mockups-aurora/tree/main).

![Página de documentación de componentes y de la grilla](/images/proyectos/aurora/pagina-documentacion.png)

:::titulo 09. Aprendizajes
El puente entre diseño y desarrollo
:::

Este proyecto me permitió crear documentación que funciona tanto para diseñadores como para desarrolladores, llevar un sistema de diseño desde Figma hasta código y trabajar con las restricciones reales de un stack tecnológico existente.

<!--
  CÓMO EDITAR ESTE ARCHIVO
  - El texto es Markdown normal: ## para secciones (arman el índice de la derecha).
  - Los comentarios como este NO se ven en el sitio. Cada "PENDIENTE" marca un hueco
    para una imagen, video o dato. Cuando lo tengas, borra el comentario y pon:
      ![texto alternativo](/images/proyectos/racional-resumen-deposito/archivo.png "Caption opcional")
    (sube el archivo a static/images/proyectos/racional-resumen-deposito/)
  - ![texto](placeholder) es una imagen de relleno gris: reemplázala por la imagen real.
  - Para un video, igual que una imagen pero con un .mp4 en static/videos/proyectos/racional-resumen-deposito/.
-->

![Resumen del depósito, su desglose y la explicación de por qué una acción no se compra](/videos/proyectos/racional-resumen-deposito/apertura-resumen-v3.mp4)

:::titulo 01. TL;DR
Resumen
:::

Algunos usuarios descubrían después de depositar que parte de su dinero quedaba sin invertir, sin entender por qué. Diseñé una pantalla de resumen que anticipa esta información y organiza el nivel de detalle según las necesidades de distintos tipos de inversionistas. A partir de pruebas con 100+ personas, iteramos la propuesta y lanzamos un experimento de tres variantes para identificar la mejor solución sin perjudicar la conversión del flujo. A largo plazo, se espera reducir las consultas a soporte y favorecer la recurrencia de depósitos.

:::titulo 02. Problema
Parte de la plata quedaba sin invertir y nadie sabía por qué
:::

Al depositar en un portafolio de Racional (una cartera de acciones transadas en Chile), algunas personas descubrían recién después de hacer el depósito que una parte importante de su plata quedaba sin invertirse y no entendían por qué.

![Flujo original: ingresar el monto, confirmar el depósito y descubrir el saldo sin invertir](/images/proyectos/racional-resumen-deposito/flujo-original-v2.png "Flujo original")

:::titulo 03. Objetivo
Saber cuánto se invierte en cada acción antes de confirmar
:::

Queríamos que antes de confirmar el depósito, los usuarios supieran cuánto se invertiría en cada acción, y si parte de su plata iba a quedar sin invertir, que entendieran por qué.

![Flujo con resumen: ingresar el monto, revisar el resumen y confirmar el depósito](/images/proyectos/racional-resumen-deposito/flujo-con-resumen-v2.png "Flujo con resumen")

:::titulo 04. Research
A los principiantes el desglose no les servía, pero los avanzados lo pedían
:::

### Pruebas en Useberry

Hicimos una prueba no moderada en Useberry con 111 personas. Cada una vio una de las tres propuestas, así que cada pantalla la evaluaron unas 37 personas. Con esa muestra, los resultados sirven para ver tendencias y priorizar, no para afirmar diferencias exactas entre propuestas.

Primero se mostraba el flujo y después el detalle de la pantalla, con un efecto blur. Con eso a la vista, les preguntábamos qué datos les servirían y cuáles les sobrarían. Para separar a principiantes de avanzados usamos una pregunta de autopercepción al comienzo de la encuesta, donde cada persona se definía a sí misma.

![Las tres propuestas de resumen que se testearon](/images/proyectos/racional-resumen-deposito/pantallas-testeadas.png "Propuestas A, B y C")

![Recorrido de la prueba en Useberry](/videos/proyectos/racional-resumen-deposito/prueba-useberry-v2.mp4 "Recorrido de la prueba en Useberry")

### Qué encontramos y qué decidimos

La pantalla es un momento de verificación: la persona ya decidió cuánto depositar y solo quiere confirmar que todo está bien. Por eso lo que más buscó fue el costo y el destino de su plata.

::::columnas 2
:::tarjeta
**Quieren ver la comisión para quedarse tranquilos**

<small>7 de cada 10 la pidió.</small>

La comisión quedó en la primera capa, porque para algunas personas ver CLP 0 es lo que las deja tranquilas.
:::
:::tarjeta
**Saber que son "5 ETFs" no les basta, quieren saber cuáles**

<small>De quienes vieron solo "5 ETFs", 6 de cada 10 prefirió la pantalla con los nombres.</small>

Saber en qué se invierte fue lo que más pesó al comparar pantallas, así que se priorizó mostrarlo.
:::
:::tarjeta
**Al avanzado le sobra el riesgo, al que recién empieza no**

<small>Lo pidió la mitad de los principiantes y 1 de cada 3 avanzados.</small>

El riesgo se dejó visible aunque a los avanzados les sobre, porque quien recién empieza no sabe que existe si queda escondido.
:::
:::tarjeta
**Lo que no conocen hay que explicárselo**

<small>Cerca de 3 de cada 10 no entendió "Reinversión de caja" o le sobró.</small>

"Reinversión de caja" pasó al desglose con un texto informativo, idea que propuso un usuario.
:::
:::tarjeta
**Las cuotas y el precio les importan a quienes quieren calcular**

Quedaron en el desglose, a un clic.
:::
:::tarjeta
**Según los datos, la forma de pago saldría de la pantalla**

Se mantiene en algunos estados por requerimiento de producto.
:::
::::

Además, quienes se sintieron menos seguros pidieron más detalle y no menos. Por eso la información se ordenó en capas en vez de quitarse: lo básico a primera vista y el desglose a un clic.

:::titulo 05. Solución
Información por capas: lo básico a primera vista y el detalle para quien lo busca
:::

A partir de esos resultados, diseñé e iteré el resumen y el desglose de compra, con revisiones del diseñador senior y del equipo de Producto. Llegamos a dos versiones del resumen, una detallada y otra simplificada.

![Resumen, desglose, depósito creado y detalle del depósito](/images/proyectos/racional-resumen-deposito/pantallas-finales-v2.png "Pantallas principales")

![Flujo completo: monto, resumen, desglose, confirmación y detalle del depósito](/videos/proyectos/racional-resumen-deposito/flujo-solucion-v6.mp4 "Experiencia completa")

:::anotada /images/proyectos/racional-resumen-deposito/resumen-detallado-pantalla.png | Resumen detallado con anotaciones
izq 3.5 42.6 | Monto estimado a comprar
der 96.5 47.1 | Comisión a la vista
izq 3.5 51.5 | Riesgo del Portafolio
der 96.5 58.4 | Desglose a un clic
izq 3.5 70.6 | Avance de la meta
pie | Resumen detallado
:::

:::anotada /images/proyectos/racional-resumen-deposito/resumen-simplificado-pantalla.png | Resumen simplificado con anotaciones
izq 3.5 38.0 | Cuándo se envía la orden
der 96.5 45.1 | Desglose a un clic
pie | Resumen simplificado
:::

:::titulo 06. Qué aprendimos
Un experimento con tres variantes para medir el impacto
:::

Lanzamos un experimento con tres variantes (el flujo sin resumen, el resumen detallado y uno simplificado). Aún evaluamos si quienes veían un resumen completaban más depósitos y, a largo plazo, hacían menos consultas a soporte y volvían a depositar con mayor frecuencia.

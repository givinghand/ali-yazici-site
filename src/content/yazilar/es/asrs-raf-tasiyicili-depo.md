---
title: "Cuando la estantería es el edificio"
seo: "¿Qué es un almacén autoportante (rack-clad) AS/RS?"
description: "En un almacén autoportante la cubierta y la fachada se apoyan en la estantería. Líneas sísmicas, diagonales, vigas y anclajes en 3D, comparados con otros tipos de AS/RS."
answer: "En un almacén autoportante (rack-clad) la estantería sostiene los palés y también el edificio: las cerchas y el cerramiento se fijan directamente a los puntales. No hace falta otra estructura, pero la estantería recibe además la nieve, el viento y el sismo. Por eso el tonelaje de acero, las uniones sísmicas y los anclajes pasan a ser los datos principales del presupuesto."
date: 2026-12-25
category: Maliyet
tags: [AS/RS, almacén autoportante, estructura de acero, sismo, almacén]
---

Lo habitual es construir primero el edificio y después la estantería. Aquí el orden se invierte: sube la estantería y en ella se fijan la cubierta y la fachada. Una sola estructura sustituye a dos. Este artículo muestra qué soporta y cómo se cuenta en el cálculo previo.

## Qué soporta la estantería

<div data-gorsel="asrs-kabuk-sistem"></div>

El puntal lleva el peso de los palés hasta el suelo. En este tipo llegan al mismo puntal tres cargas más:

- **de la cubierta:** cerchas, paneles y nieve,
- **de la fachada:** peso del cerramiento y viento,
- **del sismo:** la fuerza horizontal de palés, acero y envolvente juntos.

La distribución de los palés es la misma que en el [almacén con transelevadores](/es/posts/pallet-stacker-crane-asrs). El ancho de pasillo, la longitud del módulo y el paso entre niveles siguen las mismas reglas. Cambian la función del acero y el orden de la obra.

## Orden del montaje

1. Se hormigona la cimentación y se replantean los anclajes.
2. Se montan los módulos de estantería y se comprueban el aplomo y la alineación.
3. Se colocan los carriles y los transelevadores. Con la cubierta cerrada es difícil meter una máquina.
4. Se fijan a la estantería las correas de fachada y las cerchas.
5. Se cierra la fachada y después la cubierta.

Hasta terminar el cerramiento, la estantería queda a la intemperie. El viento no actúa igual que en el edificio acabado, así que el cálculo estructural debe definir el arriostramiento provisional.

## Líneas sísmicas

<div data-gorsel="asrs-deprem"></div>

La máquina coge palés de los dos lados del pasillo, por lo que N pasillos tienen 2N filas. Las dos filas de borde están solas y cada una se une a su propia línea del lado de la pared. Las filas interiores forman parejas espalda con espalda y cada pareja comparte una línea. Son 2 + (N − 1), es decir, **N + 1** líneas.

El cálculo estructural decide cada cuánto se arriostra: en cada columna o cada dos, tres o cinco. Cuanto mayor es la separación, menos uniones y menos mano de obra.

## Vigas y diagonales

El cálculo previo hace dos preguntas: ¿hay vigas sísmicas?, ¿hay diagonales sísmicas?

- **Si no hay ninguna,** solo se unen los puntales entre sí y la mano de obra es baja.
- **Si hay ambas,** la altura del edificio se divide en tramos de 5 m. En cada tramo se cuentan **dos diagonales** y **una viga**.

Con 30 m, 30 ÷ 5 = 6 tramos: 12 diagonales y 6 vigas por módulo. Colocar y unir estas piezas es mucho más difícil que montar los puntales. Contar cada pieza como tres puntales en la mano de obra da un resultado más real.

## Bajo el puntal

<div data-gorsel="asrs-ankraj"></div>

Se cuentan **cuatro anclajes** por puntal. La perforación, el anclaje químico, el control de par y el mortero bajo la placa son trabajos distintos, pero todas las mediciones parten del número de puntales. Un almacén con 2.448 puntales necesita 9.792 anclajes.

## Nuestros supuestos

<div data-gorsel="asrs-kabul-kabuk"></div>

Son valores de diseño previo para cuando no hay datos del proyecto. Cuando el cálculo estructural da el tonelaje, los puntales y la separación sísmica, esos valores sustituyen a los supuestos de la [herramienta de presupuesto](/es/tools/asrs-turnkey).

## Frente a otros tipos

<div data-gorsel="asrs-kiyas-kabuk"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Lleve los dos presupuestos al mismo alcance. Si olvida la estructura del edificio que rodea a la estantería interior, el autoportante parece más caro de lo que es. Los paneles de cubierta y fachada existen en los dos casos.

## Cuándo elegirlo

- En edificios nuevos, altos y dedicados solo a almacén.
- Cuanto mayor es la altura: la estructura aparte cuesta más y la ventaja de esta solución crece.
- Si la distribución no va a cambiar en mucho tiempo. La estantería es el edificio y no se puede desmontar para reordenarla.

No sirve en un edificio existente. En un almacén bajo, calcule las dos soluciones una junto a otra.

## Preguntas frecuentes

**¿Necesita licencia de obra?**
Sí. La estantería es la estructura portante, así que se trata como edificio. Aclare la documentación con la administración antes de empezar el proyecto.

**¿Se quedan los palés en su sitio en un terremoto?**
Es una cuestión de diseño. El cálculo sísmico de la estantería sigue la EN 16681 y la norma sísmica local; también se comprueba el deslizamiento de los palés sobre los largueros. Las normas están en la [guía de normas AS/RS](/es/posts/asrs-standards-guide-fem-en-vdi).

**¿De verdad son los pasillos más uno?**
Sí. Seis pasillos tienen 12 filas: 2 de borde y 5 parejas. Dos líneas de borde y cinco compartidas suman 7.

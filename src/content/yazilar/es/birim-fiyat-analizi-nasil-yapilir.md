---
title: "Cómo cambia el precio unitario con el rendimiento"
seo: "Cómo hacer un análisis de precio unitario"
description: "¿Qué pasa con la mano de obra y el precio unitario si el rendimiento baja de 16 m² a 12 m² al día? Siga el cálculo en Excel."
answer: "Un análisis de precio unitario muestra en líneas separadas la parte de materiales, mano de obra y maquinaria, y luego suma gastos generales y beneficio. En el ejemplo del alicatado, al bajar el rendimiento de 16 m² a 12 m² al día, la mano de obra sube de 356,25 TL a 475 TL y el precio unitario de 1.159,92 TL a 1.312,81 TL."
date: 2026-03-20
updated: 2026-12-26
tags: [precio unitario, análisis, oferta, coste, oficina técnica]
---

Un precio unitario dice cuánto cuesta una unidad de trabajo medida. El desglose explica qué aportan materiales, mano de obra y maquinaria. Si la misma cuadrilla hace menos superficie, sube la mano de obra por unidad: por ejemplo, una cuadrilla de alicatado pone 12 m² al día en vez de 16 m². El rendimiento baja una cuarta parte y, con los mismos precios de material, el precio unitario pasa de 1.159,92 TL a **1.312,81 TL**.

En ofertas, trabajos adicionales y negociaciones con subcontratistas, lo que sostiene el precio es este **análisis de precio unitario**.

<aside class="anlati" aria-label="Ejemplo breve">
<p>De dos cocineros con la misma receta, uno recibe los ingredientes en la puerta y el otro los carga desde el mercado. El plato es igual; el trabajo y el tiempo, no.</p>
</aside>

## Estructura del análisis

Un análisis de precio unitario tiene 3 grupos:

- **Materiales:** cantidad necesaria para una unidad de trabajo × precio. Las mermas y pérdidas se escriben aquí de forma expresa.
- **Mano de obra:** composición de la cuadrilla (encargado, oficial, peón) y su rendimiento diario. Mano de obra por unidad = coste diario de la cuadrilla ÷ rendimiento.
- **Maquinaria y equipos:** coste por hora ÷ producción por hora; indique aparte si incluye combustible y operador.

A la suma de los 3 se añaden **gastos generales y beneficio**. En obra pública guía la lógica de los cuadros de precios oficiales; en la privada la base deben ser los datos reales de la empresa.

## Rendimiento y precio

¿Cómo influye en el precio lo que hace una cuadrilla al día? Las cantidades de material se miden en los planos; la mano de obra se apoya en un **rendimiento** supuesto. Los metros cuadrados de encofrado que se montan al día cambian con la altura de planta, las repeticiones, el clima y los medios. Ajuste el supuesto con los registros diarios de la obra. También es la cifra más fácil de maquillar en una oferta. El material lo compran todos en el mismo sitio; «mi cuadrilla hace 20 al día» solo se comprueba en obra y con reloj.

## Mermas y pérdidas

La merma tiene una causa distinta en cada partida: bomba y encofrado en el hormigón preparado, recortes y solapes en el acero, cortes y roturas en el azulejo. En lugar de un porcentaje general, escriba en cada partida un valor y su motivo.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Al pelar patatas sobran las mondas y al coser una camisa sobran retales; las dos cosas son merma, pero no en la misma proporción. En acero, baldosas y encofrado, la merma también se fija partida por partida.</p>
</aside>

## Gastos y beneficio

Los gastos de obra (personal, oficina, energía, seguros, avales) y los de la sede se reparten entre los precios unitarios. El beneficio lo marcan el mercado y el riesgo. En las herramientas de este sitio va de 0 % a 35 %, porque es **una decisión comercial** y no un resultado del análisis.

## Actualizar el análisis

Cuando cambian los precios de los materiales y los salarios, hay que actualizar el análisis. Una forma es ligar los conceptos a grupos de índices (cemento y hormigón, hierro y acero, mano de obra). La [herramienta de coste de estructura](/es/tools/structural-frame-cost) actualiza así sus precios, con los índices turcos Yİ-ÜFE y TÜFE.

## Ejemplo: alicatado

Las cifras son valores de ejemplo para mostrar el método; cámbielas por sus precios.

| Concepto | Cálculo | Importe (TL/m²) |
| --- | --- | --- |
| Azulejo cerámico | 1,08 m² (con merma) × 450 TL | 486,00 |
| Adhesivo | 5 kg × 12 TL | 60,00 |
| Mortero de juntas | 0,5 kg × 30 TL | 15,00 |
| **Total materiales** | | **561,00** |
| Mano de obra | (alicatador 3.500 + ayudante 2.200 TL/día) ÷ 16 m²/día | 356,25 |
| Medios auxiliares | 3 % de la mano de obra | 10,69 |
| **Coste directo** | | **927,94** |
| Gastos generales y beneficio | 25 % | 231,98 |
| **Precio unitario (sin IVA)** | | **1.159,92** |

Cambie ahora un supuesto: si la cuadrilla coloca **12 m²** al día en vez de 16, la mano de obra sube a 475 TL y el precio unitario a **1.312,81 TL**, cerca de un **13 %** más. En la hoja «Analysis 1» de la plantilla esos 2 resultados están en las celdas H41 (16 m²/día) y G45 (12 m²/día), y la diferencia de **152,89 TL/m²** en H45.

Por eso la primera pregunta sobre la oferta de un subcontratista debería ser: «¿Cuántos m² al día ha supuesto y en qué obra lo midió?» Si le responden con una cifra y el nombre de una obra, saben lo que hacen. Si dicen «tranquilo, ya lo sacamos», el precio se hizo igual.

### El precio paso a paso

| Paso | Se añade | Acumulado |
|---|---:|---:|
| Azulejo sin merma: 1,00 m² × 450 | 450,00 TL/m² | 450,00 TL/m² |
| **Merma:** 0,08 m² × 450 | +36,00 TL/m² | 486,00 TL/m² |
| Adhesivo y juntas | +75,00 TL/m² | 561,00 TL/m² |
| Mano de obra a 16 m² al día | +356,25 TL/m² | 917,25 TL/m² |
| Medios auxiliares | +10,69 TL/m² | 927,94 TL/m² |
| **Gastos generales y beneficio:** 25 % | +231,98 TL/m² | 1.159,92 TL/m² |
| El **rendimiento** baja a 12 m² al día | +152,89 TL/m² | **1.312,81 TL/m²** |

### Efecto en el programa

En 2.000 m² de alicatado, 152,89 × 2.000 son **305.780 TL** más. También cambia la duración: 2.000 ÷ 16 = 125 días de cuadrilla a 16 m²/día, y 2.000 ÷ 12 = 166,7, redondeado a 167 días de cuadrilla, a 12 m²/día. Con 5 cuadrillas son 125 ÷ 5 = 25 días frente a 167 ÷ 5 = 33,4, es decir, 34 días laborables. Si el [programa](/es/posts/construction-schedule-and-critical-path) no tiene holgura, los 9 días empujan la fecha final y los 305.780 TL se suman al gasto de ese mes en el [flujo de caja](/es/posts/cash-flow-and-s-curve).

### ¿Beneficio sobre qué base?

El 25 % de la tabla es una sola línea sobre el **coste directo** de 927,94 TL. Repartamos esos mismos 231,98 TL en 2 líneas. Primero va un 15 % de gastos generales (139,19 TL) y el subtotal queda en 1.067,13 TL. Para que el precio unitario siga en 1.159,92 TL, el beneficio debe ser 231,98 − 139,19 = 92,79 TL, cerca del 8,70 % del subtotal. Si redondea a 8,7 % y vuelve a multiplicar obtiene 92,84 TL, así que trabaje con el importe. Es frecuente confundir ese 25 % con un margen sobre el precio de venta; 231,98 TL son el 20 % del precio de venta. En su oferta escriba la base junto al porcentaje. Sumar un 25 % encima y sacar un 25 % del precio son cosas distintas.

### Plantilla lista

He montado este análisis en Excel con 3 partidas más, lista de precios, costes de mano de obra y maquinaria y comparación de ofertas de proveedores. Las celdas naranjas son datos; cambie rendimiento, precios o gastos generales y se actualizan el precio unitario y la tabla de sensibilidad:

**[Descargar la plantilla de análisis de precio unitario (.xlsx)](/sablonlar/unit-rate-analysis.xlsx)**

## Lista de comprobación

- ¿La unidad y la cantidad de cada concepto están por unidad de trabajo (1 m², 1 m³, 1 tonelada)?
- ¿Las mermas van en líneas aparte y con su motivo?
- ¿El rendimiento se basa en registros de obra o en una fuente fiable?
- ¿El coste de maquinaria incluye combustible, operador y tiempo parado?
- ¿Gastos generales y beneficio encajan con la estrategia de la oferta?
- ¿Constan en el análisis la fecha y la fuente de los precios?

## Preguntas frecuentes

**¿Precio unitario y análisis de precio unitario son lo mismo?**
No. El precio unitario es una sola cifra. El análisis es el cálculo que muestra qué materiales, mano de obra y maquinaria la forman.

**¿Cuánto deben ser gastos generales y beneficio?**
No hay un porcentaje único; depende del tamaño, la duración, los gastos de obra y la competencia. Lo importante es que conste con claridad en el análisis y se aplique igual en toda la oferta.

**¿Cada cuánto se actualiza un análisis?**
Al menos cada mes cuando los precios se mueven deprisa. Para actualizar con índices sirven la lógica de la [revisión de precios](/es/posts/price-escalation-calculation-turkish-public-works) y los índices al día.

**¿Cómo se fija un precio nuevo para un trabajo adicional?**
Primero a partir de partidas similares del contrato; si no las hay, haga un análisis con la estructura de este artículo y preséntelo a la aprobación del cliente. El proceso está en [trabajos adicionales y precios nuevos](/es/posts/variations-and-new-unit-rates).

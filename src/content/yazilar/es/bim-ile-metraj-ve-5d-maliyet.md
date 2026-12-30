---
title: "Comprobar las cantidades del modelo antes de certificar"
seo: "Medición con BIM y coste 5D"
description: "Compare el volumen de hormigón del modelo con el plano y la regla de medición del contrato. Vincule los códigos de partida al coste 5D."
answer: "Las cantidades del modelo suelen necesitar un ajuste antes de entrar en una certificación. La regla de medición del modelo puede diferir del contrato; los cruces de viga y losa, el descuento de huecos y las mermas se comprueban aparte. Vincular el programa al modelo da 4D y vincular el coste da 5D. Compare primero modelo y plano en una planta; siga cuando la diferencia tenga explicación."
date: 2026-09-25
updated: 2026-12-26
tags: [BIM, 5D, medición, coste, construcción digital]
---

BIM (Building Information Modelling) reúne un modelo en 3 dimensiones con datos de cantidad, material y ubicación. Al vincular el programa se obtiene **4D**; al vincular el coste, **5D**.

Antes de certificar con cantidades del modelo, revise las reglas de medición del contrato. Donde una viga se une a una losa, el mismo hormigón puede medirse 2 veces. Elija primero una planta y compare el volumen del modelo con el plano. Cuando sepa explicar la diferencia, aplique el cálculo a las demás. Piense en el invitado de boda que está en la lista de la novia y en la del novio: viene una persona y ha pagado 2 cubiertos.

<aside class="anlati" aria-label="Ejemplo breve">
<p>La receta pide un kilo de tomate; en el mercado usted cuenta también lo golpeado y lo que se limpia. El hormigón del modelo es como la receta; lo que se pide y se certifica lo fija la medición en obra.</p>
</aside>

## Medición del modelo

- **Rapidez:** hormigón, encofrado, muros y acabados salen del modelo en una sola lista.
- **Coherencia:** cuando llega una revisión las cantidades se recalculan y se pueden comparar las que cambiaron.
- **Claridad:** el origen de una cantidad se muestra seleccionándola en el modelo; nadie tiene que buscar la medida al revisar el pago.

## Trampas

1. **La regla de medición puede ser otra.** La del modelo quizá no coincida con la del contrato. Cruces de viga y losa, huecos y mermas se aplican aparte. Explico estas reglas en el [artículo de medición](/es/posts/quantity-takeoff-accuracy).
2. **El nivel de detalle puede no bastar.** El modelo de proyecto quizá no tenga armaduras, anclajes ni detalles pequeños. Decida al principio qué partida se mide en el modelo y cuál de forma tradicional.
3. **Los errores de modelado pasan a las cantidades.** Elementos solapados, materiales mal asignados o muros modelados 2 veces cambian el total. La detección de colisiones también forma parte del control de cantidades.

El modelo es un becario obediente que nunca pregunta. Si dibuja algo mal, lo medirá con la misma seriedad.

## Una losa, 2 revisiones

La losa del ejemplo mide 12,00 × 8,00 m. En la revisión A tiene 15 cm de espesor. En la B pasa a 18 cm y se abre un hueco de 2,00 × 1,50 m. El hueco está en el modelo de arquitectura, pero no se recortó de la losa en el de estructura.

<div data-gorsel="doseme"></div>

| Concepto | A: modelo | A: a mano | B: modelo | B: a mano | Diferencia B |
|---|---:|---:|---:|---:|---:|
| Superficie de losa (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Hormigón (m³) | 14,40 | 14,40 | 17,28 | 16,74 | +0,54 |
| Encofrado inferior (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Encofrado de bordes del hueco (m²) | 0,00 | 0,00 | 0,00 | 1,26 | −1,26 |

En la revisión A el modelo y la medición a mano coinciden; el error solo aparece en B. El hormigón sale un 3 % alto y falta por completo el encofrado de bordes. Si la planta se repite 12 veces, la diferencia es de 6,48 m³ de hormigón. Por eso se compara **partida por partida y en cada revisión**, no el total. Use la [hoja de medición](/sablonlar/quantity-take-off-sheet.xlsx) para medir a mano y la [herramienta de estructura](/es/tools/structural-frame-cost) para ver si las relaciones de hormigón y encofrado son razonables. En el total los errores se esconden unos detrás de otros: uno de más, otro de menos, y la suma parece inocente.

## Clasificación

Para unir los elementos del modelo con la lista de partidas hace falta una **clasificación** común. Si cada elemento lleva un código de partida o de coste, la cantidad del modelo se multiplica por el [precio unitario](/es/posts/how-to-do-unit-rate-analysis) de esa partida. Compare antes las unidades: si la partida va por m² y el modelo trabaja en m³, el resultado no tiene sentido.

## 4D y 5D

Cuando los elementos se vinculan a las actividades del [programa de obra](/es/posts/construction-schedule-and-critical-path), se puede simular el orden de construcción. Si se añade el coste al mismo vínculo, el gasto previsto de cada mes sale directamente del modelo y la [curva S](/es/posts/cash-flow-and-s-curve) se actualiza con él.

## ¿Por dónde empezar?

- Mida primero el volumen de hormigón de una losa de 2 formas: del modelo y del plano.
- Escriba el motivo de la diferencia y la versión del modelo en la hoja de medición.
- Ponga por escrito las reglas de modelado y clasificación.
- Prepare un entorno común de datos para los documentos; describo la rutina en el [artículo de control documental](/es/posts/construction-document-control-and-revisions).

## Lista para medir con BIM

- ¿Basta el nivel de detalle (LOD) para el fin (oferta, presupuesto, pago)?
- ¿Están los elementos en la categoría correcta y con el código correcto?
- ¿Se ajustaron las cantidades a la regla de medición del contrato?
- ¿Van en lista aparte las partidas que no están en el modelo (andamios, mermas, obras provisionales)?
- ¿Se comparan las cantidades entre revisiones?
- ¿Se comprobó al menos una partida con una medición manual?

## Preguntas frecuentes

**¿Qué son 4D y 5D en BIM?**
Vincular el programa al modelo 3D da 4D (tiempo) y vincular el coste da 5D. Así se sigue en el mismo modelo cuándo se construirá cada elemento y cuánto costará.

**¿Se puede certificar con cantidades del modelo?**
Sí, si el contrato lo permite y el modelo refleja lo construido. Pero la regla del contrato puede diferir del cálculo del modelo, así que hay que ajustar y comprobar.

**¿Qué programa se usa para medir con BIM?**
Además de Revit, Tekla o Archicad se usan Navisworks, Solibri o programas de costes. Elija el que elija, escriba antes la clasificación y las reglas de modelado.

**¿Por dónde empieza la oficina técnica con BIM?**
Por el volumen de hormigón de una sola losa. Compare modelo y plano, convierta la diferencia en regla y añada después plantas y bloques. Las reglas de la medición manual están en [una medición exacta](/es/posts/quantity-takeoff-accuracy).

**[Descargar la hoja de medición (.xlsx)](/sablonlar/quantity-take-off-sheet.xlsx)**: ponga la cantidad del modelo como primera medición y la manual como segunda; el archivo calcula la diferencia.

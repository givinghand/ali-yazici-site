---
title: "Calcular el pago de este mes con mediciones a origen"
seo: "¿Qué es una certificación (hakediş)?"
description: "Obtenga el importe bruto del mes con mediciones a origen y siga descuentos e impuestos hasta el líquido en una tabla de ejemplo."
answer: "Una certificación de obra (hakediş en turco) muestra la cantidad y el valor de lo ejecutado hasta una fecha. Va a origen: al valor hasta hoy se le resta el total de los periodos anteriores y lo que queda es el bruto del periodo. Retención, devolución del anticipo e impuestos llevan al líquido. La prepara la oficina técnica, la revisa la dirección de obra y la aprueba el cliente."
date: 2026-01-23
updated: 2026-12-26
tags: [certificación de obra, oficina técnica, cantidades, conceptos básicos, subcontratista]
---

Si a final del mes pasado había 80 m³ de hormigón medidos y a final de este 110 m³, la diferencia es de 30 m³. Si el precio unitario no ha cambiado, esa cantidad por el precio da el bruto del periodo.

La palabra turca es **hakediş**. Según la etapa puede ser la solicitud de pago, la valoración o el importe certificado. Seguimos primero la lógica de esa partida de hormigón y luego una tabla de 3 meses de fábrica de bloque.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Al pagar tres cajas de tomate las cuenta con el vendedor; si una ya estaba pagada, la descuenta.</p>
</aside>

## Por qué existen

Un edificio tarda meses, a veces años. Si el contratista cobrara solo al final, tendría que financiar mano de obra, materiales y máquinas todo ese tiempo. Por eso la obra se **mide y se paga por partes**, normalmente cada mes: se mide lo hecho hasta hoy y se paga. Ese documento es el hakediş. Al peluquero se le paga después de cada corte, no a final de año. La certificación es lo mismo, solo que antes las 2 partes cuentan juntas los pelos.

## ¿Quién la prepara y quién aprueba?

1. El **contratista** (o subcontratista) mide y prepara la certificación, casi siempre en la **oficina técnica** de la obra.
2. La **dirección de obra** (por parte del cliente) comprueba las mediciones en obra.
3. El **cliente** (administración, inversor o contratista principal) aprueba y paga.

La misma lógica vale entre el contratista principal y sus subcontratistas. En una obra grande la oficina técnica presenta certificaciones al cliente y revisa las de decenas de subcontratistas.

El turco usa una sola palabra para solicitud, certificado y pago; [hakediş en inglés](/es/posts/hakedis-in-english) las separa.

## El método a origen

En cada periodo se mide la cantidad total desde el inicio y se multiplica por el precio unitario. De ese valor se resta el total de los periodos anteriores; lo que queda es el pago de este periodo.

Así lo ya valorado no se suma 2 veces y un error antiguo de medición se cierra al corregir el total. El contador de la luz funciona igual: nadie pregunta cuánto gastó este mes, se resta la lectura anterior de la nueva. Si el mes pasado se leyó mal, este mes se corrige solo.

## Un ejemplo sencillo

Tome un lote de fábrica de bloque. El contrato dice **1 m² de muro = 1.000 TL**, con 5.000 m² por hacer. Importe del contrato 5.000.000 TL.

| Certificación | Hecho hasta hoy | Valor total | Pagos anteriores | Este mes |
|---|---|---|---|---|
| N.º 1 (enero) | 800 m² | 800.000 TL | 0 TL | 800.000 TL |
| N.º 2 (febrero) | 2.000 m² | 2.000.000 TL | 800.000 TL | 1.200.000 TL |
| N.º 3 (marzo) | 3.100 m² | 3.100.000 TL | 2.000.000 TL | 1.100.000 TL |

Lea ahora celda a celda los 2 primeros periodos de la misma partida. Azul es el total hasta hoy, naranja el total de la certificación anterior y verde la diferencia:

<figure class="hk"><table><thead><tr><th>Partida Y.01</th><th>A origen</th><th>Anterior</th><th>Este periodo</th></tr></thead><tbody><tr><th scope="row">Periodo 1</th><td class="k">800 m²<br>800.000 TL</td><td class="p">0 m²<br>0 TL</td><td class="b">800 m²<br>800.000 TL</td></tr><tr><th scope="row">Periodo 2</th><td class="k">2.000 m²<br>2.000.000 TL</td><td class="p">800 m²<br>800.000 TL</td><td class="b">1.200 m²<br>1.200.000 TL</td></tr></tbody></table><figcaption>La celda azul del periodo 1 pasa a la naranja en el periodo 2. La verde nunca se escribe a mano.</figcaption></figure>

Marzo en 3 líneas:

| Certificación de marzo | Cantidad | Importe |
|---|---:|---:|
| Periodo anterior | 2.000 m² | 2.000.000 TL |
| Este mes | 1.100 m² | 1.100.000 TL |
| **Total** | **3.100 m²** | **3.100.000 TL** |

Si en marzo se hubiera visto que en febrero se midieron 50 m² de más, se corregiría la cantidad a origen y la diferencia se restaría del importe del mes.

Este es el importe **bruto**. Con los descuentos se llega al importe **líquido** que se paga.

## Descuentos: de bruto a líquido

Cambian según contrato y tipo de trabajo, pero los habituales son:

- **Retención:** se guarda una parte frente a defectos y se devuelve al final.
- **Devolución del anticipo:** si hubo anticipo, se descuenta una parte en cada pago.
- **Impuestos:** impuesto del timbre, IVA y retenciones si las hay.
- **Materiales y servicios:** materiales, agua, luz o comidas que da el cliente.
- **Penalizaciones:** las definidas en el contrato, como las de retraso.

Los porcentajes difieren en cada contrato. Qué revisar antes de presentar está en [7 errores al preparar una certificación](/es/posts/progress-payment-7-common-mistakes).

### Plantilla lista

He preparado un archivo en el que están enlazados carátula, certificado de pago, resumen, libro de mediciones y descuentos. Escriba sus partidas, precios y porcentajes del contrato en las celdas naranjas; al poner una medida, el importe llega solo hasta el certificado. Qué descuentos se aplican se lee en el contrato:

**[Descargar la plantilla de resumen de certificación (.xlsx)](/sablonlar/progress-payment-summary.xlsx)**

En el ejemplo cargado en la plantilla, al restar el total de los pagos anteriores del total a la fecha, la certificación n.º 3 es de 4.979.824,40 TL. Con el IVA y tras 1.667.640,80 TL de descuentos, el líquido es de 4.308.148,48 TL. Para comprobar la revisión aparte, calcule el mismo periodo en la [herramienta de revisión de precios](/es/tools/price-escalation).

<table class="net"><thead><tr><th>Línea del certificado</th><th>Importe</th></tr></thead><tbody><tr><td>Importe de esta certificación</td><td>4.979.824,40 TL</td></tr><tr><td>IVA</td><td>+995.964,88 TL</td></tr><tr><td>Descuentos</td><td>−1.667.640,80 TL</td></tr><tr class="son"><td>Líquido a pagar</td><td>4.308.148,48 TL</td></tr></tbody></table>

## ¿Qué lleva el expediente?

- **Carátula y resumen:** valor total, pagos anteriores, descuentos, líquido.
- **Hojas de cantidades:** cuánto se ha hecho de cada partida. La medición exacta se explica en [otro artículo](/es/posts/quantity-takeoff-accuracy).
- **Hojas de medición (ataşman):** mediciones y croquis firmados en obra. Las cantidades se apoyan en ellas.
- **Libro verde (yeşil defter):** en la obra pública turca, el libro oficial de mediciones y cálculos.
- **Revisión de precios:** si el contrato lo permite, el cálculo de la diferencia por inflación. Vea [el artículo sobre revisión](/es/posts/price-escalation-calculation-turkish-public-works) y compruebe con la [calculadora de revisión](/es/tools/price-escalation).

## ¿Precio unitario o cerrado?

El tipo de contrato decide cómo se miden los pagos:

- **Contrato a precios unitarios:** cada partida tiene su precio (m² de muro, m³ de hormigón) y se paga lo construido. El ejemplo de arriba es de este tipo.
- **Contrato a precio cerrado (llave en mano):** el total es fijo; los pagos siguen **porcentajes** del programa, como «estructura al 40 %».

El precio unitario es el taxi con taxímetro: se paga lo recorrido. El precio cerrado es el traslado al aeropuerto con tarifa fija; si hay atasco, quien se preocupa es el conductor.

¿Y si aparece trabajo fuera de contrato? Hace falta un precio nuevo; vea [trabajos adicionales y precios nuevos](/es/posts/variations-and-new-unit-rates).

## Al final: la liquidación

Terminado el último trabajo se prepara un último pago grande, la **liquidación final**. Se revisan todas las cantidades por última vez y se devuelven las retenciones. Más en [liquidación final y recepción](/es/posts/final-account-and-acceptance).

## Preguntas frecuentes

**¿Cuándo se paga una certificación?**
El plazo está en el contrato. En la obra pública turca lo fija la ley; en la privada suele pagarse a los 30–60 días de la aprobación.

**¿Es lo mismo que una factura?**
No. El certificado fija el importe; la factura se emite por ese importe después de la aprobación.

**¿Qué pasa si se pagó de más?**
El total a origen se corrige en el pago siguiente y se descuenta la diferencia. La última corrección se hace en la liquidación final.

Las demás tareas de la oficina técnica están en [qué hace la oficina técnica](/es/posts/what-is-a-construction-technical-office).

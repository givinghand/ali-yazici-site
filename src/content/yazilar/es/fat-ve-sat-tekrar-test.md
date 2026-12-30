---
title: "¿Un punto cerrado en fábrica se vuelve a abrir en obra?"
seo: "FAT y SAT: ¿qué pruebas hay que repetir?"
description: "Decida cuándo sigue valiendo en obra un resultado de fábrica según número de serie, versión de software, carga e interfaz."
answer: "Un punto que superó la prueba de aceptación en fábrica (FAT) sigue cerrado si la condición probada no ha cambiado en obra. Si cambió el número de serie, la versión de software, la carga o la interfaz, en la prueba en obra (SAT) solo se repite la parte afectada. Los puntos que no se pudieron probar en fábrica están en la lista SAT desde el principio."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, FAT, SAT, prueba de aceptación, almacén automático, transelevador, versión de software]
---

Un control de gálibo de palés se superó en fábrica. Después se cambió en obra el transportador de entrada. ¿Qué parte de la prueba sigue valiendo?

No toda, pero tampoco ninguna. Vaya fila por fila: ¿qué se probó en fábrica y qué ha cambiado en obra? Los equipos, versiones y medidas de abajo son un ejemplo. Probó el coche en el concesionario y luego cambió los neumáticos. No hace falta volver a probar el motor, pero el freno sí conviene.

<aside class="anlati" aria-label="Ejemplo breve">
<p>La cafetera que funcionaba en la tienda puede no encajar en su enchufe. El equipo que pasó la prueba en fábrica también trabaja por primera vez con el software, los sensores y los transportadores de la obra.</p>
</aside>

## Qué miden FAT y SAT

| | Prueba en fábrica (FAT) | Prueba en obra (SAT) |
|---|---|---|
| Lugar | Planta del fabricante | Obra, tras el montaje |
| Se prueba | El equipo en sí, funciones básicas | Equipo, interfaz de obra y otros sistemas juntos |
| Carga | Carga de prueba o simulación | Los palés que se usan de verdad en obra |
| Software | La versión de ese día | La versión instalada en obra |
| Resultado | Autorización de envío | Prueba para el expediente de recepción |

Un acta FAT acorta el SAT; no lo sustituye. Para acortarlo debe decir qué se probó y en qué condiciones. Un formulario que solo pone «apto» no ayuda en obra.

## 4 preguntas de cambio

Para cada punto cerrado en fábrica, pregunte en obra:

1. **¿El mismo número de serie?** ¿Es el equipo que se probó? ¿Se ha cambiado alguna pieza?
2. **¿La misma versión de software?** Compruebe el archivo de parámetros además de la versión principal.
3. **¿La misma carga?** ¿Coinciden tipo de palé, altura de carga y peso con la prueba de fábrica?
4. **¿La misma interfaz?** ¿Ha cambiado el equipo anterior o posterior, el nivel, la velocidad o la lista de señales?

Si las 4 respuestas son «igual», el punto sigue cerrado. Si una es «ha cambiado», anote a qué medición afecta. Si cambia un ingrediente no se reinventa la receta: se prueba la parte a la que afecta.

## Ejemplo: control de gálibo

El pórtico de control se probó en fábrica con un palé de 1.200 × 800 mm y 1.800 mm de altura de carga. En obra se cambió el transportador de entrada por un modelo más rápido y se actualizó el software del pórtico.

| Requisito | Prueba FAT | Diferencia en obra | Resultado SAT |
|---|---|---|---|
| Rechazar cargas de más de 1.800 mm | 20 de 20 correctas, versión 2.3 | Versión 2.4, mismo ajuste de altura | Confirmado con 5 ensayos, apto |
| Rechazar cargas que sobresalen 30 mm | 20 de 20 correctas a 0,30 m/s | Transportador a 0,45 m/s | **20 ensayos repetidos**, 2 errores; apto tras ajustar la velocidad |
| Enviar los palés rechazados a otra línea | Simulado | Línea de rechazo real conectada por primera vez | Primera prueba en obra, apto |
| Leer el código de barras | 100 de 100 etiquetas leídas | Mismas etiquetas y mismo lector | No se repite, vale el acta FAT |
| Marco del pórtico según plano | Informe de medidas, n.º de serie BK-07 | Mismo número de serie, sin daños de transporte | Revisión visual, vale el acta FAT |

De 5 puntos de un solo pórtico, 2 valieron tal cual, uno se repitió abreviado, otro completo y otro se probó por primera vez en obra. «Se repitió el control de gálibo» borra esa diferencia.

## Decidir si se repite

| Situación | Decisión |
|---|---|
| Misma condición, prueba detallada | Vale el acta FAT, revisión visual en el SAT |
| Condición cambiada, efecto limitado | Solo la medición afectada, menos ensayos |
| Condición cambiada, afecta directamente al resultado | Repetición completa con el número de ensayos de fábrica |
| No probado en fábrica, o simulado | Primera prueba en el SAT, con equipo real |
| El acta FAT no indica la condición | Se trata como falta de prueba y se repite |

No decida solo que bastan menos ensayos. Escriba el motivo y pida la aprobación del fabricante y del representante del cliente; si el contrato fija un número, vale ese número.

## Qué va en el expediente SAT

- el informe FAT, con número de serie y versión de software,
- la lista de piezas y ajustes cambiados tras el envío,
- la tabla de 4 columnas de arriba, una fila por requisito,
- los resultados en bruto de las pruebas repetidas, con los fallos,
- los puntos abiertos y su número en la [lista de repasos](/es/templates/snag-list).

Este expediente forma parte de las pruebas para la recepción provisional. La comisión, el acta y la liquidación se tratan en [liquidación final y recepción](/es/posts/final-account-and-acceptance). Cómo anotar la espera durante una prueba se ve en el ejemplo del [registro de paradas](/es/posts/asrs-test-downtime-record).

## Preguntas frecuentes

**¿Una actualización de software obliga a repetir todas las pruebas?**
No. Busque en la nota de versión las funciones que cambiaron y repita las pruebas que las usan. Si no hay nota, pídala al fabricante; no se puede acotar el alcance de una versión cuyos cambios se desconocen.

**¿Basta un SAT si no se hizo FAT?**
Puede bastar, pero tarda más y los defectos se corrigen en obra. Una pieza que en fábrica se cambia en un día puede convertirse en una espera de envío. Prevea ese tiempo en el plan SAT.

**¿Quién cierra un punto que falló en obra?**
La empresa que reparó lo comunica como «corregido»; lo firma la persona autorizada que presenció la repetición. Mantenga los 2 pasos separados en la lista.

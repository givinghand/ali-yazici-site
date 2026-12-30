---
title: "La grúa se movió, pero no llegó ningún palé. ¿Por dónde empezar?"
seo: "Seguir un palé por los registros de WMS, WCS y PLC"
description: "Pedido abierto, transportador vacío y transelevador listo: siga un palé por sus registros de pedido, tarea, entrega y stock."
answer: "Tome un solo número de palé y siga sus registros en orden: pedido (WMS), tarea de transporte (WCS), orden al transelevador y señal del sensor (PLC), confirmación de entrega y actualización del stock. El primer registro que falta le dice dónde mirar. En el ejemplo el transelevador ha dejado el palé, pero el sensor de entrada del transportador nunca comunicó la entrega."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, WMS, WCS, PLC, transelevador, almacén automático, puesta en marcha]
---

El pedido está abierto en el WMS, el transportador está vacío y el transelevador está listo. ¿Qué registro falta según estos 3 datos?

Juntos no demuestran si el palé salió de la estantería. Solo muestran que el pedido no se ha cerrado. Reduzca la búsqueda a un número de palé y lea sus registros en orden. El palé, las horas y la arquitectura de abajo son un ejemplo.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Si la app dice “en preparación” cuando el repartidor llama a la puerta, la pantalla va por detrás. En el almacén, el pedido, la orden a la máquina y la señal del sensor son etapas distintas.</p>
</aside>

## 3 sistemas, 3 tareas

![Recorrido del registro de un palé entre WMS, WCS y PLC](/yazilar/saha/palet-izi-es.svg)

- **WMS (gestión del almacén):** sabe qué palé va a qué pedido y dónde figura el stock.
- **WCS (control del almacén):** divide el pedido en tareas de transporte y ordena transelevador y transportador.
- **PLC (autómata programable):** mueve el motor, lee el sensor e informa «terminado» o «fallo».

Este reparto no es igual en todos los proyectos. En algunas instalaciones el software del proveedor del transelevador asume parte del WCS; en otras el WMS escribe las tareas directamente al transelevador. Abra la lista de mensajes de su proyecto antes de decidir responsabilidades con este esquema.

<aside class="anlati" aria-label="Ejemplo breve">
<p>En un restaurante la caja toma el pedido, el jefe de cocina reparte quién hace qué y cuándo, y la mano del cocinero enciende el fuego. En el almacén son el WMS, el WCS y el PLC.</p>
</aside>

## Un palé en una línea de tiempo

Los registros del palé P-000418, uno junto a otro:

| Hora | Registrado por | Registro | Estado |
|---|---|---|---|
| 09:14:02 | WMS | Pedido abierto, palé asignado | Existe |
| 09:14:05 | WMS → WCS | Tarea de extracción 7731 enviada | Existe |
| 09:14:06 | WCS | Tarea aceptada, asignada al pasillo 2 | Existe |
| 09:14:09 | WCS → PLC | Orden «recoger y dejar» al transelevador | Existe |
| 09:15:02 | PLC | Ciclo completo, palé en el punto de entrega K2 | Existe |
| 09:15:03 | PLC | El sensor B12 de entrada al transportador detectó el palé | **Falta** |
| 09:15:33 | WCS | Pasaron 30 segundos sin confirmación de entrega | Existe |
| – | WMS | Stock actualizado a «en zona de expedición» | **Falta** |

La primera fila que falta es la de 09:15:03. La del WMS también falta, pero es una consecuencia: el stock no se actualiza hasta confirmar la entrega. La búsqueda empieza en el sensor B12.

## Qué indica el primer hueco

| Primer registro que falta | Mire primero aquí | Pregunte a |
|---|---|---|
| No hay tarea en el WCS | Enlace WMS–WCS, mensajes rechazados | Equipo de software |
| No hay orden al transelevador | ¿Está cerrado el pasillo? ¿Hay una tarea delante? | Responsable del WCS |
| Ciclo sin terminar | Código de fallo; ¿sigue el palé en las horquillas? | Equipo del transelevador |
| No hay señal de entrega | Sensor, posición del palé, ¿funciona el transportador? | Transportador y control |
| Solo falta actualizar el stock | Respuesta WCS–WMS, registros duplicados | Equipo de software |

No cierre el registro a mano antes de mirar en el sitio. Puede que el palé esté en K2; si alguien escribe «expedido» en el WMS, el stock y la realidad se separan y el mismo palé aparece como sobrante en el próximo recuento.

## Tabla de mensajes

Nombre un responsable de cada mensaje antes de empezar las pruebas. Durante un fallo, esta tabla acorta la ronda de «por nuestra parte todo está bien»:

| Registro | Lo produce | Lo espera | Tiempo límite | ¿Quién comprueba después? |
|---|---|---|---:|---|
| Tarea de extracción | WMS | WCS | 10 s | Responsable del WMS |
| Orden al transelevador | WCS | PLC | 5 s | Responsable del WCS |
| Señal de entrega | PLC | WCS | 30 s | Equipo de control |
| Confirmación de stock | WCS | WMS | 10 s | Responsable del WCS |

En una cocina compartida sin turnos de fregar, cuando el fregadero está lleno todos son inocentes.

Los tiempos son ejemplos; tome los suyos de la lista de interfaces. Anote también la empresa de cada fila en la [matriz de alcance y responsabilidades](/es/glossary/interface-matrix).

## Qué anotar

- los números de palé, pedido y tarea juntos,
- la hora y el sistema del primer registro que falta,
- dónde se encontró el palé, con una foto,
- el arreglo provisional y la corrección definitiva en filas separadas,
- si hay una prueba de recepción en marcha, el código de la espera en el [registro de paradas](/es/posts/asrs-test-downtime-record).

Si las partes del sistema son nuevas para usted, empiece por [¿Qué es un AS/RS?](/es/posts/what-is-asrs-automated-warehouse).

## Preguntas frecuentes

**¿Y si los relojes de los sistemas no coinciden?**
Sincronícelos primero y anote la diferencia. Un desfase de solo 2 segundos entre 3 sistemas puede invertir el orden de los hechos.

**Si se repite el mismo fallo, ¿necesita cada palé su registro?**
Sí, aunque sea breve. 3 palés parados en un sensor comparten la causa, pero el número de repeticiones fija la prioridad del arreglo.

**¿Cambia el orden en un almacén sin WCS?**
Sí. Ponga en esa fila el software que guarda las tareas y las entregas. El orden de la búsqueda es el mismo: pedido, tarea, movimiento, entrega, stock.

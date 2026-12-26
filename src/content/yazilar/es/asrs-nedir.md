---
title: "Cómo se mueve un palé en un almacén automático"
seo: "¿Qué es un AS/RS? Explicado fácil"
description: "Siga un palé desde la entrada hasta su ubicación y vea qué hacen el WMS, el WCS, los transportadores y el transelevador."
answer: "Un AS/RS (ASRS) es un sistema automático de almacenamiento y recuperación: transelevadores o shuttles sobre carril, y no carretillas, guardan las cargas en ubicaciones asignadas y las sacan cuando se piden. Sus partes principales son la estantería de gran altura, las máquinas, los transportadores y el software. Los pasillos estrechos dan más palés en la misma parcela y menos manipulación; averías, mantenimiento y esperas afectan a la disponibilidad."
date: 2026-11-13
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, almacén automático, transelevador, almacén, conceptos básicos]
---

El palé se identifica en la entrada. El software elige una dirección. Un transportador lo lleva al punto de entrega y el transelevador lo coloca en su ubicación. Este artículo sigue esos 4 pasos en un sistema sobre carril.

El conjunto se llama **sistema automático de almacenamiento y recuperación (AS/RS)**, buscado también como ASRS. Guarda las cargas en ubicaciones asignadas y las saca cuando se piden.

## Primero, un almacén corriente

Un almacén clásico tiene estanterías con pasillos. Un carretillero coge un palé, entra en el pasillo, sube las horquillas y lo deja. Cuando se necesita el producto, vuelve a por él. La tienda del barrio funciona igual: quien sabe dónde está lo que busca no es la estantería, es el tendero. Si ese día está enfermo, le toca esperar.

Así hay 3 límites:

1. **Altura:** las carretillas trabajan bien hasta unos 10–12 metros.
2. **Ancho de pasillo:** tiene que permitir el giro de la carretilla, y eso es suelo perdido.
3. **Personas:** turnos de noche, fines de semana, errores, cansancio.

## Qué resuelve un AS/RS

En un AS/RS la estantería puede subir a **30–40 metros**. En lugar de carretillas, una máquina larga sobre carril recorre cada pasillo. Solo va y viene, sube y baja; como nunca gira, el pasillo puede ser muy estrecho. El ordenador sabe dónde está cada palé y le dice «pasillo 3, columna 47, nivel 18». La máquina va, lo coge y lo trae. En pocas palabras: le da al almacén unas coordenadas y un cartero que no se cansa.

Caben más palés en la misma parcela, hay menos manipulación y la dirección de cada palé está registrada. Averías, mantenimiento y esperas afectan a la disponibilidad.

## Partes de un AS/RS

- **Estantería (estructura de acero):** las ubicaciones de los palés. En algunos sistemas también sostiene el edificio, con fachada y cubierta fijadas a ella. Se llama **almacén autoportante**.
- **Transelevador:** mueve el palé a lo largo del pasillo y en altura a la vez. Rueda por un carril en el suelo y se guía por otro arriba. Lo normal es uno por pasillo.
- **Transportadores:** llevan el palé del muelle al punto de entrega.
- **Software (WMS y WCS):** el WMS guarda existencias y direcciones. El WCS coordina las tareas de transporte entre equipos. Es un reparto de ejemplo; el límite real depende de la integración. El camino de un registro entre los dos está en el [ejemplo de traza de palé](/es/posts/wms-wcs-plc-pallet-trace).

## El viaje de un palé

<div data-gorsel="palet"></div>

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Recorrido de un palé desde la entrada a la estantería y de la estantería a la salida"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Estantería</text><text x="250" y="220">Estantería</text><text x="310" y="106">Pasillo</text><text x="64" y="55">Entrada</text><text x="64" y="184">Salida</text></g></svg><figcaption>Vista en planta: la línea azul muestra la entrada y la naranja la salida.</figcaption></figure>

1. **Entrada:** una carretilla deja el palé en el transportador de entrada y se lee el código de barras.
2. **Control de gálibo:** se comprueban medidas y peso; un palé que sobresale o pesa de más se devuelve.
3. **Estación de entrada:** el palé espera a la máquina en la cabecera del pasillo.
4. **Transelevador:** se mueve en horizontal y vertical a la vez hasta la dirección del software.
5. **Ubicación:** el palé queda guardado y la dirección se escribe en existencias.
6. **Estación de salida:** la máquina no vuelve vacía; coge un palé cercano que sale y lo lleva a la cabecera. Es un **ciclo doble**.
7. **Expedición:** el palé llega al muelle por el transportador de salida.

## ¿Cuántas máquinas?

La estantería decide cuántos palés se guardan; el tiempo de ciclo, cuántos se mueven por hora. Ejemplo: entran 75 palés y salen 75 por hora, 150 movimientos. Si una máquina hace 25 ciclos dobles por hora, mueve 50 palés. Suponiendo que trabaja útil el 85 % del tiempo: 150 ÷ (50 × 0,85) = 3,5, es decir, al menos **4 máquinas**. Imagine el almacén como una botella y la máquina como el cuello. Por grande que sea la botella, la rapidez con que sale el agua la decide el cuello.

Si el mismo almacén necesita 6 pasillos para 55.000 palés, esta distribución pide 6 máquinas para 6 pasillos. Compruebe luego la hora punta: 6 × 50 × 0,85 = 255 movimientos, por encima de los 150 pedidos. En el caso contrario, pocos palés y muchos movimientos, se añaden pasillos por velocidad. El efecto de cada pasillo en el presupuesto está en la [comparación de 6 y 8 pasillos](/es/posts/what-drives-asrs-warehouse-cost#6-u-8-pasillos).

## Tipos de AS/RS

| Tipo | Mueve | En pocas palabras |
|---|---|---|
| **AS/RS de palés (transelevador)** | Palés | Estantería alta y pasillos estrechos; normalmente una máquina por pasillo. |
| **Miniload** | Cubetas, cartones, cajas | Versión ligera y rápida para piezas pequeñas; habitual en comercio electrónico y recambios. |
| **Sistema de shuttles** | Palés o cubetas | Vehículos pequeños (shuttles) sobre carriles en cada nivel, con elevadores entre niveles. Se elige cuando hay muchos movimientos por hora. |
| **AS/RS frigorífico** | Palés | A temperaturas como −25 °C reduce el tiempo que las personas pasan en los pasillos. |

## ¿A qué almacenes conviene?

Compare un AS/RS con un almacén convencional si responde «sí» a varias de estas preguntas:

- ¿Es caro el suelo o no hay sitio para ampliar?
- ¿Hay muchos movimientos de palés al día?
- ¿Tiene que funcionar 24/7?
- ¿Se necesita un ambiente controlado (frío, farmacia, alimentación)?
- ¿Salen caros los errores de envío?

Para un almacén que mueve pocos palés de vez en cuando suelen ser más económicas la estantería convencional y las carretillas. Nadie monta la cafetera de un bar en una casa donde se hacen 3 cafés al día.

## ¿Qué marca el presupuesto?

Un AS/RS une 3 trabajos: estructura de acero (estantería y a menudo edificio), maquinaria (transelevadores, transportadores) y software. Se suman el suelo, la cimentación, el fuego y el sismo de un edificio alto. Desglosé estas partidas en [cuánto cuestan 2 pasillos más](/es/posts/what-drives-asrs-warehouse-cost). Para un presupuesto aproximado de su proyecto, use la [herramienta de presupuesto de almacén automático](/es/tools/asrs-turnkey). Cuando un presupuesto se dispara, casi siempre se olvidaron el suelo, la cimentación y los incendios: todos hablan del precio de la máquina y nadie pregunta por el hormigón de debajo.

## 6 términos

- **Ciclo:** la máquina coge un palé, lo guarda y vuelve. «40 ciclos por hora» describe la capacidad.
- **Un fondo / doble fondo:** si se guardan 1 o 2 palés, uno detrás de otro.
- **Zona previa:** la zona de transportadores y controles donde se revisan los palés antes de entrar.
- **Control de gálibo:** una barrera de luz que detecta carga que sobresale; el palé que falla no entra en la estantería.
- **Disponibilidad:** la parte del tiempo previsto en que el sistema puede trabajar. El contrato fija el periodo de medida y qué paradas cuentan; no la confunda con el acceso a un palé.
- **WMS / WCS:** software de gestión de almacén / software de control que dirige las máquinas.

## Preguntas frecuentes

**¿Es lo mismo un AS/RS que un almacén automático?**
En el uso diario, normalmente sí. AS/RS, AS-RS y ASRS son formas de escribir la misma sigla. «Gran altura» solo describe un almacén con estanterías altas; no tiene por qué ser automático.

**¿En qué se diferencian un transelevador y una carretilla?**
La carretilla es un vehículo libre que conduce una persona. El transelevador va unido al carril de su pasillo y ejecuta las tareas que manda el software de control.

**¿Qué normas se aplican?**
EN 15512 y EN 15620 para la estantería, EN 528 para la máquina y FEM 9.851 para el tiempo de ciclo, entre otras. Las reuní con sus fuentes en la [guía de normas AS/RS](/es/posts/asrs-standards-guide-fem-en-vdi).

Como siguiente paso, [tipos de estanterías de almacén](/es/posts/warehouse-racking-system-types) compara el AS/RS con las demás. Mi experiencia en obra está en la [ficha del proyecto ÜÇGE DRS](/es/projects/ucge-drs).

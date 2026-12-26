---
title: "¿De quién es una parada de 15 minutos en una prueba AS/RS?"
seo: "Registro de paradas y disponibilidad en una prueba AS/RS"
description: "Separe una avería del transelevador de la espera de palés en una prueba de recepción de una hora y vea por qué las mismas paradas dan un 90 % con una regla y un 75 % con otra."
answer: "La respuesta está en la cláusula del contrato que define el límite de la prueba. Si el límite es solo el transelevador, la espera de palés en la entrada es externa y se resta del tiempo medido; si es todo el almacén, la misma espera cuenta como parada del sistema. Acuerde el inicio, el fin, la causa y el responsable de cada parada antes de que nadie calcule un porcentaje."
date: 2026-12-22
updated: 2026-12-26
category: Kalite
tags: [AS/RS, prueba de recepción, disponibilidad, almacén automático, transelevador, registros]
---

En una prueba de una hora el transelevador estuvo parado 5 minutos. Además esperó 10 minutos un palé en la entrada. ¿Qué cifra se pone en el informe?

Anote 2 cosas antes de calcular un porcentaje: dónde empieza y termina la prueba, y a quién corresponde cada parada. Los tiempos y porcentajes de abajo son de ejemplo y no proceden de ninguna instalación concreta.

## El límite de la prueba

Los mismos 10 minutos son espera externa o parada del sistema según dónde trace la línea. Si la comida llega tarde, ¿la culpa es del cocinero o del camarero? Si puntúa al cocinero, el servicio no es cosa suya; si puntúa el restaurante, el cliente pasó hambre igual.

![Límite de medición en una prueba AS/RS: solo el transelevador y todo el almacén](/yazilar/saha/test-siniri-es.svg)

- **Solo el transelevador:** empieza en el punto de entrega hacia el pasillo y termina en el punto de entrega de salida. El tiempo perdido porque no llegó un palé no es un fallo del transelevador.
- **Todo el almacén:** transportadores, control de gálibo, software de almacén y transelevador se miden juntos. Si la espera cae dentro de este límite, es parada.

## El registro de paradas

La prueba va de 10:00 a 11:00. El operador, el equipo de transportadores y el ingeniero de software llevan cada uno su registro:

| Código | Inicio–fin | Duración | Qué pasó | Anotado por |
|---|---|---:|---|---|
| D1 | 10:05–10:10 | 5 min | Error de posición de las horquillas, transelevador parado | Operador |
| D2 | 10:20–10:30 | 10 min | Sin palé en la entrada, transelevador listo y esperando | Operador |
| D3 | 10:22–10:26 | 4 min | No se recibió tarea nueva | Software |

Si suma las 3 filas salen 19 minutos. Pero D3 está dentro de D2: sin palé, el software no tenía tarea que dar. Los mismos minutos no se cuentan 2 veces, así que la parada total es de **15 minutos**. Conserve la fila D3 y anote al lado: «coincide con D2, no se suma». Si suenan a la vez el teléfono y el timbre, no ha perdido 5 minutos 2 veces, sino una.

## Un registro, 2 resultados

| | Regla A: solo el transelevador | Regla B: todo el almacén |
|---|---|---|
| Tiempo de observación | 60 min | 60 min |
| Espera externa excluida | 10 min (D2) | Ninguna |
| Tiempo en el denominador | 50 min | 60 min |
| Paradas contadas | 5 min (D1) | 15 min (D1 + D2) |
| Tiempo en marcha | 45 min | 45 min |
| **Disponibilidad** | **45 ÷ 50 = 90 %** | **45 ÷ 60 = 75 %** |

Los 2 resultados están bien calculados, pero responden a preguntas distintas. Si el informe solo dice «90 %», dentro de 6 meses nadie sabrá qué límite se usó.

## Compruebe el denominador

El error más común toma el numerador de una regla y el denominador de la otra. Si resta solo D1 y divide entre 60 minutos, obtiene (60 − 5) ÷ 60 = 91,7 %. Esa cifra no encaja en ninguna regla: la espera del palé ni se contó como parada ni se quitó del tiempo base. Es como apuntar a un alumno como ausente y además contarle un cero en la media: hay que elegir.

Use esta comprobación: **tiempo en marcha + paradas contadas + tiempo excluido = tiempo de observación.** La regla A da 45 + 5 + 10 = 60 y la regla B da 45 + 15 + 0 = 60. Si la suma no cuadra, deténgase antes del porcentaje.

## ¿Quién firma los tiempos?

Al terminar la prueba, haga firmar primero los tiempos y después el porcentaje:

1. Ponga los registros originales (transelevador, software, notas a mano) uno junto a otro con el mismo reloj.
2. Marque las filas que coinciden y redúzcalas a una sola duración.
3. Haga que los representantes de ambas partes acuerden la causa y el responsable de cada parada. Deje una fila discutida marcada como «en discusión».
4. Si una fila está en discusión, calcule el porcentaje de las 2 formas e incluya ambas en el informe.
5. Cite la cláusula del contrato que fija la duración de la prueba, el número de muestras y el porcentaje exigido.

Quien no acuerda antes del partido quién lleva el cronómetro tampoco se pondrá de acuerdo con el marcador.

Una prueba de una hora sirve para probar el propio registro. Para el porcentaje de recepción, use la duración del contrato o del método elegido. El artículo sobre [normas AS/RS](/es/posts/asrs-standards-guide-fem-en-vdi) explica en qué se diferencian FEM 9.222 y VDI 4486. Averiguar por qué llegó tarde el palé es otro trabajo; vea el [ejemplo de seguimiento de un palé](/es/posts/wms-wcs-plc-pallet-trace).

## Preguntas frecuentes

**¿El mantenimiento programado cuenta como parada?**
Depende del contrato. La mayoría de los métodos lo dejan fuera del tiempo de observación, pero anote las horas de todos modos por si hay una discusión posterior.

**¿Qué se escribe si en ese momento no se conoce la causa?**
Escriba «causa en estudio» y añada el código de fallo de la máquina. No anote una suposición; cierre la fila antes de firmar el informe.

**¿Disponibilidad es lo mismo que capacidad?**
No. La disponibilidad mide cuánto tiempo está el sistema listo para trabajar; la capacidad, cuántos palés mueve por hora. Un transelevador puede funcionar sin una sola parada y no llegar al objetivo de palés.

## Fuentes

- [FEM 9.222 (texto en inglés)](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- [VDI 4486: fiabilidad en intralogística](https://www.vdi.de/mitgliedschaft/vdi-richtlinien/details/vdi-4486-zuverlaessigkeit-in-der-intralogistik-leistungsverfuegbarkeit)

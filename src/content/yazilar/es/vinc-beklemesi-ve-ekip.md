---
title: "La grúa esperó 2 horas. ¿Y la cuadrilla?"
seo: "Espera de grúa, horas de trabajo y efecto en el programa"
description: "Separe horas de grúa, horas de trabajo y efecto en el programa en una parada de 2 horas. En el ejemplo la cuadrilla esperó 11,5 horas de trabajo, no 16."
answer: "La espera de la grúa, la de la cuadrilla y el retraso del proyecto son 3 cifras distintas. En el ejemplo la grúa estuvo parada 2 horas; 3 de los 8 trabajadores pasaron a otra tarea a la media hora, así que la cuadrilla esperó 11,5 horas de trabajo y no 16. Si el proyecto va con retraso depende de la holgura del trabajo sin terminar y solo se sabe al final del turno."
date: 2026-12-22
updated: 2026-12-26
category: Planlama
tags: [tiempo de espera, horas de trabajo, parte diario, camino crítico, grúa, montaje, ampliación de plazo]
---

El parte diario indica 120 minutos de espera. Mientras tanto, parte de la cuadrilla pasó a otro eje. ¿Qué se pone en la solicitud de plazo?

Las horas, la cuadrilla y el programa de este ejemplo son inventados. No se ha usado ningún registro de un proyecto concreto.

## El trabajo se paró a las 10:00

A las 12:00 la grúa volvió a funcionar. Es fácil escribir «2 horas perdidas» en el parte y seguir. Pero ¿cómo sabrá quien revise los partes de horas a fin de mes quién hizo qué en esas 2 horas? Si su mesa está lista 1 hora tarde, no se pierde solo 1 hora: la pérdida crece con la gente que espera.

## 3 personas cambiaron de tarea

La primera media hora esperaron los 8. A las 10:30 se asignó a 3 de ellos otro trabajo previsto para el mismo turno. Los 5 restantes esperaron hasta el mediodía. El gruista no se cuenta en esta cuadrilla de 8.

| Hora | Esperando | Duración | Espera total |
|---|---:|---:|---:|
| 10:00–10:30 | 8 personas | 0,5 h | 4 horas de trabajo |
| 10:30–12:00 | 5 personas | 1,5 h | 7,5 horas de trabajo |
| **Total** | | **2 h** | **11,5 horas de trabajo** |

## ¿Y si hubiéramos escrito 16?

Habríamos sumado las 4,5 horas de trabajo que 3 personas dedicaron a otra cosa. Por eso «espera de la grúa: 2 horas» y «espera de la cuadrilla: 11,5 horas de trabajo» van en líneas separadas. Tampoco deben contarse 2 veces otras paradas del mismo periodo.

## Paradas que coinciden

Esa mañana, entre las 11:15 y las 11:45, el viento también superó el límite de izado. La grúa ya estaba averiada. Las 2 causas van en el parte; el tiempo se cuenta una vez:

| Causa | Inicio–fin | Duración | Sumado a la espera de la grúa | Sumado a la espera de la cuadrilla |
|---|---|---:|---:|---:|
| Avería de la grúa | 10:00–12:00 | 2 h | 2 h | 11,5 horas de trabajo |
| Límite de viento | 11:15–11:45 | 0,5 h | 0 (coincide con la avería) | 0 (coincide con la avería) |
| **Anotado en el parte** | 10:00–12:00 | | **2 h** | **11,5 horas de trabajo** |

Es como si cae un árbol en una carretera ya cortada. Hay 2 motivos, pero un solo tiempo de corte.

Conserve de todos modos la fila del viento. Aun con la grúa en marcha no se habría izado nada durante media hora, y quien revise la solicitud lo preguntará.

## ¿Se movió la fecha final?

Para saberlo, mire cuántos izados se completaron al final del turno y cuándo pudo empezar la actividad siguiente. Abra el programa vigente. ¿Tenía holgura el trabajo? ¿Se terminó lo pendiente en el turno siguiente? Sin esos datos, no anote 2 horas como retraso del proyecto. Quien sale al aeropuerto con 2 horas de margen ni nota un atasco de 40 minutos; quien sale justo pierde el vuelo. El atasco es el mismo.

Las mismas 2 horas pueden tener 3 resultados. Digamos que había 24 izados previstos y se hicieron 20 al final del turno:

| Situación | ¿Qué pasó al día siguiente? | Efecto en la fecha final |
|---|---|---|
| Los 4 izados restantes se hicieron esa tarde | La actividad siguiente empezó a tiempo | Ninguno |
| 4 izados quedaron para la mañana, la actividad tiene 1 día de holgura | Se gastó parte de la holgura | Ninguno; queda menos holgura |
| 4 izados quedaron para la mañana, la actividad es crítica | La actividad siguiente empezó medio día tarde | Medio día, salvo que se acorte el trabajo posterior |

La ampliación de plazo se discute en el tercer caso. En el segundo la fecha final no se mueve, pero anote la holgura gastada; la próxima parada puede necesitarla. Cómo se hallan la holgura y el camino crítico se explica en [programa de obra y camino crítico](/es/posts/construction-schedule-and-critical-path).

## Qué escribir en el parte

> Sin izados entre las 10:00 y las 12:00. 3 personas pasaron a otro trabajo a las 10:30. Grúa en marcha desde las 12:00. Espera de la cuadrilla: 11,5 horas de trabajo. El efecto en el programa se valorará al final del turno.

Junto a esa línea, añada:

- cómo está alquilada la grúa (por horas o por meses) y el número del parte de avería,
- los nombres de las 3 personas que cambiaron y el eje en que trabajaron,
- los izados previstos y hechos al final del turno,
- quién valorará el efecto en el programa y qué día.

Use la [plantilla de parte diario](/es/templates/daily-site-report) para el registro y el [programa a 3 semanas](/es/templates/three-week-look-ahead) para reprogramar los 4 izados pendientes.

## Preguntas frecuentes

**¿La espera de la cuadrilla va directamente a una reclamación económica?**
Las horas de trabajo son una cantidad, no un coste. La causa de la parada y la cláusula de esperas del contrato deciden si se pagan. Anote la cantidad y tome el precio del contrato.

**¿Por qué no se cuenta el gruista?**
En este ejemplo va incluido en el alquiler de la grúa. Si el suyo se paga aparte, póngalo en otra línea; sumarlo a la cuadrilla podría suponer pagarlo 2 veces.

**¿Hay que anotar también las paradas cortas?**
Sí. 5 paradas de 10 minutos parecen poca cosa una a una, pero juntas son cerca de una décima parte de un turno de 8 horas. Acuerde un mínimo con su equipo y aplique el mismo cada día.

## Fuentes

- [GAO Schedule Assessment Guide: holgura y camino crítico](https://www.gao.gov/assets/d1689G.pdf)

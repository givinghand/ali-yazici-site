---
title: "Cómo influye la holgura en un ciclo de planta de 15 días"
seo: "El camino crítico en el programa"
description: "Calcule la holgura de un programa de planta de 15 días y compare cómo un retraso en encofrado o instalaciones mueve la fecha final."
answer: "Un retraso menor que la holgura de una actividad no mueve la fecha final si lo demás sigue igual. En el ejemplo, preparar los pasatubos tiene 4 días de holgura, así que 2 días de retraso dejan el final en el día 15. El encofrado está en el camino crítico y el mismo retraso lleva el final al día 17. El camino crítico es la cadena de actividades con holgura total cero."
date: 2026-05-15
updated: 2026-12-26
tags: [programa de obra, camino crítico, CPM, Primavera, planificación]
---

En nuestro ejemplo, la estructura de una planta se divide en 6 actividades y dura 15 días. Los pasatubos de instalaciones tienen 4 días de holgura: pueden retrasarse 4 días sin cambiar la fecha final. Si lo demás sigue igual, 2 días de retraso ahí no cambian la fecha final. Aplique el mismo retraso a una actividad crítica: si el encofrado llega 2 días tarde, la planta termina el día 17. Usted hace esa cuenta cada mañana: si el café tarda 5 minutos más, se lo toma por el camino; si pierde el autobús por 5 minutos, se le corre el día.

El programa muestra qué actividades se pueden retrasar sin mover el final, siempre que [la lógica y los calendarios estén al día](https://www.gao.gov/assets/d1689G.pdf).

<aside class="anlati" aria-label="Ejemplo breve">
<p>Antes de salir hay que encontrar la llave del coche; cargar más rápido la segunda maleta no le hará llegar antes sin ella. No todos los retrasos del programa mueven igual la fecha final.</p>
</aside>

## 1. Estructura de desglose (EDT)

Primero se divide el trabajo en partes manejables: bloque → planta → grupo de trabajo. El desglose no debe ser ni muy grueso ni muy fino. Por regla general, una actividad tiene el tamaño que una cuadrilla termina **en unos días o unas semanas**. Si el mismo desglose coincide con los códigos de coste, luego es más fácil unir avance y costes.

## 2. Dependencias

Se define qué va antes y qué va después de cada actividad. La mayoría son relaciones «fin-inicio» (no se hormigona antes de terminar el encofrado), pero un programa realista necesita también «inicio-inicio» y desfases: mientras la estructura sube una planta, en la de abajo pueden empezar los muros. Una actividad sin predecesora ni sucesora (salvo el principio y el final) es una señal de aviso.

## 3. Estimar la duración

Duración = cantidad ÷ (número de cuadrillas × rendimiento de la cuadrilla). Aquí se vuelven a usar los rendimientos de la medición y del [análisis de precio unitario](/es/posts/how-to-do-unit-rate-analysis). Lo que «no tiene trabajo pero consume tiempo», como el clima, el curado, las aprobaciones y las citas de inspección, también entra en el programa como actividad propia.

## 4. El camino crítico

El camino crítico es la cadena de actividades de principio a fin **con holgura total cero**. Sin fechas impuestas ni calendarios distintos, cada día de retraso en esa cadena empuja el final un día. En la práctica hay que vigilar también las actividades «casi críticas», con pocos días de holgura; un pequeño contratiempo las vuelve críticas. En la cena todos esperan el asado y nadie espera la ensalada. El camino crítico es el asado.

### Ejemplo con 6 actividades

Divida la estructura de una planta en 6 actividades. Las duraciones son días laborables y la primera empieza al final del día 0. IT y FT son inicio y fin más tempranos; IA y FA, inicio y fin más tardíos.

| Actividad | Predecesora | Duración | IT | FT | IA | FA | Holgura |
|---|---|---:|---:|---:|---:|---:|---:|
| A Armadura de pilares y muros | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Hormigón de pilares y muros | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Encofrado del forjado | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Preparación de pasatubos | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Armadura del forjado y fijación de pasatubos | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Hormigón del forjado | E | 1 | 14 | 15 | 14 | 15 | **0** |

<div data-gorsel="ag"></div>

**Cálculo hacia delante:** IT es el mayor FT de las predecesoras; FT = IT + duración. E espera a C (10) y a D (6), así que empieza el día 10. **Cálculo hacia atrás:** FA es el menor IA de las sucesoras; IA = FA − duración. **Holgura total** = inicio más tardío (IA) − inicio más temprano (IT); es el tiempo que se puede usar sin cambiar el final. **Holgura libre** es el retraso que no afecta al inicio más temprano de la actividad siguiente: en D son 10 − 6 = 4 días. El [ejemplo de la espera de grúa](/es/posts/crane-waiting-time-and-crew) muestra 3 resultados de una parada de 2 horas según la holgura.

El camino crítico es **A–B–C–E–F** y la planta dura 15 días. Si los pasatubos se retrasan 4 días, la planta no se retrasa; al quinto día el camino crítico pasa por D. 2 días de retraso en el encofrado llevan el final al día 17.

Pase las actividades de A–B–C–E–F con su personal a la **[plantilla del programa a 3 semanas](/sablonlar/three-week-look-ahead.xlsx)**, anote lo ocurrido por horas en el [parte diario](/es/posts/daily-site-report-guide) y lea su valor a fin de mes con el [valor ganado](/es/posts/earned-value-analysis-evm).

<aside class="anlati" aria-label="Ejemplo breve">
<p>Si corta la ensalada cinco minutos tarde, nadie lo nota; si pone el arroz cinco minutos tarde, la cena se retrasa cinco. El arroz está en la ruta crítica; la ensalada tiene holgura.</p>
</aside>

## 5. Nivelación de recursos

Un programa correcto en sus dependencias no se puede ejecutar si pide 3 cuadrillas de encofrado la misma semana. Al cargar recursos limitados, como cuadrillas y grúas, aparece la duración realista. En edificios altos, la grúa torre suele ser la verdadera limitación.

2 ejemplos con las mismas 6 actividades. En el primero la cuadrilla de instalaciones está en otra planta hasta el día 5; en el segundo la de encofrado llega 2 días tarde:

| Nivelación | Antes | Después | Final de la planta |
|---|---|---|---|
| D se mueve 2 días | Días 3–6 | Días 5–8 | Sigue en el día 15, la holgura baja de 4 días a 2 |
| C se mueve 2 días | Días 5–10 | Días 7–12 | Pasa del día 15 al **día 17** |

## 6. Línea base y actualización

El programa aprobado se congela como **línea base**. Después, cada semana o cada mes, se anotan las fechas reales de inicio y fin y las duraciones que quedan. Comparar la línea base con el programa actual muestra dónde empezó el retraso y se adjunta a las peticiones de ampliación. Si no apunta su peso el primer día de la dieta, a los 2 meses no sabrá cuánto ha perdido.

## Errores habituales

- Fijar la fecha final y ocultar así el camino crítico.
- Dejar fuera del programa la aprobación de planos y la compra de materiales.
- Actualizar el programa solo para el informe, sin hablar con la obra.

## Lista de comprobación

- ¿Cada actividad tiene al menos una predecesora y una sucesora (sin cabos sueltos)?
- ¿Las duraciones permiten que una cuadrilla termine en unos días o unas semanas?
- ¿Figuran como actividades las entregas, los plazos de aprobación y las inspecciones?
- ¿Es lógico el camino crítico o lo crean fechas fijas de forma artificial?
- ¿Se ha guardado una línea base y acordado la frecuencia de actualización?
- ¿El histograma de recursos mantiene el personal en un nivel que la obra admite?

## Preguntas frecuentes

**¿Cómo se encuentra el camino crítico?**
El cálculo hacia delante da el inicio y el fin más tempranos de cada actividad, y el cálculo hacia atrás los más tardíos. Las actividades cuyas fechas coinciden, es decir, con holgura cero, forman el camino crítico. El programa informático lo hace solo; lo importante es introducir bien las dependencias.

**¿De quién es la holgura?**
Si el contrato no dice nada, se discute. En la práctica muchos contratos consideran que la holgura es del proyecto, así que la aprovecha quien la usa primero. Aclare esta cláusula antes de firmar.

**¿Cada cuánto se actualiza el programa?**
Normalmente cada mes, junto con la certificación; cada 2 semanas en trabajos rápidos. En cada actualización se anotan fechas reales, se reestiman las duraciones que quedan y se compara con la línea base.

**¿Primavera o MS Project?**
Primavera P6 es habitual en proyectos grandes con muchas partes y MS Project en los medianos. En los dos, el resultado depende del desglose, las dependencias y las actualizaciones que usted introduce.

El paso del programa al gasto mensual está en [el artículo sobre flujo de caja y curva S](/es/posts/cash-flow-and-s-curve).

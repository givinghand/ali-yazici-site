---
title: "Un modelo de costes preliminar para almacenes automáticos autoportantes"
description: "Coste estimado de un almacén automático de 4 pasillos en 17 partidas. Revise los supuestos del modelo y los trabajos que quedan fuera."
type: Makale
venue: "Documento de trabajo, AKY Technical Report Series"
series: "AKY-TR-2026-01"
version: "0.4"
date: 2026-12-18
updated: 2026-12-21
finding: "En el ejemplo de 4 pasillos y 3.000 toneladas de acero, el 61 % del coste viene de la estructura de acero. En este caso el coste reaccionó sobre todo al número de pasillos y a las toneladas de acero."
scope: "Estimación previa a la licitación. Sin suelo, losa de cimentación, edificio de oficinas, cubierta y fachada, ingeniería, beneficio ni IVA."
next: "La versión 0.5 llegará cuando los coeficientes se hayan comparado con los costes reales de al menos 3 proyectos terminados."
changelog:
  - "0.4 · 21/12/2026 · El caso se rehízo en la versión v11 de la herramienta y se compararon los 2 resultados; se fijaron la fecha de precios y las exclusiones; se corrigió el texto sobre la retención del IVA. El 22/12/2026 se revisaron título, resumen y términos; el cálculo y los resultados no cambiaron."
  - "0.3 · 18/12/2026 · Primer texto publicado."
authors: ["Ali K. Yazıcı"]
abstract: "Este trabajo presenta un modelo de costes preliminar, previo a la licitación, para sistemas de almacenamiento automático autoportantes (AS/RS). Con 3.000 toneladas de acero y 4 pasillos, el modelo da unos 10,3 millones de euros para 17 partidas: 1.839 € por m² de planta y 468 € por posición de palé, con el 61 % del importe en la estructura de acero. No incluye beneficio, IVA ni los trabajos fuera de alcance. El cálculo v11, de alcance más amplio, da unos 11,88 millones de euros con los mismos datos. Las partidas en liras se actualizan con el índice de precios al consumo, el índice turco de precios al productor (Yİ-ÜFE) y el cambio del euro del banco central. En este caso el coste reaccionó sobre todo al número de pasillos y a las toneladas de acero: subió un 12,8 % al pasar de 4 a 6 pasillos y un 10,4 % al pasar de 3.000 a 3.500 t, con los demás datos constantes. La comparación con costes reales aún no ha terminado."
keywords: ["AS/RS", "almacén automático", "edificio autoportante", "estimación de costes", "modelo de costes preliminar", "estado de mediciones", "transelevador", "actualización de precios"]
tags: [ASRS, coste, almacén]
lang: es
wip: true
draft: false
---

## Introducción

Los sistemas de almacenamiento automático (AS/RS) pueden ofrecer más posiciones de palé que un almacén convencional en la misma parcela. Se usan en logística, alimentación, farmacia y comercio. En gran altura, la estantería suele ser también la estructura del edificio: la cubierta y la fachada se fijan directamente a los bastidores. En el sector se llama edificio *autoportante* (en inglés, *rack-supported* o *rack-clad*).

Al principio de una decisión de inversión, el cliente y el contratista suelen tener solo una capacidad objetivo, una distribución aproximada y unas toneladas de acero estimadas. Reunir ofertas de proveedores lleva semanas, pero la aprobación del presupuesto pide una cifra defendible y desglosada por partidas. Este trabajo presenta un modelo de costes con pocos datos, desglose visible y coeficientes que se pueden seguir uno a uno.

El modelo es el método de la primera versión de la [herramienta de presupuesto para almacenes automáticos](/es/tools/asrs-turnkey) publicada en la web del autor. Este trabajo recoge sus razones, supuestos y límites. Desde entonces la herramienta ha pasado de 17 partidas a más de 100; la diferencia entre las 2 versiones para el mismo caso está en [Comparación con v11](#comparación-con-v11).

<aside class="anlati" aria-label="Ejemplo breve">
<p>Va a renovar la cocina y el carpintero, el instalador de la encimera y el fontanero aún no han dado precio. Aun así, anota cada trabajo en su propia línea y arma un primer total con las medidas conocidas y los precios actuales.</p>
</aside>

## Alcance y definiciones

**Alcance del coste.** El resultado es un coste de inversión para un alcance definido. El modelo cubre la fabricación y el montaje de la estructura de acero de la estantería, transelevadores y transportadores, carril de suelo e infraestructura eléctrica, anclaje y mortero de nivelación, detección y extinción de incendios, software, ingeniería, dirección del proyecto, transporte y puesta en marcha. Quedan fuera el suelo, la mejora del terreno, la losa de cimentación y las oficinas; en el caso de ejemplo también están desactivadas la cubierta, la fachada y la ingeniería.

**Clase de estimación.** Es una estimación previa a la licitación: aparte de la capacidad objetivo, una distribución aproximada y las toneladas, no hay proyecto definido. La práctica recomendada 18R-97 de la AACE se escribió para la industria de procesos [1], así que no he asignado a este modelo ninguna de sus clases ni rangos de precisión. El margen de error propio se dará cuando se haya comparado con proyectos terminados.

**Moneda.** Los equipos de automatización y el acero se cotizan en euros en el mercado europeo, por eso el euro es la moneda base. La mano de obra y los servicios locales se calculan en liras turcas y se convierten al cambio del periodo.

## Método

### Datos de entrada

El modelo usa 3 grupos de datos:

1. **Geometría y capacidad:** número de pasillos *n*, toneladas de acero *T*, largo y ancho de la planta (*L*, *W*), altura *H*, posiciones de palé, número de puntales y anclajes por puntal, longitud de carril de suelo.
2. **Opciones técnicas:** tipo de almacén, forma de la planta, grado de acero (S235–S460), protección contra la corrosión, clase de tornillo, frecuencia del arriostramiento sísmico, tipo de transelevador, tipo de transportador y densidad de transferencias, alcance del software, tipo de suelo y mortero, sistema contra incendios, régimen de turnos.
3. **Datos económicos:** IPC, Yİ-ÜFE y cambio del euro (actuales o supuestos), margen de beneficio, tipo de IVA y de retención.

Si falta un dato, el modelo marca la partida como «FALTAN DATOS» en lugar de poner cero, de modo que un olvido no puede bajar el total sin que se note.

### Desglose de costes

El coste total se reparte en 17 partidas y 4 grupos (tabla 1). El precio unitario de cada partida sale de una tabla de coeficientes y su cantidad se deduce de los datos. Cada partida lleva además una *fuente*: oferta de proveedor, valor real de un proyecto anterior, estimación sin verificar o sin rellenar. Con ellas se indica qué parte del coste total se apoya en datos verificados.

<div class="tbl-cap">Tabla 1. Estructura del estado de mediciones (BOQ)</div>

| Grupo | Partida | Descripción | Unidad |
|---|---|---|---|
| 1. Estructura de acero | 1.01 | Acero (fabricación, recubrimiento, tornillos) | t |
| | 1.02 | Mano de obra de montaje (cuadrillas, grúas, consumibles) | día-persona |
| 2. Automatización | 2.01 | Transelevador | ud. |
| | 2.02 | Transportadores | m |
| | 2.03 | Carril de suelo y línea de alimentación | m |
| | 2.04 | Electricidad, cuadros y cableado | pasillo |
| 3. Obra civil, envolvente, incendios | 3.01–3.02 | Anclajes químicos (material, mano de obra) | ud. |
| | 3.03–3.04 | Mortero bajo puntales (material, mano de obra) | puntal |
| | 3.05 | Detección y rociadores (ESFR, en estantería) | m² |
| | 3.06 | Cubierta y fachada (envolvente sobre estantería) | m² |
| 4. Software, gestión, riesgo | 4.01 | Software WMS / WCS / PLC | pasillo |
| | 4.02 | Ingeniería y cálculo de estructura | a tanto alzado |
| | 4.03 | Dirección y supervisión del proyecto | mes |
| | 4.04 | Transporte, FAT/SAT y puesta en marcha | t |
| | 4.05 | Gastos generales, seguros y riesgo | a tanto alzado |

### Precio unitario del acero

El precio de la tonelada es el precio base del S235 por un factor de grado, más los recargos de recubrimiento y tornillos:

<div class="eq"><span><i>c</i><sub>s</sub> = <i>p</i><sub>0</sub> · <i>k</i><sub>acero</sub> + Δ<sub>recubrimiento</sub> + Δ<sub>tornillos</sub></span><span class="eqn">(1)</span></div>

con *p*<sub>0</sub> = 1.350 €/t. El factor de grado es 1,00 para S235, 1,09 para S355 y 1,16 para S420/S460. El recubrimiento suma 140 €/t en acero pregalvanizado y 340 €/t en galvanizado en caliente; los tornillos suman 65 €/t en clase 8.8 electrocincada. Los elementos de la estantería se calculan según EN 15512 [2] y, en zona sísmica, según EN 16681 [3] y FEM 10.2.08 [4]. Por eso la frecuencia del arriostramiento actúa sobre la mano de obra y las toneladas, no sobre el precio del acero.

### Mano de obra de montaje

La mano de obra se calcula en días-persona (*N*): toneladas de acero por rendimiento de montaje, con un factor de escala:

<div class="eq"><span><i>β</i> = <i>k</i><sub>tipo</sub> · <i>k</i><sub>forma</sub> · ( 0,7 + 0,3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>N</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

donde *e* = 3,15 días-persona/t y *t*<sub>0</sub> = 900 t por pasillo. Al crecer las toneladas por pasillo (proyectos grandes), *β* baja y también la mano de obra por tonelada. Los días-persona se reparten entre 5 cuadrillas (tabla 2). Para cada una el modelo calcula también la plantilla punta, un factor de rotación, las herramientas de par y las plataformas; la frecuencia del arriostramiento solo multiplica la cuadrilla 2, que monta los arriostramientos entre módulos.

<div class="tbl-cap">Tabla 2. Cuadrillas de montaje y reparto de días-persona</div>

| N.º | Cuadrilla | Parte |
|---|---|---|
| 1 | Premontaje y apriete de módulos | 0,28 |
| 2 | Arriostramiento entre módulos (sísmico, acceso) | 0,30 |
| 3 | Atornillado restante y apriete con par | 0,20 |
| 4 | Replanteo y preparación de puntales | 0,10 |
| 5 | Premontaje de puntales | 0,12 |

Se suman los gruistas, los ayudantes de topografía y carretilla, el alquiler de grúa torre o móvil y la herramienta manual. La duración es el total de días-persona dividido por una capacidad mensual tipo de 1.440, con un mínimo de 3 meses. Se supone una grúa por cada 2 pasillos.

### Partidas de automatización

El precio del transelevador parte de 380.000 € para una máquina de palés de simple fondo y se multiplica por el tipo de máquina (doble fondo ×1,18, bicolumna rápida ×1,32) y por el factor del tipo de almacén. El modelo supone un transelevador por pasillo. Los tiempos de ciclo y las reglas de cálculo están en FEM 9.851 [5] y FEM 9.831 [6]; esta versión no pide el tiempo de ciclo y supone que el número de pasillos cubre la capacidad objetivo. El transportador parte de 1.650 €/m, por los factores de tipo y de densidad de transferencias.

### Actualización por índice y cambio

Los precios de mano de obra y servicios en liras se actualizan desde el mes base del modelo hasta el último mes publicado. La mano de obra sigue la media simple del IPC y la subida del salario mínimo; partidas como alojamiento y consumibles siguen el índice turco de precios al productor (Yİ-ÜFE):

<div class="eq"><span><i>ε</i><sub>mano de obra</sub> = 0,5 · ( IPC<sub>t</sub> / IPC<sub>0</sub> ) + 0,5 · ( SM<sub>t</sub> / SM<sub>0</sub> )</span><span class="eqn">(4)</span></div>

donde SM es el salario mínimo, el subíndice 0 el mes base y *t* el último mes publicado. Los importes actualizados se convierten al cambio vendedor del euro del banco central de Turquía; si no está disponible el del día, se usa el último publicado. Tras firmar, la revisión de precios de la obra pública en Turquía tiene sus propias reglas [7]; el modelo no las aplica y solo refleja el cambio hasta la fecha de licitación.

### Gastos generales, beneficio e impuesto

A la suma de partidas se añade un 5 % para gastos generales, seguros (CAR/EAR) e imprevistos. El margen de beneficio lo elige el usuario. El IVA se calcula sobre la base completa. La retención no reduce ese importe ni el coste de la obra; solo decide quién paga el impuesto: en obras con retención de 4/10, el comprador ingresa 8 puntos del 20 % de IVA directamente en Hacienda y el contratista recibe 12 puntos. Ese reparto pertenece al cobro y a la tesorería, no al coste total.

## Ejemplo de aplicación

El modelo se ejecutó con el caso de la tabla 3. El caso es hipotético y no representa ningún proyecto concreto. Los precios son del 18/12/2026: índices en base (×1,00) y cambio de 55,00 TL/€. Quedan fuera la cubierta, la fachada y la ingeniería, y también el suelo, la mejora del terreno, la losa, las oficinas, el beneficio y el IVA.

<div class="tbl-cap">Tabla 3. Datos del caso</div>

| Dato | Valor |
|---|---|
| Tipo de almacén / pasillos | AS/RS de palés / 4 |
| Toneladas, grado, recubrimiento | 3.000 t, S355, pregalvanizado |
| Planta, altura | 140 m × 40 m, 32 m |
| Posiciones / puntales | 22.000 / 1.400 (4 anclajes por puntal) |
| Transportador / carril de suelo | 350 m de transportador de palés / 560 m |
| Transelevador / software / incendios | Simple fondo / WCS + ERP / techo + estantería |
| Turnos | Doble turno con domingo y horas extra |
| Fecha de precios / cambio | 18/12/2026 / 55,00 TL/€ |
| Exclusiones | Cubierta y fachada, ingeniería, losa, suelo, oficinas, beneficio, IVA |

La tabla 4 resume los resultados por grupo. El coste total sin beneficio ni IVA es de 10.298.226 € (unos 566,4 millones de TL a 55,00 TL/€). El montaje requiere 10.017 días-persona en unos 7 meses.

<div class="tbl-cap">Tabla 4. Resultados del caso (sin beneficio ni IVA)</div>

| Grupo | Importe (€) | Parte |
|---|---:|---:|
| 1. Estructura de acero | 6.288.570 | 61,1 % |
| 2. Automatización y transportadores | 2.351.100 | 22,8 % |
| 3. Obra civil, envolvente e incendios | 625.164 | 6,1 % |
| 4. Software, gestión y riesgo | 1.033.392 | 10,0 % |
| **Total** | **10.298.226** | **100 %** |
| Coste por m² de planta | 1.839 €/m² | |
| Coste por posición de palé | 468 €/palé | |

El 61 % de la estructura de acero muestra que en este caso el coste depende sobre todo de las toneladas. Con cubierta, fachada e ingeniería, esa parte bajaría algo.

## Comparación con v11

El mismo caso se calculó también en la versión v11 de la herramienta. Toneladas, pasillos, planta, palés, puntales, carril, transportador y el cambio de 55,00 TL/€ son idénticos; la envolvente y la ingeniería están desactivadas. Con esos datos la herramienta da 11.878.847 €, es decir, 1.580.621 € (15,3 %) más que este trabajo.

<div class="tbl-cap">Tabla 5. 2 versiones, mismo caso (sin beneficio ni IVA)</div>

| Indicador | Este trabajo (17 partidas) | Herramienta v11 (109 partidas) |
|---|---:|---:|
| Coste total | 10.298.226 € | 11.878.847 € |
| Mano de obra de montaje | 10.017 días-persona | 10.017 días-persona |
| Duración del montaje | unos 7 meses | 10 meses |
| Parte del acero y su montaje | 61,1 % | 43,2 % |
| Partidas financieras | 5 % de gastos generales y riesgo | 1.122.276 € (seguros, avales, financiación, riesgo de cambio, imprevistos) |
| Implantación y gastos de obra | dentro de otras partidas | 1.007.983 € en partidas propias |

La diferencia no viene de las toneladas ni del rendimiento; los días-persona son los mismos. La herramienta valora por separado gastos generales y riesgo, implantación, gastos de obra y ensayos, donde este trabajo usa un solo porcentaje. Además deduce la duración del número de grúas y su capacidad mensual, lo que da un programa más largo. La parte del acero baja al 43 % por el mismo motivo: el acero no es más barato, las partidas de al lado se han hecho visibles. Las partidas en liras siguen los índices actuales, así que el resultado cambia con el tiempo; la cifra de aquí es del 21/12/2026. La versión v13 (22/12/2026) rehace las partidas de transelevador y edificio con las fichas de precios de una auditoría técnica independiente y liga puertas, muelles y transporte de equipos al tamaño del proyecto. Desde el 24/12/2026 deja fuera del alcance AS/RS la losa, la protección contra incendios, la infraestructura eléctrica y la envolvente. Por eso los mismos datos (simple fondo, 14 niveles) dieron 10.300.867 € el 24/12/2026 (proyecto de referencia ajustado a 30 m de altura de alero); la tabla 5 conserva los valores de v11. Con estos datos la herramienta avisa también de que la capacidad y las toneladas no casan con la geometría: es, en números, la segunda limitación de más abajo.

## Análisis de sensibilidad

Se cambió cada dato por separado y se anotó la variación del coste total (tabla 6), con los demás en los valores del caso. El análisis usa el modelo de 17 partidas.

<div class="tbl-cap">Tabla 6. Sensibilidad, un dato cada vez (coste total, €)</div>

| Cambio | Total (€) | Diferencia |
|---|---:|---:|
| Pasillos 4 → 6 | 11.613.472 | +12,8 % |
| Toneladas de acero 3.000 → 3.500 t | 11.374.057 | +10,4 % |
| Toneladas de acero 3.000 → 2.500 t | 9.228.137 | −10,4 % |
| Recubrimiento: galvanizado en caliente | 10.928.226 | +6,1 % |
| IPC +25 % | 10.618.998 | +3,1 % |
| Transelevador: doble fondo | 10.585.506 | +2,8 % |
| Arriostramiento sísmico en cada eje | 10.452.857 | +1,5 % |
| Cambio 55 → 50 TL/€ | 10.427.741 | +1,3 % |
| Turnos: solo de día | 10.159.139 | −1,3 % |
| Cambio 55 → 70 TL/€ | 10.020.692 | −2,7 % |
| Grado de acero: S235 | 9.915.501 | −3,7 % |

En este caso el coste reaccionó sobre todo al número de pasillos y a las toneladas. Los pasillos pasaron de 4 a 6 y las toneladas de 3.000 t a 2.500 y 3.500 t, con los demás datos en los valores de la tabla 3. Los rangos son distintos, así que los porcentajes no son un orden directo de influencia. El cambio actúa al revés: el total en euros *baja* cuando la lira se debilita, porque la mano de obra y los servicios locales siguen índices que suben más despacio que el cambio. Esto solo vale a corto plazo, mientras los índices van con retraso; en proyectos reales conviene probar índice y cambio juntos.

## Discusión y límites

La limitación principal es el origen de los coeficientes. Todos los valores de la tabla llevan hoy la etiqueta «estimación sin verificar», así que la parte del coste apoyada en datos verificados es del 0 % en este caso. Los resultados sirven para comparar y probar casos, no como cifra de presupuesto directa.

En segundo lugar, el modelo no une capacidad y geometría. Toneladas, pasillos y palés son datos independientes, cuando en realidad dependen de la altura, el tamaño del palé y la clase de carga. En tercer lugar, el número de transelevadores sale solo de los pasillos; aún no se tienen en cuenta el rendimiento por hora ni los tiempos de ciclo.

Por último, las tolerancias de planitud del suelo (EN 15620 [8]) y su efecto en el coste del hormigón quedan fuera del modelo. En edificios autoportantes eso va en un presupuesto de obra civil aparte.

## Próximos pasos

Trabajo previsto para versiones posteriores:

1. Ajustar los coeficientes con los costes reales de al menos 3 proyectos terminados e indicar la parte de datos verificados.
2. Añadir un submodelo que estime las toneladas según tamaño de palé, clase de carga y altura.
3. Deducir el número de máquinas del rendimiento por hora con las reglas de ciclo de FEM 9.851.
4. Sustituir la estimación única por un rango obtenido con simulación de Montecarlo.
5. Repetir el análisis de sensibilidad con la estructura de partidas de v11.

## Referencias

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brussels: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brussels: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brussels: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brussels: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brussels: Fédération Européenne de la Manutention.
7. Consejo de Ministros de la República de Turquía. *Yapım İşleri Fiyat Farkı Esasları* (principios de revisión de precios de obra). Boletín Oficial, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brussels: European Committee for Standardization.

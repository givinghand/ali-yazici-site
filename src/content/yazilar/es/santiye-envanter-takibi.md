---
title: "¿Cómo se organiza el control de inventario en obra?"
seo: "Control de inventario en obra: acero y AS/RS"
description: "Siga en una lista de códigos la cantidad por hacer, la recibida y la entregada al subcontratista, con controles, cláusulas y fechas de entrega."
answer: "De cada código se siguen 3 cantidades: el total por hacer, lo recibido en obra y lo entregado a la cuadrilla de montaje de acero. Las diferencias muestran si el material está en fábrica, en el almacén o con el subcontratista. El responsable de inventario del subcontratista informa cada día al contratista principal y un recuento conjunto semanal comprueba el registro. La siguiente entrega se calcula según los días que durará el material de obra."
date: 2026-12-24
updated: 2026-12-26
tags: [inventario, control de materiales, entregas, subcontratista, montaje de acero, almacén automático]
---

Hay 11.400 largueros en obra y la cuadrilla está parada igualmente. No espera un larguero, sino un arriostramiento sísmico.

El acero lleva muchos productos: 15 tipos de tornillo, tuercas, largueros, puntales, columnas sísmicas, arriostramientos, perfiles sigma. El tonelaje total no dice cuál se acaba primero. El sistema que sigue controla cada producto por código, de la fábrica al punto de montaje. Los códigos y cantidades del ejemplo son ilustrativos.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Si no apunta que prestó su único taladro al vecino, al día siguiente revuelve toda la casa. En obra, el equipo común pasa por muchas más manos.</p>
</aside>

## 3 cantidades

Lleve 3 cantidades de cada código:

1. **Total por hacer:** ¿cuántas piezas pide el diseño aprobado?
2. **Recibido en obra:** ¿cuántas han llegado, se han contado y aceptado en buen estado?
3. **Entregado al subcontratista:** ¿cuántas se dieron con firma a la cuadrilla de montaje? Las devoluciones se restan.

La cuarta cifra sale del informe de avance: **la cantidad montada.** Las diferencias dicen dónde está el material.

![4 cantidades, los 3 controles entre ellas y dónde está el material](/yazilar/saha/envanter-akisi-es.svg)

| Diferencia | ¿Qué muestra? | ¿A quién preguntar? |
|---|---|---|
| Total − recibido | En fábrica o en camino | Fabricante |
| Recibido − entregado | Debe estar en el almacén del contratista principal | Almacenero |
| Entregado − montado | Debe estar con el subcontratista | Su responsable de inventario |

## Ejemplo: 310 módulos

Un almacén AS/RS necesita 310 módulos de estantería. El montaje de acero de 120 módulos está terminado. Tornillos y tuercas incluyen un 3 % de repuesto.

| Código | Producto | Total | Recibido | Entregado | Montado |
|---|---|---:|---:|---:|---:|
| AY-01 | Puntal | 1.240 | 880 | 640 | 480 |
| KR-27 | Larguero de palé | 18.600 | 11.400 | 8.700 | 7.200 |
| DK-01 | Columna sísmica | 310 | 200 | 160 | 120 |
| DC-01 | Arriostramiento sísmico | 1.550 | 780 | 690 | 600 |
| SG-20 | Perfil sigma | 2.480 | 1.520 | 1.200 | 960 |
| CV-16 | Tornillo M16 | 95.790 | 66.000 | 45.000 | 36.000 |
| SM-16 | Tuerca M16 | 95.790 | 60.000 | 45.000 | 36.000 |

Las diferencias de la misma tabla muestran dónde está el material:

| Código | Fábrica o en camino | En almacén | Con el subcontratista |
|---|---:|---:|---:|
| AY-01 | 360 | 240 | 160 |
| KR-27 | 7.200 | 2.700 | 1.500 |
| DK-01 | 110 | 40 | 40 |
| DC-01 | 770 | 90 | 90 |
| SG-20 | 960 | 320 | 240 |
| CV-16 | 29.790 | 21.000 | 9.000 |
| SM-16 | 35.790 | 15.000 | 9.000 |

Estas cifras salen del registro. Solo un recuento dice si de verdad hay 2.700 largueros en el almacén.

## Lista de códigos

El control empieza cuando todos miran el mismo código. Si fabricante, almacén y subcontratista llaman distinto a un producto, las 3 listas nunca coincidirán.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Con 5 kilos de harina y 30 huevos, sin levadura no hay bizcocho. En la obra, una sola pieza de unión que falte detiene el montaje aunque el tonelaje total parezca suficiente.</p>
</aside>

- **Un código para cada producto distinto.** Una pieza con otra longitud, espesor, taladro o recubrimiento es otro producto. Los tornillos M16×40 y M16×50 no comparten fila.
- **Escriba la cantidad por módulo.** De ahí sale el total: número de módulos × cantidad por módulo, más repuesto en la tornillería.
- **La revisión en su columna.** Si cambia el diseño, cambia el total. Las piezas de la revisión antigua se muestran aparte.
- **Fije la unidad de recuento.** Los tornillos llegan en cajas y se usan por piezas. La lista tiene una unidad y al lado la cantidad por caja.

| Grupo | Productos típicos | ¿Cómo se sigue? |
|---|---|---|
| Piezas principales | Puntales, columnas sísmicas | Piezas, módulo y revisión |
| Largueros y arriostramientos | Largueros de palé, arriostramientos y largueros sísmicos | Piezas, longitud y tipo de unión |
| Piezas secundarias | Perfiles sigma, carriles, chapas de unión | Piezas y longitud |
| Tornillería | Tornillos, tuercas, arandelas, anclajes | Cajas y piezas, clase, longitud y n.º de lote |

En uniones estructurales, tornillo, tuerca y arandela trabajan juntos. No mezcle piezas de sistemas distintos y guarde la etiqueta de la caja hasta usar la última pieza.

## 3 puntos de control

Una cantidad pasa de una etapa a otra solo con un documento. Sin documento, la cifra no cambia.

| Paso | Documento | Control | ¿Quién firma? |
|---|---|---|---|
| Fábrica a obra | Lista de bultos, albarán | Cajas contadas al descargar, piezas el mismo día | Almacenero y responsable de inventario del subcontratista |
| Almacén a subcontratista | Pedido por módulo, vale de salida | ¿Se pide más de lo que necesitan los próximos módulos? | Almacenero y receptor |
| Subcontratista a estructura | Avance diario, recuento semanal | ¿Coincide entregado − montado con el recuento? | Los 2 responsables |

La cantidad del albarán y la aceptada van en columnas distintas. Las piezas dañadas o mal codificadas no suman a lo recibido; quedan en su lista hasta cerrarse. Los detalles están en [piezas que faltan y módulos de estantería](/es/posts/missing-parts-and-rack-modules).

Si aparece alguno de estos casos, corrija el registro el mismo día:

| Qué muestra el registro | Causa probable | Qué hacer |
|---|---|---|
| Recibido supera el total | Entrega de más o revisión antigua | Comparar con la última revisión, parar entregas |
| Entregado supera lo recibido | Entrada sin registrar o código equivocado | Revisar albaranes código a código |
| Montado supera lo entregado | Material sin vale o avance inflado | Contar los módulos en obra |
| El subcontratista tiene más de 2 semanas de trabajo | Pedidos excesivos | Parar salidas, devolver el excedente al almacén |

## Seguir la fabricación

Con «la fabricación va al 70 %» no se planifica una entrega. Pida al fabricante cada semana 4 cifras por código:

1. Cortado y taladrado
2. Soldado
3. Pintado o galvanizado
4. Embalado, etiquetado y listo para salir

En el programa use solo la cuarta. Una pieza que no ha vuelto del recubrimiento quizá no esté en obra la semana que viene. En productos críticos, vaya a la fábrica, cuente los paquetes y compare las etiquetas con la lista.

Pida las entregas **en el orden de los módulos**, no por tonelaje. Un camión lleno de un solo producto le va bien al fabricante; una carga mixta que completa una zona le va bien a la obra. La lista de bultos debe indicar módulo o zona de cada caja.

## Responsable de inventario

El subcontrato debe exigir un responsable de inventario. Si lo lleva el encargado como tarea extra, el registro se corta la primera semana con trabajo. Esta persona recibe el material, lo cuenta e informa cada día directamente al contratista principal.

**Cada día:**

- Cuenta los camiones con el almacenero y archiva el albarán con el recuento.
- Firma los vales de salida y hace apilar el material por zona de módulo.
- Pide al encargado el material usado en cada módulo y lo anota.
- Envía antes del fin de turno el informe diario de inventario: recibido, entregado, usado, dañado, faltante.

**Cada semana:** participa en el recuento conjunto y prepara el pedido de las 2 semanas siguientes.

Esta persona trabaja para el subcontratista y no puede ser el único control. El contratista principal lleva él mismo el registro del almacén y los dos se comparan cada semana. Sueldo, permisos e instrucciones quedan en manos del subcontratista. El contratista principal pide informes y no dirige al empleado; escriba ese límite en el contrato con su equipo legal. Quien lleva la caja no debería ser el único que la cuenta. No es desconfianza: libra de sospechas a las 2 partes.

## Cláusulas de contrato

Complete plazos y porcentajes (…) para su obra y haga revisar el texto por un abogado antes de firmar.

> **Responsable de inventario:** El Subcontratista mantendrá en obra al menos un responsable de inventario a jornada completa desde la primera entrega de material hasta el final. Enviará el informe diario de inventario directamente a la Empresa antes de las … cada día laborable. Todo cambio se comunicará por escrito … días antes y el nuevo responsable asumirá sobre la base de un recuento.

> **Entrega y responsabilidad:** El material pasa al Subcontratista con un vale de salida firmado. Responde de pérdidas y daños desde la firma hasta la aceptación de lo montado. Los faltantes y daños vistos en la entrega se comunicarán por escrito el mismo día.

> **Recuentos:** Las partes contarán juntas cada semana y firmarán el acta. La parte que no asista se entiende conforme si no se opone en … días laborables.

> **Merma y pérdida:** No hay merma admitida en piezas principales. En tornillería es del …% de la cantidad entregada. Los faltantes por encima sin causa documentada se cobrarán al Subcontratista a los precios unitarios del anexo.

> **Devoluciones:** Al terminar, el material sobrante vuelve al almacén clasificado por código, contado y etiquetado. La liquidación final no se cierra hasta firmar el acta de devolución.

En el derecho turco la devolución tiene también base legal: si el cliente aporta el material, el contratista debe usarlo con cuidado, rendir cuentas y devolver lo que sobre (Código turco de Obligaciones, art. 472). El contrato fija cómo y cuándo. Las demás cláusulas están en [gestión de subcontratistas](/es/posts/construction-subcontractor-management-procedure).

## Hoja de Excel

Para empezar basta un archivo de Excel con 6 hojas. Cada movimiento es una fila y las filas antiguas nunca se borran.

| Hoja | Columnas | ¿Quién la rellena? |
|---|---|---|
| Códigos | Código, descripción, revisión, cantidad por módulo, total | Oficina técnica |
| Fabricación | Semana, código, cortado, soldado, recubierto, listo para salir | Fabricante |
| Entradas | Fecha, n.º de albarán, código, cantidad del albarán, contado, dañado, código erróneo, aceptado | Almacenero |
| Salidas | Fecha, n.º de vale, código, módulo, entregado, devuelto, recibido por | Almacenero |
| Recuentos | Fecha, código, lugar, contado, en registro, diferencia, causa | Las 2 partes |
| Resumen | Todas las cantidades y diferencias por código | Fórmulas, nunca a mano |

Las fórmulas del resumen son sencillas. Con el código en la columna A:

| Columna | Fórmula |
|---|---|
| C, recibido | `=SUMAR.SI(Entradas!C:C;A2;Entradas!H:H)` |
| D, entregado | `=SUMAR.SI(Salidas!C:C;A2;Salidas!E:E)-SUMAR.SI(Salidas!C:C;A2;Salidas!F:F)` |
| Debe estar en almacén | `=C2-D2` |

El total va en la columna B y lo montado en la E. E es el número de módulos del informe diario de avance por la cantidad por módulo. Escanee albaranes y vales con su número en una carpeta, para encontrar el documento detrás de cada cifra.

## Recuento semanal

No hace falta contar todo cada semana. Cuente cada semana los productos que pueden parar el montaje y el resto una vez al mes. 2 ejemplos:

| Material con el subcontratista | Larguero KR-27 | Tornillo CV-16 |
|---|---:|---:|
| Entregado | 8.700 | 45.000 |
| Montado | 7.200 | 36.000 |
| Dañado, registrado | 10 | 0 |
| Debe quedar | 1.490 | 9.000 |
| Contado | 1.478 | 8.100 |
| **Falta** | **12** | **900** |

Los 900 tornillos son el 2 % de lo entregado. Si el contrato admite un 2 %, la falta está dentro del límite. En los largueros no hay merma, así que las 12 piezas se buscan esa misma semana: ¿se fueron a otra zona, falta un vale o se cortaron y usaron en otro sitio?

## Qué para el trabajo

Para saber cuántos módulos cubre el material de obra, divida lo que aún no está montado entre la cantidad por módulo. Cuenta junto lo del almacén y lo del subcontratista.

| Código | En obra, sin montar | Por módulo | Módulos cubiertos |
|---|---:|---:|---:|
| AY-01 | 400 | 4 | 100 |
| KR-27 | 4.200 | 60 | 70 |
| DK-01 | 80 | 1 | 80 |
| DC-01 | 180 | 5 | **36** |
| SG-20 | 560 | 8 | 70 |
| CV-16 | 30.000 | 300 | 100 |
| SM-16 | 24.000 | 300 | 80 |

<div data-gorsel="envanter"></div>

Hay puntales y tornillos para 100 módulos, pero solo se pueden terminar **36 módulos**. El producto más escaso pone el límite. En la reunión semanal hable de esta cifra y no del tonelaje.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Si en una mesa para 10 hay 10 platos y 10 vasos pero solo 4 tenedores, comen 4 a la vez. Igualmente, la pieza más escasa decide cuántos módulos permite el material de la obra.</p>
</aside>

## Pedir las entregas

La cuadrilla monta el acero de 4 módulos al día. Divida los módulos cubiertos entre 4 y tendrá los días laborables que dura el material. Compárelo con el plazo, con fabricación y transporte, más 2 días de margen:

| Código | Días cubiertos | Plazo + margen | Tiempo que queda | Decisión |
|---|---:|---:|---:|---|
| DC-01 | 9 | 10 + 2 | −3 | Tarde, pedir hoy |
| KR-27 | 17,5 | 12 + 2 | 3,5 | Pedir esta semana |
| DK-01 | 20 | 14 + 2 | 4 | Pedir esta semana |
| SG-20 | 17,5 | 10 + 2 | 5,5 | A la lista de la semana que viene |
| AY-01 | 25 | 14 + 2 | 9 | Vigilar |
| SM-16 | 20 | 5 + 2 | 13 | Vigilar |
| CV-16 | 25 | 5 + 2 | 18 | Vigilar |

Los arriostramientos durarán 9 días y los nuevos tardan 10. Aunque se pidan hoy, la cuadrilla espera un día. Un día de trabajo necesita 20 arriostramientos; adelantar un lote pequeño de ese tamaño suele costar menos que tener grúa y cuadrilla esperando. El coste de la espera se calcula como en [espera de grúa y cuadrilla](/es/posts/crane-waiting-time-and-crew).

Tome como ritmo diario la media real de las 2 últimas semanas. Si sube, se adelantan todas las fechas.

## Estructura metálica

Las mismas 3 cantidades valen para fábricas, naves y puentes, pero cambia la unidad de control. Los productos de estantería son iguales entre sí; en estructura metálica la mayoría de las piezas son únicas y se siguen por su marca de montaje.

| Tema | Estantería AS/RS | Estructura metálica general |
|---|---|---|
| Unidad de control | Código de producto y piezas | Marca de montaje |
| Pieza que falta | Sirve otra pieza con el mismo código | No hay sustituto, tiene que llegar esa pieza |
| De dónde sale el total | Cantidad por módulo × módulos | Lista de piezas de los planos de taller |
| Medida del avance | Módulos terminados | Zonas de ejes terminadas, con tonelaje |
| Más documentos | Registros de recubrimiento y lote | Certificados de material, control de soldadura y pintura |

Suponga que han llegado 260 de las 420 piezas de una estructura:

| Zona | Necesario | Recibido | Entregado | Estado |
|---|---:|---:|---:|---|
| Eje 1–3 | 96 | 96 | 96 | Material completo |
| Eje 3–5 | 88 | 81 | 60 | Faltan 7 piezas |
| Eje 5–7 | 110 | 68 | 0 | En espera |
| Eje 7–9 | 126 | 15 | 0 | Piezas que llegaron antes |
| **Total** | **420** | **260** | **156** | **62 % recibido** |

El 62 % de las piezas está en obra, pero solo el eje 1–3 tiene todo su material. Las 15 piezas del eje 7–9 ocupan sitio mientras el eje 3–5 espera 7. Lo primero que hay que pedir a la fábrica es la fecha de salida de esas 7 piezas, marca por marca.

## Lista de arranque

Antes de que llegue el primer camión:

<div data-gorsel="kontrol-ac"></div>

- La lista de códigos sigue la última revisión, y fabricante y subcontratista usan la misma.
- El total y la cantidad por módulo están escritos para cada código.
- Nombre, tareas y hora de informe del responsable de inventario están en el contrato.
- Merma, precios unitarios y devolución están en el anexo.
- La lista de bultos indica módulo o zona.
- El acopio está dividido en zonas, con un almacén cubierto y cerrado para tornillos.
- El vale de salida va numerado y con 2 firmas.
- El día del recuento y los asistentes están fijados.
- El fabricante ha confirmado por escrito el plazo de cada producto.

<div data-gorsel="kontrol-kapa"></div>

Si anota las fechas de entrega en el [programa a 3 semanas](/es/templates/three-week-look-ahead), ningún trabajo sin material entra en el programa.

## Preguntas frecuentes

**¿Quién paga al responsable de inventario?**
El subcontratista, que lo incluye en su oferta. Si se pide después, acaba en una reclamación de pago adicional; dígalo al pedir ofertas.

**¿Hacen falta códigos de barras o QR?**
No. Escanear ahorra tiempo cuando la lista de códigos y los vales funcionan. Sin ese orden solo se introducen antes datos erróneos.

**¿Debe una obra pequeña separar las 3 cantidades?**
Sí, con menos códigos. Con 20 códigos suele bastar actualizar el mismo archivo una vez por semana.

**¿Debe tener el subcontratista su propio almacén?**
Mejor que sí. Si el material entregado sigue en los acopios del contratista principal, el recuento no dice quién lo tiene.

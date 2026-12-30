---
title: "¿Qué módulos de estantería detiene una sola pieza que falta?"
seo: "Seguimiento de piezas faltantes por módulo de estantería"
description: "Compare la lista de entrega con el recuento en obra y el código de módulo. Vea qué módulos detienen de verdad 8 piezas faltantes, dañadas o mal codificadas."
answer: "El total de piezas que faltan no lo dice; hay que asignar las piezas a los códigos de módulo. En cada módulo, reste las piezas utilizables de la cantidad necesaria. En el ejemplo, 8 piezas pendientes se reparten en 3 módulos: 3 en M-08, 2 en M-09 y 3 en M-10. M-07 está completo, así que allí el montaje sigue."
date: 2026-12-22
updated: 2026-12-26
tags: [montaje de estanterías, entrega, piezas faltantes, almacén automático, orden de montaje, registros de obra]
---

Parece que al camión le faltan 8 piezas, pero no se puede saber el efecto hasta averiguar a qué módulos pertenecen.

«Faltan 8 piezas» no le dice al capataz a qué eje ir. Necesita una lista que muestre, módulo a módulo, qué está completo. La lista de entrega de abajo es un ejemplo; ningún código ni cantidad procede de un proyecto real. Piense en un mueble por montar al que le falta un tornillo. Importa menos cuántos hay en la bolsa que qué puerta no se puede colocar.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Al montar el armario nuevo falta una bisagra: están las otras cien piezas, pero la puerta no se sostiene. Un conector barato que falte también puede frenar la recepción de todo un módulo de estantería.</p>
</aside>

## 3 clases de faltas

No toda pieza pendiente se quedó sin cargar:

- **Falta:** está en la lista de entrega, pero no en obra. Pregunte al proveedor o al transportista.
- **Dañada:** llegó, pero no se puede montar. Haga una foto; una persona autorizada decide si se puede reparar.
- **Mal codificada:** llegó, pero es de otro módulo o revisión. La correcta suele estar en otro paquete.

Cada una tiene un responsable y una espera distintos. Si todas van a la columna «falta», acabará esperando la fabricación de 2 piezas que solo estaban mal etiquetadas. No salió, llegó roto o lo dejaron al vecino: en los 3 casos no tiene el paquete, pero no llama a la misma persona.

## Lista de entrega y recuento

Cada uno de los 4 módulos necesita 40 placas de unión del tipo BL-12. Las cajas se abren y se cuentan al llegar:

| Módulo | Lista de entrega | Contadas | Dañadas | Código erróneo | Utilizables |
|---|---:|---:|---:|---:|---:|
| M-07 | 40 | 40 | 0 | 0 | 40 |
| M-08 | 40 | 38 | 1 | 0 | 37 |
| M-09 | 40 | 40 | 0 | 2 | 38 |
| M-10 | 40 | 37 | 0 | 0 | 37 |
| **Total** | **160** | **155** | **1** | **2** | **152** |

Utilizables = contadas − dañadas − código erróneo. Frente a la lista de entrega faltan 160 − 155 = 5 piezas. Para el montaje quedan pendientes 160 − 152 = **8 piezas**. Al proveedor se le da la cifra 5; al programa de obra, la 8.

## Material pendiente por módulo

| Módulo | Necesarias | Utilizables | Pendientes | Causa | Estado |
|---|---:|---:|---:|---|---|
| M-07 | 40 | 40 | 0 | – | Listo para montar |
| M-08 | 40 | 37 | 3 | 2 faltan, 1 dañada | Parado |
| M-09 | 40 | 38 | 2 | 2 mal codificadas | Códigos en revisión |
| M-10 | 40 | 37 | 3 | 3 faltan | Parado |

Las 8 piezas afectan a 3 módulos; el cuarto no espera. La cuadrilla empieza por M-07. Si entretanto aparecen las 2 placas de M-09, ese módulo se abre sin esperar una nueva fabricación.

## ¿Se pueden mover piezas?

Parece posible pasar 3 de las 37 placas de M-10 a M-08. M-08 quedaría completo y la falta de M-10 subiría de 3 a 6. El total no cambia, solo el lugar. Compruebe antes de decidir:

1. ¿Son iguales el código y la revisión de la pieza en los 2 módulos?
2. ¿Permite el orden de montaje aprobado terminar antes M-08?
3. ¿Estará el lote nuevo en obra antes de que toque M-10?
4. ¿Se anotó el cambio con la fecha y el nombre de quien lo aprobó?

Si alguna de las 4 respuestas es no, deje las piezas donde están. Un cambio sin anotar vuelve 2 semanas después en forma de 6 placas que faltan en M-10 y que nadie sabe explicar. Es la manta corta: si se tapa los hombros, se destapa los pies.

## ¿Puede seguir el montaje?

Subir de nivel sin una placa no lo decide el capataz. El cálculo estructural y el plan de montaje aprobado indican si la unión soporta carga en fase provisional. Sin aprobación por escrito, pare el módulo en ese nivel, lleve la cuadrilla a un módulo listo y anote la espera [en horas de trabajo](/es/posts/crane-waiting-time-and-crew).

## Qué debe llevar el registro

| Campo | Ejemplo |
|---|---|
| Albarán y n.º de caja | SVK-031, caja 4 |
| Código y revisión de la pieza | BL-12, Rev. C |
| Módulo | M-08 |
| Cantidad pendiente y causa | 3; 2 faltan, 1 dañada |
| Foto | Pieza dañada y etiqueta de la caja |
| Aviso al proveedor | Fecha, n.º de carta, entrega prevista |
| Trabajo afectado | M-08, uniones del nivel 3 |
| Cierre | Cantidad recibida, fecha de montaje, revisado por |

Ponga la fecha de entrega prevista en la columna de restricciones del [programa a 3 semanas](/es/templates/three-week-look-ahead). Para seguir cada producto de la fábrica al montaje, vea el [control de inventario en obra](/es/posts/construction-site-inventory-tracking). Los tipos de estantería están en [sistemas de estanterías](/es/posts/warehouse-racking-system-types).

## Preguntas frecuentes

**¿Cuándo se debe contar?**
Las cajas mientras se descarga el camión; las piezas, en el mismo día. Si el albarán se firma sin la nota «recibido sin contar», después cuesta demostrar una falta.

**¿Hay que contar todas las piezas?**
Las que pueden parar un módulo, sí: placas de unión, tornillos especiales, anclajes. En tornillería corriente a granel suele bastar con contar cajas y tomar muestras.

**¿Se puede fabricar en obra una pieza que falta?**
Solo con la aprobación por escrito del proyectista y del fabricante. Una placa sin certificado de material ni recubrimiento conocido cubre la falta, pero abre un punto nuevo en la recepción.

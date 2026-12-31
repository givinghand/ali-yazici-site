---
title: "Electricidad, sensores, seguridad y diálogo de software"
seo: "Piezas eléctricas y de seguridad AS/RS"
description: "Tierra, barra, colector, sensor, PLC, final de carrera, trinquete, tope y cuadro en fotos."
answer: "La máquina toma energía de la barra, se mueve con sensores y PLC y las seguridades detienen el movimiento descontrolado. Los mensajes WCS–PLC se confirman con número único."
date: 2026-12-31
tags: [AS/RS, electricidad, sensores, seguridad, PLC]
---

Algunas averías nacen de un borne flojo o un mensaje perdido, no de la mecánica.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Por teléfono la dirección no está dada hasta que el otro confirma.</p>
</aside>

## La energía

**Cables y tierra:** Las líneas van con trenzas equipotenciales; se mide la continuidad.

<div data-foto="kablo-ve-topraklama-baglantisi" data-alt="Cables y tierra"></div>

**Barra conductora:** Alimenta la máquina móvil sin cable arrastrado.

<div data-foto="enerji-barasi-akim-alici" data-alt="Barra conductora"></div>

**Empalmes de barra:** Uniones y alimentaciones se revisan con cámara térmica.

<div data-foto="koridor-bakir-baralari" data-alt="Empalmes de barra"></div>

**Colector:** Escobillas de carbón rozan la barra; gastadas causan arco y paradas.

<div data-foto="akim-toplayici-fircalar" data-alt="Colector"></div>

## Mando, seguridad

**Sensor:** Informa llegada y posición; en frío, modelo calefactado.

<div data-foto="fotosel-sensor-konveyor" data-alt="Sensor"></div>

**PLC y E/S:** Recoge señales y manda motores; deje espacio libre.

<div data-foto="plc-giris-cikis-modulu" data-alt="PLC y E/S"></div>

**Final de carrera:** Corta mecánicamente si el carro sale del recorrido.

<div data-foto="sinir-anahtari-direk" data-alt="Final de carrera"></div>

**Trinquete de seguridad:** Un muelle lo cierra y sujeta el carro si se afloja el cable.

<div data-foto="yayli-emniyet-mandali" data-alt="Trinquete de seguridad"></div>

**Tope de final de carril:** Absorbe el impacto de un carro que no frena.

<div data-foto="ray-sonu-tamponu" data-alt="Tope de final de carril"></div>

## Los datos

**Cuadro y pantalla:** Las averías se leen en pantalla; red OT con cortafuegos y SAI.

<div data-foto="pano-ve-operator-ekrani" data-alt="Cuadro y pantalla"></div>

Sin confirmación no hay tarea nueva; un mensaje repetido no se ejecuta dos veces; un palé fantasma se corrige con recuento.

Siga con [siglas](/es/posts/automated-warehouse-abbreviations), [mantenimiento](/es/posts/automated-warehouse-maintenance).

## Preguntas frecuentes

**¿Una caída del ERP para el almacén?**
El WMS debe seguir un tiempo con su cola; pruebe la restauración.

**¿Qué nivel de seguridad?**
Según evaluación de riesgos; PLd (EN ISO 13849) es habitual.

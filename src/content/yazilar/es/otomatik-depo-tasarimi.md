---
title: "Diseñar un almacén automático: del dato a la distribución"
seo: "Cómo se diseña un AS/RS"
description: "La secuencia de diseño: datos de carga, capacidad, ciclo del transelevador, simulación, estructura, sismo, solera e incendios."
answer: "El diseño parte de la unidad de carga y los pedidos. Capacidad y flujo horario se calculan aparte, el ciclo se comprueba con un método definido como FEM 9.851 y estantería, sismo, solera e incendio se resuelven juntos."
date: 2026-12-31
tags: [AS/RS, diseño, FEM 9.851, simulación, sismo]
---

El número de pasillos depende del flujo tanto como de la capacidad; se calculan por separado.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Las mesas de un restaurante y los platos por hora de la cocina son dos cifras. Un almacén puede tener huecos de sobra y pocas máquinas.</p>
</aside>

## Los datos

Recoja medidas, peso máximo, flecha y embalaje, referencias, rotación, punta y crecimiento. Suponer peso medio y reparto uniforme es el error más común. Alta rotación junto a la salida, pesado abajo.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Palés y cajas como unidades de carga"></div>

## Tiempo ciclo

Ciclo simple: solo entrada o salida; combinado: ambas. FEM 9.851 calcula con puntos de referencia. Fije caso y tolerancia en contrato; el ciclo de máquina no es la capacidad del sistema.

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Lanzadera de cuatro vías en un canal"></div>

## La simulación

La simulación de eventos discretos prueba entradas, salidas, pulmones, averías y recuperación. Corra siempre la punta, un pasillo caído y un perfil cambiado.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="Línea de rociadores en estantería"></div>

## La estructura

Estantería según EN 15512, tolerancias según EN 15620 o FEM 9.831. Sismo según la norma nacional (Turquía: TBDY 2018), sin relajar por ahorro. Verifique 3 estados de llenado. Las fuerzas de rueda se entregan por escrito.

## Solera, incendios

Capacidad y asiento del suelo, anclajes y planimetría se fijan con la estantería. Rociadores, detección y parada segura se acuerdan desde el inicio con bomberos y aseguradora.

Siga con [normas](/es/posts/asrs-standards-guide-fem-en-vdi), [tipos](/es/posts/automated-warehouse-types), [licitación](/es/posts/automated-warehouse-tender).

## Preguntas frecuentes

**¿Por qué separar capacidad y flujo?**
Una dice cuánto se guarda, el otro cuánto se mueve por hora.

**¿Hace falta simular?**
En sistemas grandes muestra cuellos de botella antes de comprar.

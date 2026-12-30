---
title: "Mini-load for cartons and totes"
seo: "What is a mini-load AS/RS? Storage for cartons and totes"
description: "A mini-load is an automated store for cartons and totes instead of pallets. See level pitches down to 30 cm, narrow aisles and the difference from pallet AS/RS in 3D."
answer: "A mini-load is a small-scale AS/RS for plastic totes and cartons. A light stacker crane takes the tote from the rack and brings it to a picking station. Because the load is small, the level pitch goes down to 30 cm, the aisle narrows to about 1 m and a building holds a large number of small positions."
date: 2026-12-25
updated: 2026-12-26
tags: [AS/RS, mini-load, warehouse, order-picking, racking]
---

You do not need to bring down a whole pallet for one box of screws. Small parts are kept in totes, and when an order arrives only that tote comes to the operator. That is the job of a mini-load: the machine, racking and aisle of a pallet store get smaller and the movement gets faster.

<aside class="anlati" aria-label="Short example">
<p>A pharmacist does not empty the whole cabinet onto the counter for one box of medicine; they pull out the right drawer. In a mini-load, a machine brings you that drawer.</p>
</aside>

<aside class="anlati" aria-label="Short example">
<p>Think of the time you opened every box in the cellar to find one screw. Label the boxes and keep the parts you use most in a handy drawer, and the search gets short.</p>
</aside>

## How it works

<div data-gorsel="asrs-kutu-sistem"></div>

1. The software finds which tote holds the ordered product.
2. The machine takes the tote from the rack to the conveyor at the end of the aisle.
3. The tote reaches the picking station and the operator takes the quantity needed.
4. The tote returns to the rack with the rest.

The operator does not walk between the racks. A pallet store is measured in pallet movements per hour; here it is the number of totes that reach the stations per hour.

## Module dimensions

<div data-gorsel="asrs-kutu-modul"></div>

The Euro pallet in the drawing is there for scale. 3 or 4 levels of totes fit in the height of one pallet.

- **Level pitch** is the tote height plus a small clearance. For low totes 30 cm can be enough. There are many more levels than in a pallet store, so a small difference adds up: in 12 m of racking, a pitch of 30 cm instead of 45 cm raises the levels from 26 to 40.
- **Aisle width** is about 1 m, depending on tote length and the light machine.
- **Position depth** is about 70 cm for a 600 mm tote.
- **Bay length** depends on how many totes stand side by side.

## Design assumptions

Entering the number of levels from the project matters most in this type, because tote height differs in every business. Without project data, start from these values:

<div data-gorsel="asrs-kabul-kutu"></div>

Building width is again a result: add the rack depth on both sides to the aisle and multiply by the number of aisles, then add the gaps between back-to-back racks and the side allowance. 4 anchors per upright and seismic lines equal to aisles plus one also apply here; the [rack-supported warehouse post](/en/posts/rack-supported-asrs-warehouse) explains them.

## Worked example

<div data-gorsel="asrs-ornek-kutu"></div>

Do not compare the number of positions directly with a pallet store. One pallet holds roughly 20 to 25 totes. Decide first whether a product belongs in a tote or on a pallet, then count positions.

## Against the other types

<div data-gorsel="asrs-kiyas-kutu"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Its closest relative is the [tray system](/en/posts/tray-asrs-mixed-parts). The difference is the unit carried: a mini-load needs totes of a standard size, while a tray carries parts of different sizes on the same surface. When it is built with a [pallet store](/en/posts/pallet-stacker-crane-asrs), pallets hold the reserve stock and totes feed the daily orders.

## When to choose it

- Many products and few pieces per order.
- Products that fit in a tote or carton of one size.
- Picking work with long walking times.
- Small goods such as spare parts, medicine, electronics and e-commerce.

It does not suit bulky or heavy goods. The load per tote is usually no more than 50 kg.

## Frequently asked questions

**How high can a mini-load be?**
Usually between 5 and 25 m. The higher it is, the longer the machine takes for each tote; for a fast store, a lower layout with more aisles may work better.

**Can cartons be used instead of totes?**
Yes, but the base and edges must be firm. A crushed or bulging carton stops the machine. Trays are safer for mixed cartons.

**Mini-load or tote shuttle?**
A mini-load has one machine per aisle. A tote shuttle has a separate vehicle on each level: more movements per hour, and a higher first cost. Work out how many totes you need in the peak hour first.

---
title: "Tray storage for mixed parts"
seo: "What is a tray AS/RS? Storage for mixed parts"
description: "Parts of different sizes are stored on trays of one size, and the tray comes to the operator. See the dimensions, assumptions and differences of a tray AS/RS in 3D."
answer: "In a tray AS/RS the load unit is a metal tray that holds parts, boxes or moulds of different sizes. The stacker crane moves the whole tray and brings it to a workstation. Because the tray size is fixed, the racking and machine stay standard while the products on top can change."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, tray-storage, warehouse, spare-parts, racking]
---

A 2 m profile on a shelf, a small motor next to it and an open box of screws beside that. None of these fits neatly on a pallet or in a tote. A tray store solves this by standardising the surface under the load, not the load itself. A baker does the same: buns, bagels and biscuits all have their own shape, yet they go into the oven on the same tray.

## How it works

<div data-gorsel="asrs-tepsi-sistem"></div>

The tray rests on its edges in the rack. The machine pulls the tray onto itself and leaves it at the station at the end of the aisle. The operator takes the part and the tray goes back. With 2 stations, the machine prepares the next tray while the operator works at the other.

The software can record not only which tray a part is on but where on the tray it lies. When one tray holds several products, that record is essential. “The scissors are in the kitchen” and “the scissors are in the left half of the top drawer” are very different answers when you are in a hurry.

## Module dimensions

<div data-gorsel="asrs-tepsi-modul"></div>

- **Bay length** is the tray length plus the upright and working clearance. The drawing shows trays 2.4 m long and 80 cm deep.
- **Level pitch** follows the tallest product on the tray. Setting every level for the tallest product wastes space; it is better to sort products into 2 or 3 height groups and set the levels to match.
- **Aisle width** is the tray depth plus the machine clearance.
- **Load capacity** covers the tray, the products and any uneven stacking. A load that is not centred on the tray strains the machine.

Spacing every level for the tallest item is like building a wardrobe where every compartment is coat height. Your jumpers end up taking as much room as coats.

## Design assumptions

Tray size varies a lot by manufacturer and product. In the preliminary estimate I use the same rack family as for a mini-load and change it when the project dimensions arrive:

<div data-gorsel="asrs-kabul-tepsi"></div>

The assumed bay is for a small tray or 2 boxes side by side. For a large tray like the one in the drawing, enter the bay length, positions per bay and number of levels from the project; otherwise the capacity comes out too high.

## Worked example

<div data-gorsel="asrs-ornek-tepsi"></div>

Compare the **usable tray area** rather than the number of positions. A large tray that is half empty stores less than a small tote that is full. It is like carrying one shirt at the bottom of a huge suitcase: the suitcase gets counted, the shirt does not.

## Against the other types

<div data-gorsel="asrs-kiyas-tepsi"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

A [mini-load](/en/posts/mini-load-asrs) works faster with one type of tote and allows closer levels. A tray gives freedom in product size. Long and heavy loads need a [pallet store](/en/posts/pallet-stacker-crane-asrs) or cantilever racking. Do not confuse it with a vertical lift module either: there a single lift serves 2 columns of trays, while in an AS/RS the machine travels along a long aisle.

## When to choose it

- Product sizes differ widely.
- You store moulds, spare parts, profiles or delicate parts.
- Products are damaged in totes or do not fit in them.
- Order and records matter more than movements per hour.

If most products fit the same tote, a mini-load is more economical.

## Frequently asked questions

**How many different products can one tray hold?**
The software and picking errors set the limit. If the tray is divided and each section has its own address, several products can share it.

**How high can a tray store be?**
Most are below 20 m. The budget tool warns above 25 m, because at that height the machine and racking need their own design.

**Can the level pitch be changed later?**
In perforated uprights the beam or support can be moved, but the software addresses and the machine stop positions must be reset too. If product groups will change, write that into the specification from the start.

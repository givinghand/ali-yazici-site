---
title: "Pallet storage with stacker cranes"
seo: "Pallet AS/RS: how a stacker crane warehouse is designed"
description: "How aisle width, bay length, level pitch and pallet type set the capacity of a stacker crane warehouse. 3D drawings, assumptions and a comparison with other AS/RS types."
answer: "In a pallet AS/RS with stacker cranes, one rail-guided machine works in each aisle and serves the racks on both sides. For preliminary design, take an aisle width of 1.5–1.8 m for Euro pallets and 1.7–2.0 m for 1000 × 1200 mm pallets. Capacity is the product of aisles, rack depth, levels and pallets per bay."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, stacker-crane, warehouse, pallet-racking, racking]
---

How many pallets fit in the same building? The answer hides in the few centimetres between 2 pallets. Unless bay length, aisle width and level pitch are right, neither the capacity nor the cost will hold. This post covers the dimensions of a stacker crane pallet store and the assumptions I use in the [automated warehouse budget tool](/en/tools/asrs-turnkey). It is like a car park where the lines shift by 10 cm and the last car in the row no longer fits.

## How it works

<div data-gorsel="asrs-palet-sistem"></div>

The machine stands on a floor rail and is held by a guide at the top. While it travels along the aisle, the lifting carriage rises at the same time, so the longer of the 2 movements sets the time. In front of the bay the forks extend left or right: the machine picks and drops pallets on **both sides** of the aisle. Imagine walking down the corridor while the lift is still taking you up; that is exactly what the machine does.

In this type the racking stands free inside a building. A separate steel or concrete structure carries the roof and façade. If the racking also carries the building, the system becomes a [rack-supported warehouse](/en/posts/rack-supported-asrs-warehouse).

## 4 module dimensions

<div data-gorsel="asrs-palet-modul"></div>

- **Aisle width:** the mast width, the pallet width and the clearance on both sides. It ranges from 1,500 to 1,800 mm for Euro pallets and from 1,700 to 2,000 mm for 1000 × 1200 mm pallets.
- **Bay length:** the distance between 2 uprights, usually 2 to 3 m. It cannot be chosen without the pallet type: in the drawing, the same bay holds 2 standard pallets at the front and 3 Euro pallets at the back.
- **Level pitch:** pallet and load height plus the beam and fork clearance. In pallet stores it ranges from 1 m to 2.5 m.
- **Position depth:** the depth one pallet takes in the rack. In double-deep racking 2 pallets stand one behind the other on each side.

## Design assumptions

The number of levels, the bay length and the pallet type come from the project, because they differ every time. When they are unknown, the values below give a rough estimate; project data replaces them as soon as it is entered.

<div data-gorsel="asrs-kabul-palet"></div>

Building width is not a separate input but a result: rack depths, aisles, the gaps between back-to-back racks and the side allowance are added up. If you already have a plot or building width, it only serves as a check. If the calculated width is larger, change the number of aisles or the rack depth.

If the pallet type is not settled, a single capacity figure is misleading. In that case 2 results stand side by side: so many standard pallets, so many Euro pallets. “How many people fit in this minibus?” also depends on who is getting in.

## Worked example

<div data-gorsel="asrs-ornek-palet"></div>

In the same building, changing only the pallet type changes the capacity. Before you ask for quotes, write down which pallet the capacity refers to. 2 suppliers may show the same number while one counts Euro pallets and the other standard ones. If one counts in coffee cups and the other in pint glasses, both saying “10 cups” tells you nothing.

## Against the other types

<div data-gorsel="asrs-kiyas-palet"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

In a single-deep layout every pallet can be reached directly. A [shuttle warehouse](/en/posts/pallet-shuttle-asrs) fits more pallets in the same area, but the pallets in front hold up the one behind. [Mini-load](/en/posts/mini-load-asrs) and [tray systems](/en/posts/tray-asrs-mixed-parts) carry cartons and parts, not pallets; they are built next to a pallet store, not in place of it.

## When to choose it

- There are many products and every pallet must be reached quickly.
- There is an existing building with enough height.
- One machine per aisle covers the hourly movements.
- The pallets are sound and all one size.

One machine works in each aisle. As movements grow, aisles must be added; the [comparison of 6 and 8 aisles](/en/posts/what-drives-asrs-warehouse-cost#6-versus-8-aisles) shows what that does to the budget. When traffic grows you cannot squeeze a second car into the same lane; you open another lane.

## Frequently asked questions

**Does double-deep racking double the capacity?**
The number of pallets per aisle doubles, but the racking is deeper too, so the capacity of the building grows by less. Reaching the rear pallet may mean moving the front one.

**Is it right to pick the smallest aisle width?**
Only if the machine supplier has confirmed it in writing. The width depends on pallet overhang, the mast and rack tolerances. It cannot be widened later.

**How is the rail length calculated?**
Multiply the number of aisles by the rail length. The rail is one metre shorter than the racking at each end. The top guide belongs to the steelwork and is counted in the tonnage, not as rail.

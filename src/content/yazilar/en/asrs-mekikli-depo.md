---
title: "Pallet shuttles in deep lanes"
seo: "What is a pallet shuttle AS/RS?"
description: "In a shuttle AS/RS a vehicle works on every level and pallets stand one behind the other in lanes. See lane depth, lifts and assumptions in 3D, compared with other types."
answer: "A pallet shuttle AS/RS has no stacker crane. A rail vehicle on each level takes the pallet to the mouth of the lane, a small shuttle carries it into the lane and a lift links the levels. Because pallets stand one behind the other, fewer aisles are needed and density rises; in return, not every pallet can be reached directly."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, shuttle, shuttle-racking, warehouse, racking]
---

In a stacker crane warehouse one machine works in an aisle; if it is busy, the next pallet waits. A shuttle warehouse splits this work across the levels. 5 vehicles can work at once on 5 levels. This time the limit is the lift. It is like a block of flats with one lift: put a porter on every floor and people still queue at the same door.

## How it works

<div data-gorsel="asrs-mekik-sistem"></div>

1. The pallet reaches the lift by conveyor and goes up to its level.
2. The **carrier** in the aisle of that level takes the pallet to the mouth of the lane.
3. The **shuttle** leaves the carrier, runs into the lane under the pallet and sets it down in the free place.
4. Retrieval runs in the opposite order.

Some systems have no carrier; a 4-way shuttle runs in both the aisle and the lane. In a preliminary estimate both count as vehicles on a level plus lifts.

## Module dimensions

<div data-gorsel="asrs-mekik-modul"></div>

- **Lane depth:** the number of pallets one behind the other. It is the most important decision in this type and ranges from a few pallets to 20.
- **Lane width:** one pallet plus the rail allowance on both sides. 3 pallets do not share a bay as in stacker crane racking; every lane has its own rails.
- **Level pitch:** pallet and load height plus the height of the shuttle and rail. For the same pallet it is therefore slightly larger.
- **Aisle width:** depends on the width of the carrier and the pallet.

## Choosing the lane depth

A lane holds one product. If a product has 6 pallets, 14 places stay empty in a 20-pallet lane. The rule is simple: **the lane should not be deeper than the number of pallets of one product in the same batch.** Picture the passenger in the back row of a packed minibus: if they get off at the first stop, everyone in front has to stand up.

| Pallets per product | Lane 5 deep | Lane 10 deep | Lane 20 deep |
|---:|---:|---:|---:|
| 5 | 100% full | 50% full | 25% full |
| 10 | 100% full | 100% full | 50% full |
| 20 | 100% full | 100% full | 100% full |

In a lane served from one side, the last pallet in is the first out. If the first in must be the first out, the lane needs an aisle at both ends. For products with an expiry date, settle this at the very start. Put the new yoghurt at the front of the fridge and the one behind it goes off. The same thing happens here, only with pallets.

## Design assumptions

<div data-gorsel="asrs-kabul-mekik"></div>

I do not derive the capacity of this type from the number of aisles alone, because lane depth varies so much between projects. Pallet capacity is entered from the project, and vehicles and lifts are calculated from the hourly movements. Because of the lane rails, there is more steel per pallet than in indoor stacker crane racking.

## Worked example

<div data-gorsel="asrs-ornek-mekik"></div>

Vehicles are easy to add, but a lift is hard to add later. If movements will grow, leave the lift shaft in the first design. Anyone who has tried to fit a lift into a finished building knows exactly what that means.

## Against the other types

<div data-gorsel="asrs-kiyas-mekik"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

A [stacker crane warehouse](/en/posts/pallet-stacker-crane-asrs) is stronger with many products, a shuttle warehouse with many pallets of the same product. They also fail differently: when a stacker crane stops, the whole aisle waits; when a shuttle stops, that level is affected. If there is only one lift, its failure stops every level.

## When to choose it

- Few products and many pallets: drinks, food, cold storage.
- High movements per hour.
- A low but wide building.
- Movements that will grow over the years by adding vehicles.

Shuttle racking can also carry the roof and façade. In that case the rules for a [rack-supported warehouse](/en/posts/rack-supported-asrs-warehouse) apply as well.

## Frequently asked questions

**Is shuttle racking served by a forklift also an AS/RS?**
If a forklift moves the shuttle from lane to lane, the system is semi-automatic. If a carrier, lift and software do that work, it counts as an AS/RS. The semi-automatic version is covered in the [post on racking types](/en/posts/warehouse-racking-system-types).

**Does every level need its own shuttle?**
No. In some systems the vehicle changes level by lift. Fewer vehicles are needed, but the time spent changing level reduces the movements per hour.

**What happens when the shuttle battery runs out?**
The shuttle charges between jobs, on the carrier or at a charging point. Include the charging time in the capacity calculation, and plan a spare vehicle if the warehouse never pauses between shifts.

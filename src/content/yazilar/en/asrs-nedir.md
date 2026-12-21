---
title: "What is an ASRS? Automated storage, simply"
description: "What an ASRS (automated storage and retrieval system) is, how it works, and what stacker crane, shuttle and miniload mean. A plain-language explanation for complete beginners."
answer: "An ASRS (automated storage and retrieval system) is a warehouse where machines, not people or forklifts, put goods into racking and take them out. Its main parts are high-bay racking, rail-guided stacker cranes or shuttles in the aisles, conveyors and warehouse management software. It stores far more pallets on the same plot and runs continuously with few errors."
date: 2026-11-13
updated: 2026-12-21
category: Maliyet
tags: [ASRS, automated-warehouse, stacker-crane, warehouse, basics]
---

**ASRS** stands for *Automated Storage and Retrieval System*. Put simply: **a warehouse where a machine, not a person or a forklift, puts goods into the racking and takes them out again.**

I wrote this post as if explaining it to someone who has never heard of it. By the end you should be able to answer "what is an ASRS, why is it expensive, and who needs one?" with confidence.

## An ordinary warehouse first

A classic warehouse has racks with aisles between them. A forklift driver picks up a pallet, drives into the aisle, raises the forks and puts the pallet on the rack. When a product is needed, the forklift goes and fetches it.

This setup has three limits:

1. **Height:** forklifts work comfortably up to about 10–12 metres.
2. **Aisle width:** aisles must be wide enough for the forklift to turn, which means wasted floor space.
3. **People:** night shifts, weekends, mistakes, fatigue.

## What an ASRS solves

In an ASRS the racking can rise to **30–40 metres**. Instead of forklifts, a long rail-guided machine runs in each aisle. It only travels back and forth and lifts up and down; since it never needs to turn, the aisle can be very narrow. The computer knows where every pallet is and tells the machine "aisle 3, column 47, level 18". The machine goes, picks, and brings it back.

Result: **many times more pallets fit on the same plot**, the warehouse runs 24/7, and nobody searches for stock.

## Parts of an ASRS

Think of an ASRS as an apartment block:

- **Racking (steel structure):** the building itself. Each slot is a flat, each pallet a tenant. In some ASRS the racking also carries the building, with walls and roof hung directly on it. This is called a **rack-supported warehouse**.
- **Stacker crane:** the lift, but one that moves both up-down and along the aisle. Usually one per aisle, running on a floor rail and guided by a top rail.
- **Conveyors:** the corridors between the warehouse and the outside world. A pallet arriving by truck travels on conveyors to the stacker crane.
- **Software (WMS and WCS):** the building manager. It knows which pallet is in which flat and which leaves first.

## A pallet's journey

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Route of a pallet from goods-in to the rack and from the rack to dispatch"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Rack</text><text x="250" y="220">Rack</text><text x="310" y="106">Aisle</text><text x="64" y="55">In</text><text x="64" y="184">Out</text></g></svg><figcaption>Plan view: the blue line shows inbound, the orange line outbound.</figcaption></figure>

1. **Goods in:** a forklift places the pallet on the inbound conveyor and its barcode is read.
2. **Contour check:** size and weight are checked; an overhanging or overweight pallet is sent back.
3. **Inbound station:** the pallet waits for the machine at the head of the aisle.
4. **Stacker crane:** it travels horizontally and vertically at the same time to the address given by the software.
5. **Rack location:** the pallet is put away and the address is written to the stock record.
6. **Outbound station:** the machine does not return empty; it picks up a nearby outbound pallet and brings it to the head of the aisle. This is called a **double cycle**.
7. **Dispatch:** the pallet reaches the dock on the outbound conveyor.

## How many machines?

The racking decides how many pallets you store; the cycle time decides how many you move per hour. Example: 75 pallets come in and 75 go out per hour, 150 movements in total. If one machine makes 25 double cycles per hour it moves 50 pallets. Assume it is productively used 85% of the time: 150 ÷ (50 × 0.85) = 3.5, so at least **4 machines**.

If the same warehouse needs 6 aisles to store 55,000 pallets, the aisles set the number of machines, not the movements, and the answer is 6. In the opposite case, few pallets and many movements, aisles are added for speed. The budget effect of each extra aisle is in the [comparison of 6 and 8 aisles](/en/posts/what-drives-asrs-warehouse-cost#6-versus-8-aisles).

## Types of ASRS

| Type | Carries | In short |
|---|---|---|
| **Pallet ASRS (stacker crane)** | Pallets | The most common type. High racking, narrow aisles, one machine per aisle. |
| **Miniload** | Totes, cartons, boxes | A light, fast version for small parts; common in e-commerce and spare-parts warehouses. |
| **Shuttle system** | Pallets or totes | Small vehicles (shuttles) running on rails on each level, with lifts moving loads between levels. Chosen when very high throughput is needed. |
| **Cold-store ASRS** | Pallets | At minus 25 °C people are hard to keep working, so automation makes a lot of sense. |

## Who needs an ASRS?

It is worth considering if you answer "yes" to these:

- Is land expensive, or is there no room to expand?
- Are there many pallet movements per day?
- Must the warehouse run 24/7?
- Is a controlled environment needed (cold store, pharma, food)?
- Are shipping errors costly?

For a warehouse that moves few pallets occasionally, an ASRS is usually an unnecessary investment; conventional racking and forklifts are cheaper.

## Why is it expensive?

Because an ASRS is really **three jobs combined**: steel structure (racking and often the building), machinery (stacker cranes, conveyors) and software. On top come the floor, foundation, fire and seismic demands of a tall building. I broke these items down in [What drives the cost of an ASRS warehouse?](/en/posts/what-drives-asrs-warehouse-cost). For a rough budget of your own project, use the [ASRS turnkey cost engine](/en/tools/asrs-turnkey).

## Six key terms

- **Cycle:** the machine picking a pallet, storing it and returning. "40 cycles per hour" describes capacity.
- **Single-deep / double-deep:** whether one or two pallets are stored one behind the other.
- **Pre-zone:** the area with conveyors and check stations where pallets are inspected before entering.
- **Contour check:** a light gate that detects overhanging loads; a pallet that fails cannot enter the racking.
- **Availability:** the share of required operating time the system actually runs.
- **WMS / WCS:** warehouse management software / the control software that drives the machines.

## Frequently asked questions

**Is an ASRS the same as an automated warehouse?**
In everyday use, yes. "High-bay warehouse" and "automated racking system" are also common names.

**What is the difference between a stacker crane and a forklift?**
A forklift is a free-moving vehicle driven by a person. A stacker crane is fixed to its aisle, rail-guided and computer-controlled; it works much higher and more precisely.

**Which standards apply?**
EN 15512 and EN 15620 for racking, EN 528 for the machine, FEM 9.851 for performance, among others. I collected them all with official links in the [ASRS standards guide](/en/posts/asrs-standards-guide-fem-en-vdi).

As a next step, [types of warehouse racking](/en/posts/warehouse-racking-system-types) shows where ASRS sits in the racking world. For my site experience, see the [ÜÇGE DRS case file](/en/projects/ucge-drs).

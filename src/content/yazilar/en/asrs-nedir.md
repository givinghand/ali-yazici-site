---
title: "How a pallet moves through an automated warehouse"
seo: "What is an ASRS? Automated storage, simply"
description: "Follow a pallet from goods-in to its rack location. See what the WMS, WCS, conveyors and stacker crane each do in an automated warehouse."
answer: "An AS/RS (ASRS) is an automated storage and retrieval system: rail-guided stacker cranes or shuttles, rather than forklifts, store loads in assigned locations and retrieve them on request. Its main parts are high-bay racking, the cranes, conveyors and warehouse software. Narrow aisles fit more pallets on the same plot and reduce manual handling; breakdowns, maintenance and waiting affect the availability of the system."
date: 2026-11-13
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, automated-warehouse, stacker-crane, warehouse, basics]
---

The pallet is identified at goods-in. The warehouse software picks a suitable address. A conveyor takes the pallet to the handover point and the stacker crane places it in its rack location. This post follows those 4 steps in a rail-guided system.

The arrangement is called an **automated storage and retrieval system (AS/RS)**, also searched as ASRS. An AS/RS stores loads in assigned locations and retrieves them on request.

## An ordinary warehouse first

A classic warehouse has racks with aisles between them. A forklift driver picks up a pallet, drives into the aisle, raises the forks and puts the pallet on the rack. When a product is needed, the forklift fetches the pallet again. The corner shop works the same way: it is not the shelf that knows where your item is, it is the shopkeeper. If they are off sick that day, you wait.

This setup has 3 limits:

1. **Height:** forklifts work comfortably up to about 10–12 metres.
2. **Aisle width:** aisles must be wide enough for the forklift to turn, which means wasted floor space.
3. **People:** night shifts, weekends, mistakes, fatigue.

## What an AS/RS solves

In an AS/RS the racking can rise to **30–40 metres**. Instead of forklifts, a long rail-guided machine runs in each aisle. It only travels back and forth and lifts up and down; since it never needs to turn, the aisle can be very narrow. The computer knows where every pallet is and tells the machine "aisle 3, column 47, level 18". The machine goes, picks, and brings it back. In short, you give the warehouse a set of coordinates and a postman who never gets tired.

More pallets fit on the same plot, there is less manual handling, and the address of every pallet is on record. Breakdowns, maintenance and waiting affect the availability of the system.

## Parts of an AS/RS

- **Racking (steel structure):** the locations where pallets stand. In some systems the racking also carries the building, with walls and roof hung directly on it. This is called a **rack-supported warehouse**.
- **Stacker crane (SRM):** moves the pallet along the aisle and vertically at the same time. It runs on a floor rail and is guided by a top rail. Most layouts have one per aisle.
- **Conveyors:** take the pallet from the dock to the handover point of the stacker crane.
- **Software (WMS and WCS):** the WMS holds stock and address data. The WCS coordinates transport tasks between the equipment. This is an example split; the actual boundary depends on the integration in the project. For the path of one record between them, see the [pallet trace example](/en/posts/wms-wcs-plc-pallet-trace).

## A pallet's journey

<div data-gorsel="palet"></div>

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Route of a pallet from goods-in to the rack and from the rack to dispatch"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Rack</text><text x="250" y="220">Rack</text><text x="310" y="106">Aisle</text><text x="64" y="55">In</text><text x="64" y="184">Out</text></g></svg><figcaption>Plan view: the blue line shows inbound, the orange line outbound.</figcaption></figure>

1. **Goods in:** a forklift places the pallet on the inbound conveyor and its barcode is read.
2. **Contour check:** size and weight are checked; an overhanging or overweight pallet is sent back.
3. **Inbound station:** the pallet waits for the machine at the head of the aisle.
4. **Stacker crane:** it travels horizontally and vertically at the same time to the address given by the software.
5. **Rack location:** the pallet is put away and the address is written to the stock record.
6. **Outbound station:** the machine does not return empty; it picks up a nearby outbound pallet and brings it to the head of the aisle. This is called a **double cycle**.
7. **Dispatch:** the pallet reaches the dock on the outbound conveyor.

## How many machines?

The racking decides how many pallets you store; the cycle time decides how many you move per hour. Example: 75 pallets come in and 75 go out per hour, 150 movements in total. If one machine makes 25 double cycles per hour it moves 50 pallets. Assume it is productively used 85% of the time: 150 ÷ (50 × 0.85) = 3.5, so at least **4 machines**. Think of the warehouse as a bottle and the machine as its neck. However big the bottle is, the neck decides how fast the water comes out.

If the same warehouse needs 6 aisles to store 55,000 pallets, this layout needs 6 machines for 6 aisles. Then check the peak hour: 6 × 50 × 0.85 = 255 movements, which is above the 150 required. In the opposite case, few pallets and many movements, aisles are added for speed. The budget effect of each extra aisle is in the [comparison of 6 and 8 aisles](/en/posts/what-drives-asrs-warehouse-cost#6-versus-8-aisles).

## Types of AS/RS

| Type | Carries | In short |
|---|---|---|
| **Pallet AS/RS (stacker crane)** | Pallets | High racking and narrow aisles; usually one machine per aisle. |
| **Miniload** | Totes, cartons, boxes | A light, fast version for small parts; common in e-commerce and spare-parts warehouses. |
| **Shuttle system** | Pallets or totes | Small vehicles (shuttles) running on rails on each level, with lifts moving loads between levels. Chosen when hourly movements are high. |
| **Cold-store AS/RS** | Pallets | At temperatures such as −25 °C it reduces the time people spend in the aisles. |

## Which warehouses suit it?

Compare an AS/RS with a conventional warehouse if you answer "yes" to several of these:

- Is land expensive, or is there no room to expand?
- Are there many pallet movements per day?
- Must the warehouse run 24/7?
- Is a controlled environment needed (cold store, pharma, food)?
- Are shipping errors costly?

For a warehouse that moves few pallets occasionally, conventional racking and forklifts are usually more economical. You do not install a café espresso bar in a home that makes 3 cups a day.

## What drives the budget?

An AS/RS combines 3 jobs: steel structure (racking and often the building), machinery (stacker cranes, conveyors) and software. On top come the floor, foundation, fire and seismic demands of a tall building. I broke these items down in [what 2 more aisles cost](/en/posts/what-drives-asrs-warehouse-cost). For a rough budget of your own project, use the [automated warehouse budget tool](/en/tools/asrs-turnkey). When a budget slips, it is usually the floor, foundation and fire items that were forgotten: everyone talks about the price of the machine, nobody asks about the concrete under it.

## 6 key terms

- **Cycle:** the machine picking a pallet, storing it and returning. "40 cycles per hour" describes capacity.
- **Single-deep / double-deep:** whether 1 or 2 pallets are stored one behind the other.
- **Pre-zone:** the area with conveyors and check stations where pallets are inspected before entering.
- **Contour check:** a light gate that detects overhanging loads; a pallet that fails cannot enter the racking.
- **System availability:** the share of planned operating time in which the system is able to work. The contract sets the measuring period and which stoppages count; do not confuse it with access to individual pallets in the racking.
- **WMS / WCS:** warehouse management software / the control software that drives the machines.

## Frequently asked questions

**Is an AS/RS the same as an automated warehouse?**
In everyday use, usually yes. AS/RS, AS-RS and ASRS are spellings of the same abbreviation. "High-bay" only describes a warehouse with tall racking; it does not have to be automated.

**What is the difference between a stacker crane and a forklift?**
A forklift is a free-moving vehicle driven by a person. A stacker crane is tied to the rail in its aisle and carries out tasks sent by the control software.

**Which standards apply?**
EN 15512 and EN 15620 for racking, EN 528 for the machine, FEM 9.851 for cycle time calculation, among others. I collected them all with source links in the [AS/RS standards guide](/en/posts/asrs-standards-guide-fem-en-vdi).

As a next step, [types of warehouse racking](/en/posts/warehouse-racking-system-types) compares AS/RS with the other racking types. For my site experience, see the [ÜÇGE DRS project file](/en/projects/ucge-drs).

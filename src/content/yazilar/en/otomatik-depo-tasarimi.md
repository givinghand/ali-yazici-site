---
title: "Designing an automated warehouse: from data to layout and structure"
seo: "How an AS/RS is designed"
description: "The AS/RS design sequence: load data, capacity, stacker crane cycle, simulation, rack structure, seismic, floor and fire."
answer: "Design starts with load unit and order data. Storage capacity and hourly flow are then calculated separately, the cycle is checked with a defined method such as FEM 9.851, and rack, seismic, floor and fire are solved together."
date: 2026-12-31
tags: [AS/RS, design, FEM 9.851, simulation, seismic]
---

The number of aisles is set by hourly flow as much as by capacity; the two are calculated separately.

<aside class="anlati" aria-label="Short example">
<p>A restaurant’s tables are one number and the plates its kitchen sends per hour another. A warehouse can have enough slots and still too few machines.</p>
</aside>

## Load data

Collect size, worst-case weight, deflection and packaging of the pallet or tote, item count, turnover, peak hour and growth. Assuming average weight and even distribution is the commonest mistake. Fast movers go near the exit, heavy loads low.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Pallet and tote load units"></div>

## Cycle time

A single cycle only stores or retrieves; a dual cycle does both in one trip. FEM 9.851 calculates with reference points. State the calculation case and tolerance in the contract; machine cycle and whole-system hourly capacity are not the same.

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Four-way pallet shuttle in a rack lane"></div>

## Simulation

Discrete event simulation tests inbound, outbound, conveyor buffers, failures and recovery together. Always run the peak hour, one aisle down and a changed order profile. Write results as numbers to compare in site tests.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="In-rack sprinkler line"></div>

## Rack structure

Racks are calculated to EN 15512, tolerances and clearances to EN 15620 or FEM 9.831. Seismic parameters follow the national code (in Turkey TBDY 2018) and are never relaxed to save. Check 3 fill states (full, half, unbalanced). The rack designer gets crane wheel and guide forces in writing.

## Floor, fire

Floor bearing and settlement limits, anchors and flatness are given together with the rack design. Sprinklers, smoke detection and safe machine stop are agreed in writing with the fire brigade and insurer from the start.

Next: [standards guide](/en/posts/asrs-standards-guide-fem-en-vdi), [warehouse types](/en/posts/automated-warehouse-types), [tender](/en/posts/automated-warehouse-tender).

## Frequently asked questions

**Why separate capacity and flow?**
Capacity says how many loads are stored, flow how many move per hour; one can suffice while the other does not.

**Is simulation necessary?**
On large systems with several inputs it is the safest way to see bottlenecks before buying.

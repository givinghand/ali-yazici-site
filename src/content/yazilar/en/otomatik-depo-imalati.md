---
title: "Automated warehouse manufacturing and quality control"
seo: "AS/RS rack fabrication and quality"
description: "How AS/RS racking and equipment are made: bill of materials, EN 10204 3.1, punching, welding, galvanizing, inspection plan, FAT and addressed shipping."
answer: "The order in AS/RS manufacturing is: bill of materials from the 3D model, certified steel, first article check, punching and welding, coating, trial assembly or FAT, addressed packing and a signed shipping release."
date: 2026-12-31
tags: [AS/RS, manufacturing, quality control, galvanizing, FAT]
---

A fault found in the factory is a correction; a fault found on site is a waiting crane. A high-bay warehouse fits tens of thousands of parts into one system, so every manufacturing gate has to close with a record.

<aside class="anlati" aria-label="Short example">
<p>Flour measured wrongly shows up while kneading, not after the cake leaves the oven. A rack hole is measured in the factory, not 30 m up.</p>
</aside>

## Parts tree

On large projects the parts list comes from the 3D structural model. Each part has its type, wall thickness, hole pattern, revision and erection address (axis, module, package). A different thickness gets its own stock code.

Put this in the contract: a clash-free model is approved before fabrication; the site receives an erection list by axis and level with barcoded packing lists, not only grand totals. No work order is issued from a list without a revision number.

## Steel choice

For load-bearing steel, order an EN 10204 3.1 certificate, which carries test results of the delivered product. A 2.2 document does not prove the delivered batch. At goods-in, match the heat number to the mark on the section and quarantine mismatches.

S355 is not stiffer than S235 in the same section; it is stronger, but deflection is still checked. Uncertified steel does not enter production.

<div data-foto="otomatik-depo-roll-form-hatti" data-alt="Roll forming line shaping rack profiles"></div>

## Punching, welding

Before series production the first article is measured: hole pitch and diameter, section shape, length, straightness, burrs and connection fit. Tool wear and hole drift are then checked at set intervals.

Welding needs an approved procedure, a qualified welder and an inspection method (ISO 3834, EN 1090). Fixtures reduce distortion and shimming on site.

<div data-foto="raf-profili-cnc-delme" data-alt="Steel section being drilled on a CNC line"></div>

## Coating

On pre-galvanized strip, Z275 means 275 g/m² of zinc over both faces together; it is not 275 microns. Write the coating class as its own field in the purchase specification.

Closed sections galvanized after fabrication need drain holes of at least 13 mm; lapped faces are either fully welded or left with a gap above 2.5 mm. Otherwise trapped acid bleeds out as rust stains weeks after erection. Fresh zinc is roughened before painting.

<div data-foto="galvaniz-kaplama-askida-profil" data-alt="Rack profiles hanging on the coating line"></div>

## Quality gates

An inspection plan has 3 kinds of gate: H signed hold, W invited witness, R record review.

- H: material certificate, first article, welding and shipping release
- W: incoming measurement, process checks, coating
- No next step until an H point is closed

Stacker cranes and conveyors pass a factory acceptance test (FAT). Under EN 528:2021+A1:2022 the static test load factor for a stacker crane is 1.25, the dynamic 1.10 and the static holding time 5 minutes. Test with the customer’s own pallet where possible. Do not release shipment on an incomplete test.

## Packing, shipping

Loading follows the erection sequence, not factory convenience. Parts and bolt kits (3% spare) for each erection sub-zone are labelled separately; beams of similar length never share a bundle.

A non-conformance report records part, batch, quantity, drawing revision, photo and quarantine location, then traces where the faulty batch is in the factory, on the road and on site. A truck without a signed release form is not unloaded unchecked.

<div data-foto="sevke-hazir-raf-paketleri" data-alt="Rack members packed for shipment"></div>

Next: [project stages](/en/posts/automated-warehouse-project-stages), [stacker crane parts](/en/posts/stacker-crane-parts) and [abbreviations](/en/posts/automated-warehouse-abbreviations).

## Frequently asked questions

**How do FAT and SAT differ?**
FAT is done at the factory before shipment, SAT on site after installation. Neither replaces the other.

**Why ask for a 3.1 certificate?**
It gives the test results of the delivered batch and links a part to its heat if damage is disputed.

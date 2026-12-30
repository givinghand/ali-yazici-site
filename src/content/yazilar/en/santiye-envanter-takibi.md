---
title: "How do you set up site inventory tracking?"
seo: "Construction Site Inventory Tracking: Steel and AS/RS"
description: "Track the quantity to be made, received on site and issued to the subcontractor in one code list, with checks, contract clauses and delivery dates."
answer: "3 quantities are tracked for every product code: the total to be made, the quantity received on site and the quantity issued to the steel erection crew. The differences show whether material is at the factory, in the store or with the subcontractor. The subcontractor’s inventory controller reports to the main contractor every day, and a weekly joint count verifies the record. The next delivery date is worked out from how many days the material on site will last."
date: 2026-12-24
updated: 2026-12-26
tags: [inventory, material-tracking, deliveries, subcontractor, steel-erection, automated-warehouse]
---

There are 11,400 beams on site and the crew has still stopped. What it is waiting for is not a beam but a seismic brace.

Steel work involves many products: 15 types of bolt, nuts, beams, uprights, seismic columns, braces, sigma profiles. Total tonnage will not tell you which one runs out first. The system below follows every product by code, from the factory to the point where it is erected. The codes and quantities in the example are illustrative.

<aside class="anlati" aria-label="Short example">
<p>If you do not note that you lent your only drill to a neighbour, next day you search the whole house when building a cupboard. On site, shared equipment passes through far more hands.</p>
</aside>

## 3 quantities

Keep 3 quantities for every product code:

1. **Total to be made:** how many pieces does the approved design need?
2. **Received on site:** how many have arrived, been counted and been accepted as sound?
3. **Issued to the subcontractor:** how many of those were handed to the steel erection crew against a signature? Returns are deducted.

A fourth figure comes from the progress report: **the quantity erected.** The differences between them tell you where the material is.

![4 quantities, the 3 checks between them and where the material is](/yazilar/saha/envanter-akisi-en.svg)

| Difference | What does it show? | Who do you ask? |
|---|---|---|
| Total − received | At the factory or in transit | Manufacturer |
| Received − issued | Should be in the main contractor’s store | Storekeeper |
| Issued − erected | Should be with the subcontractor | Subcontractor’s inventory controller |

## Example: 310 modules

An AS/RS warehouse needs 310 rack modules. Steel erection of 120 modules is complete. Bolts and nuts include 3% spares.

| Code | Product | Total | Received | Issued | Erected |
|---|---|---:|---:|---:|---:|
| AY-01 | Upright | 1,240 | 880 | 640 | 480 |
| KR-27 | Pallet beam | 18,600 | 11,400 | 8,700 | 7,200 |
| DK-01 | Seismic column | 310 | 200 | 160 | 120 |
| DC-01 | Seismic brace | 1,550 | 780 | 690 | 600 |
| SG-20 | Sigma profile | 2,480 | 1,520 | 1,200 | 960 |
| CV-16 | M16 bolt | 95,790 | 66,000 | 45,000 | 36,000 |
| SM-16 | M16 nut | 95,790 | 60,000 | 45,000 | 36,000 |

The differences in the same table show where the material is:

| Code | Factory or transit | In store | With subcontractor |
|---|---:|---:|---:|
| AY-01 | 360 | 240 | 160 |
| KR-27 | 7,200 | 2,700 | 1,500 |
| DK-01 | 110 | 40 | 40 |
| DC-01 | 770 | 90 | 90 |
| SG-20 | 960 | 320 | 240 |
| CV-16 | 29,790 | 21,000 | 9,000 |
| SM-16 | 35,790 | 15,000 | 9,000 |

These figures come from the record. Only a count shows whether there really are 2,700 beams in the store.

## Product code list

Tracking starts when everyone looks at the same code. If the manufacturer, the store and the subcontractor use different names for one product, the 3 lists will never agree.

<aside class="anlati" aria-label="Short example">
<p>You may have 5 kilos of flour and 30 eggs in the kitchen, but without baking powder you can't make the cake. On site too, one missing connector stops erection even when the total tonnage looks sufficient.</p>
</aside>

- **Give every different product its own code.** A part with a different length, thickness, hole pattern or coating is a different product. M16×40 and M16×50 bolts do not share a row.
- **Write down the quantity per module.** The total comes from it: number of modules × quantity per module, plus spares for fasteners.
- **Keep the revision in a separate column.** When the design changes, so does the total. Parts made to the old revision are shown separately.
- **Fix the counting unit.** Bolts arrive in boxes and are used by the piece. The list has one unit, with the quantity per box beside it.

| Group | Typical products | How is it tracked? |
|---|---|---|
| Main members | Uprights, seismic columns | Pieces, module and revision |
| Beams and bracing | Pallet beams, seismic braces, seismic beams | Pieces, length and connection type |
| Secondary parts | Sigma profiles, rails, connector plates | Pieces and length |
| Fasteners | Bolts, nuts, washers, anchors | Boxes and pieces, grade, length and batch no. |

In structural bolting, the bolt, nut and washer work together. Do not mix parts from different systems, and keep the box label until the last piece is used.

## 3 checkpoints

A quantity moves from one stage to the next only with a document. Without the document, the figure does not change.

| Step | Document | Check | Who signs? |
|---|---|---|---|
| Factory to site | Packing list, delivery note | Boxes counted during unloading, parts the same day | Storekeeper and subcontractor’s inventory controller |
| Store to subcontractor | Request by module, issue slip | Does the request exceed what the next modules need? | Storekeeper and recipient |
| Subcontractor to structure | Daily progress, weekly count | Does issued − erected match the count? | Both controllers |

The quantity on the delivery note and the quantity accepted go in separate columns. Damaged and wrongly coded parts are not added to the received quantity; they stay on their own list until closed. See [missing parts and rack modules](/en/posts/missing-parts-and-rack-modules) for the details.

If any of the following appears, correct the record the same day:

| What the record shows | Likely cause | Action |
|---|---|---|
| Received exceeds total | Over-delivery or an old revision | Compare with the latest revision, stop deliveries |
| Issued exceeds received | Unrecorded receipt or wrong code | Check delivery notes code by code |
| Erected exceeds issued | Material without a slip, or overstated progress | Count the modules on site |
| Subcontractor holds more than 2 weeks’ work | Excessive requests | Hold new issues, take the surplus back into store |

## Tracking production

You cannot plan a delivery on “production is at 70%”. Ask the manufacturer for 4 figures per code every week:

1. Cut and drilled
2. Welded
3. Painted or galvanised
4. Packed, labelled and ready to ship

Use only the fourth figure in the plan. A part that is not back from coating may not be on site next week. For critical products, visit the factory, count the packed bundles and compare their labels with the list.

Call deliveries off **in module order**, not by tonnage. A truck full of one product suits the manufacturer; a mixed load that completes an area suits the site. The packing list must show the module or area code of every box.

## Inventory controller

The subcontract should require the subcontractor to appoint an inventory controller. If it is a side job for the foreman, the record stops in the first busy week. This person receives the material, counts it and reports directly to the main contractor every day.

**Every day:**

- Counts incoming trucks with the storekeeper and files the delivery note with the count.
- Signs the issue slips and has the material stacked by module area.
- Gets the material used in each module from the foreman and records it.
- Sends the daily inventory report before the end of the shift: received, issued, used, damaged, missing.

**Every week:** joins the joint count and prepares the material request for the next 2 weeks.

This person works for the subcontractor and so cannot be the only check. The main contractor keeps the store record itself, and the 2 records are compared every week. Pay, leave and work instructions also stay with the subcontractor. The main contractor asks for reports and does not manage the employee; write that boundary into the contract with your legal team. The person who runs the till should not be the only one who counts it. That is no insult to anyone; it keeps both sides clear of suspicion.

## Contract clauses

Fill in the periods and percentages (…) for your job and have the text reviewed by a lawyer before signing.

> **Inventory controller:** The Subcontractor shall keep at least one full-time inventory controller on site from the first material delivery until completion. The controller shall send the daily inventory report directly to the Company by … every working day. Any replacement shall be notified in writing … days in advance, and the new controller shall take over on the basis of a count.

> **Handover and responsibility:** Material passes to the Subcontractor with a signed issue slip. The Subcontractor is responsible for loss and damage from signature until the erected work is accepted. Shortages and damage seen at handover shall be reported in writing the same day.

> **Counts:** The parties shall count together every week and sign the record. A party that does not attend is deemed to accept the result unless it objects within … working days.

> **Waste and loss:** There is no loss allowance for main members. For fasteners the allowance is …% of the quantity issued. Shortages above the allowance without a documented cause shall be charged to the Subcontractor at the unit prices in the annex.

> **Returns:** On completion, surplus material shall be returned to the store sorted by code, counted and labelled. The final account shall not be closed until the return record is signed.

Under Turkish law the return clause also has a statutory basis: where the client supplies the material, the contractor must use it with care, account for it and return what is left (Turkish Code of Obligations, art. 472). The contract sets out how and when. Other clauses are covered in [subcontractor management](/en/posts/construction-subcontractor-management-procedure).

## Excel layout

An Excel file with 6 sheets is enough to start. Every movement is one row, and old rows are never deleted.

| Sheet | Columns | Who fills it in? |
|---|---|---|
| Codes | Code, description, revision, quantity per module, total | Technical office |
| Production | Week, code, cut, welded, coated, ready to ship | Manufacturer |
| Deliveries | Date, delivery note no., code, quantity on note, counted, damaged, wrong code, accepted | Storekeeper |
| Issues | Date, slip no., code, module, issued, returned, received by | Storekeeper |
| Counts | Date, code, location, counted, on record, difference, cause | Both parties |
| Summary | All quantities and differences by code | Formulas, never typed |

The formulas in the summary are simple. With the code in column A:

| Column | Formula |
|---|---|
| C, received | `=SUMIF(Deliveries!C:C,A2,Deliveries!H:H)` |
| D, issued | `=SUMIF(Issues!C:C,A2,Issues!E:E)-SUMIF(Issues!C:C,A2,Issues!F:F)` |
| Should be in store | `=C2-D2` |

The total sits in column B and the quantity erected in column E. E is the number of modules in the daily progress report multiplied by the quantity per module. Scan delivery notes and issue slips under their numbers into one folder, so the document behind every figure can be found.

## Weekly count

You do not need to count everything every week. Count the products that can stop erection weekly and the rest once a month. 2 examples of the calculation:

| Material with subcontractor | KR-27 beam | CV-16 bolt |
|---|---:|---:|
| Issued | 8,700 | 45,000 |
| Erected | 7,200 | 36,000 |
| Damaged, on record | 10 | 0 |
| Should be in hand | 1,490 | 9,000 |
| Counted | 1,478 | 8,100 |
| **Missing** | **12** | **900** |

The 900 bolts are 2% of the quantity issued. If the contract allowance is 2%, the shortage is within the limit. Beams have no allowance, so the 12 pieces are traced the same week: did they go to another area, is a slip missing, or were they cut and used elsewhere?

## What stops the work

To find how many modules the material on site will cover, divide the quantity not yet erected by the quantity per module. Material in the store and with the subcontractor counts together.

| Code | On site, not erected | Per module | Modules covered |
|---|---:|---:|---:|
| AY-01 | 400 | 4 | 100 |
| KR-27 | 4,200 | 60 | 70 |
| DK-01 | 80 | 1 | 80 |
| DC-01 | 180 | 5 | **36** |
| SG-20 | 560 | 8 | 70 |
| CV-16 | 30,000 | 300 | 100 |
| SM-16 | 24,000 | 300 | 80 |

<div data-gorsel="envanter"></div>

There are enough uprights and bolts on site for 100 modules, but only **36 modules** can be completed. The scarcest product sets the limit. Discuss this figure in the weekly meeting instead of tonnage.

<aside class="anlati" aria-label="Short example">
<p>If a table for 10 has 10 plates and 10 glasses but only 4 forks, 4 people can eat at a time. The scarcest part likewise decides how many modules the material on site will complete.</p>
</aside>

## Calling off deliveries

The crew erects the steel for 4 modules a day. Divide the modules covered by 4 to get the number of working days the material will last. Compare that with the lead time, including production and transport, plus a 2-day margin:

| Code | Days covered | Lead time + margin | Time left | Decision |
|---|---:|---:|---:|---|
| DC-01 | 9 | 10 + 2 | −3 | Late, call off today |
| KR-27 | 17.5 | 12 + 2 | 3.5 | Call off this week |
| DK-01 | 20 | 14 + 2 | 4 | Call off this week |
| SG-20 | 17.5 | 10 + 2 | 5.5 | Put on next week’s list |
| AY-01 | 25 | 14 + 2 | 9 | Monitor |
| SM-16 | 20 | 5 + 2 | 13 | Monitor |
| CV-16 | 25 | 5 + 2 | 18 | Monitor |

The braces will last 9 days and new ones take 10. Even if they are called off today, the crew waits one day. One day’s work needs 20 braces; bringing forward a small batch of that size is usually cheaper than keeping the crane and crew waiting. You can work out the cost of the wait as in [crane waiting time and crew](/en/posts/crane-waiting-time-and-crew).

Take the daily rate from the actual average of the last 2 weeks. If the rate goes up, every date moves forward.

## General steelwork

The same 3 quantities apply to factories, hangars and bridges, but the tracking unit changes. Rack products are identical to one another; in structural steelwork most pieces are unique and are followed by their own erection mark.

| Subject | AS/RS racking | General steelwork |
|---|---|---|
| Tracking unit | Product code and pieces | Erection mark |
| Missing part | Another piece with the same code can be used | No substitute, that piece has to arrive |
| Source of the total | Quantity per module × modules | Parts list in the fabrication drawings |
| Progress measure | Modules completed | Grid areas completed, with tonnage |
| Extra documents | Coating and batch records | Material certificates, weld and paint inspection |

Suppose 260 pieces of a 420-piece steel structure have arrived:

| Area | Needed | Received | Issued | Status |
|---|---:|---:|---:|---|
| Grid 1–3 | 96 | 96 | 96 | Material complete |
| Grid 3–5 | 88 | 81 | 60 | 7 pieces missing |
| Grid 5–7 | 110 | 68 | 0 | Waiting |
| Grid 7–9 | 126 | 15 | 0 | Pieces that came early |
| **Total** | **420** | **260** | **156** | **62% received** |

62% of the pieces are on site, but Grid 1–3 is the only area with all its material. The 15 pieces for Grid 7–9 take up space while Grid 3–5 waits for 7. The first thing to ask the factory for is the shipping date of those 7 pieces, by mark.

## Start-up checklist

Before the first truck arrives:

<div data-gorsel="kontrol-ac"></div>

- The code list matches the latest revision, and the manufacturer and subcontractor use the same list.
- The total and the quantity per module are written down for every code.
- The inventory controller’s name, duties and reporting time are in the contract.
- The loss allowance, unit prices and return procedure are in the contract annex.
- The packing list shows the module or area code.
- The laydown area is divided into zones, with a covered, locked store for bolts.
- The issue slip is numbered and has 2 signatures.
- The day of the weekly count and the people attending are fixed.
- The manufacturer has confirmed the lead time of every product in writing.

<div data-gorsel="kontrol-kapa"></div>

If you enter the delivery dates in the [3-week look-ahead](/en/templates/three-week-look-ahead), work without material does not get onto the plan.

## Frequently asked questions

**Who pays the inventory controller?**
The subcontractor does, and includes the cost in the quote. If the requirement is added later it leads to a claim for extra payment, so state it when you ask for quotes.

**Do you need barcodes or QR codes?**
No. Scanning labels saves time once the code list and issue slips work. Without that discipline, wrong data is simply entered faster.

**Should a small job keep the 3 quantities separately?**
Yes, but with fewer codes. On a job with 20 codes, updating the same file once a week is usually enough.

**Should the subcontractor have a separate store?**
Preferably, yes. If issued material stays in the main contractor’s stacks, the count cannot tell who holds it.

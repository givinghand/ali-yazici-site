---
title: "Why do 2 crews measure the same formwork differently?"
seo: "Formwork Take-off: Door Openings and Reveals"
description: "Measure one wall under 2 measurement rules. Handle the door opening and reveals without double counting and see why you get 27.22 or 30.00 m²."
answer: "The gap usually comes from the measurement rule, not from a measuring error. One rule deducts the door opening and adds the reveals; another leaves small openings in and does not pay reveals separately. The example wall gives 27.22 m² under the first and 30.00 m² under the second. Mixing them, leaving the opening in and adding the reveals as well, over-measures at 31.62 m²."
date: 2026-12-22
updated: 2026-12-26
tags: [take-off, formwork, openings, reveals, measurement-rule, progress-payment]
---

2 crews measured the same wall. One deducted the door opening. The other left it in and listed the reveals separately.

Before you get the tape out again, read the measurement clause in the contract. Both crews may have taken the same dimensions and applied different rules. The wall and the 2 rules below are illustrative; on your own job, follow the unit price description or the contract. Ask how big a flat is and the agent quotes gross while you quote net. Both of you are right, and it takes a while to realise you mean the same flat.

<aside class="anlati" aria-label="Short example">
<p>Buying a tablecloth you measure the tabletop; the varnisher may count the edges as part of the job too. Both calculate an area, but the scope differs.</p>
</aside>

## One drawing

The wall is 5.00 m long, 3.00 m high and 0.30 m thick, with a 1.00 × 2.20 m door opening. Both ends meet columns, so there is no formwork on the end faces.

![Wall with a door opening: elevation, section and reveal faces](/yazilar/saha/perde-kalip-en.svg)

3 surfaces are measured:

- **Gross faces:** 2 faces × 5.00 × 3.00 = 30.00 m²
- **Opening:** 2 faces × 1.00 × 2.20 = 4.40 m²
- **Reveals:** (2.20 + 2.20 + 1.00) × 0.30 = 1.62 m². 2 sides and the head; the slab is at the bottom, so there is no lower face.

## Rule 1: deduct the opening

The rule says that all openings are deducted and that formed return faces are measured separately.

| Row | Count | Length / width | Height / thickness | Quantity |
|---|---:|---:|---:|---:|
| Wall face | 2 | 5.00 | 3.00 | 30.00 m² |
| Door opening | −2 | 1.00 | 2.20 | −4.40 m² |
| Reveal, sides | 2 | 2.20 | 0.30 | 1.32 m² |
| Reveal, head | 1 | 1.00 | 0.30 | 0.30 m² |
| **Total** | | | | **27.22 m²** |

## Rule 2: keep small openings

The rule says that openings up to 4.00 m² on one face are not deducted and that the reveals are covered by that surplus. The door is 2.20 m², so it stays in.

| Row | Count | Length / width | Height / thickness | Quantity |
|---|---:|---:|---:|---:|
| Wall face | 2 | 5.00 | 3.00 | 30.00 m² |
| Door opening | – | 1.00 | 2.20 | not deducted, 2.20 < 4.00 |
| Reveals | – | | | not measured separately |
| **Total** | | | | **30.00 m²** |

## When the rules get mixed

The second crew’s sheet leaves the opening in and lists the reveals: 30.00 + 1.62 = **31.62 m²**. That result fits neither rule. The reason for not deducting the opening is to cover the work on the reveals; adding them again pays for the same work twice.

It happens the other way round too. A crew that deducts the opening and forgets the reveals gets 25.60 m² and never measures 1.62 m² of formwork it actually built.

| Sheet | Quantity | Difference from rule 1 |
|---|---:|---:|
| Opening deducted, reveals forgotten | 25.60 m² | −1.62 m² |
| Rule 1 | 27.22 m² | 0 |
| Rule 2 | 30.00 m² | +2.78 m² |
| Opening left in, reveals added too | 31.62 m² | +4.40 m² |

## How large does it get?

Say there are 4 of these walls on each of 12 floors. The 2.78 m² between the 2 rules becomes 133.44 m² over 48 walls. At TRY 780/m² for formwork, that changes the amount by **TRY 104,083**. Nobody measured wrongly; one sentence in the contract was not read.

## Which row does the clause change?

Before measuring, find these 4 answers in the contract and write them at the top of the sheet:

1. Are openings deducted, and above what area?
2. Does the threshold apply to one face or to both faces together? In this example 2.20 and 4.40 m² fall on either side of it.
3. Are return faces such as reveals, upstands and edges measured separately?
4. Does the same rule apply in the main contract and in the subcontract?

The fourth question is the expensive one. If the client pays you for 27.22 m² and you pay the subcontractor for 30.00 m², the difference comes out of your pocket on every floor. Buy tangerines by the kilo and sell them by the piece, and you cannot claim a profit without looking at their size.

## Entering it in the template

The “Measurement rule” sheet of the [quantity take-off template](/en/templates/quantity-take-off-sheet) measures this wall under both rules side by side. Enter the wall and door dimensions and the largest opening that is not deducted; both results and the difference appear. For your own elements use the “Take-off” sheet: put the opening on its own row with the minus sign in column F and the reveals on another row with a plus. If the opening is not deducted, set its count to 0 instead of deleting the row; the checker can then see that it was left in on purpose and not forgotten.

For a second check of the quantities, follow the order in [accurate quantity take-off](/en/posts/quantity-takeoff-accuracy).

## Frequently asked questions

**Which rule applies in Turkish public works?**
The measurement clause in the unit price description attached to the contract. Descriptions vary from item to item; do not apply the concrete rule to formwork, or the formwork rule to plaster.

**Does a take-off from the model solve this?**
The model gives the net surface correctly but does not know the contract rule. You apply the threshold and the reveal rule in the model’s quantity settings or in the table that follows.

**What if the subcontractor measured under a different rule?**
Convert both sheets to the same rule and compare them row by row. If the contract is silent, agree on one wall, record it in signed minutes and then apply it to every floor.

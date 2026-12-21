---
title: "Accuracy in quantity take-off"
description: "The order to follow for reliable quantities in the technical office: item list, measurement rules, take-off sheet layout, cross-checks and revision tracking."
answer: "For reliable quantities, first fix the item list and what each item includes, write down the measurement rule, keep the take-off sheet traceable, cross-check results with a different method, process every revision and have a second person review the work. Quantity take-off is a controlled process, not a single calculation."
date: 2026-03-06
updated: 2026-12-21
category: Maliyet
tags: [quantity-takeoff, technical-office, estimate, progress-payment]
---

Tender, budget, purchasing and progress payments are all fed from the same place: **quantities**. An error in the take-off repeats in every link of the chain. That is why, in the technical office, quantity take-off should be treated not as a "calculation" but as **a controlled process**.

## 1. Item list first

Before the take-off starts, the work items and their descriptions must be clear. If the same work is measured under two different items it is counted twice; an item with a vague description is measured either short or over. The item description should state clearly what is included and what is excluded (for example, whether formwork is included in concrete).

## 2. Write the rule down

Rules such as opening deductions, lap lengths, waste, and beam–slab intersections must be applied the same way on every project. If the rule is not written down, two engineers will get different results from the same drawing. A short "measurement rules" page ends most disputes before they start.

## 3. Take-off sheet layout

In a good take-off sheet every row should be traceable: **drawing no., grid/floor, description, count × dimensions, quantity**. A table that says "total 1,240 m³" but does not show where it comes from cannot be checked. Subtotals by floor and block can be carried directly into both the work programme and the progress payment.

### A wall with a door opening

Let two people measure the same wall. It is 6.00 m long and 2.80 m high with a 1.00 × 2.20 m door. The second person finds a wall face of 16.74 m².

| Line | Calculation | First measurement | Second measurement |
|---|---|---:|---:|
| Gross wall | 6.00 × 2.80 | 16.80 m² | 16.74 m² |
| Deduction (door) | 1.00 × 2.20 | −2.20 m² | −2.20 m² |
| **Net wall** | gross − deduction | **14.60 m²** | **14.54 m²** |

The difference is 0.06 m², or 0.4%. With a tolerance of 1% the line passes; if it did not, you would go back to the drawing rather than take the average. The measurement rule in the contract says from what size openings are deducted.

**[Download the take-off sheet template (.xlsx)](/sablonlar/metraj-cetveli-sablonu.xlsx)**: this wall is loaded as the example line; the deduction is entered with a minus sign and the second-measurement column checks the difference by itself.

## 4. Cross-checks

An independent check should be made for each main item:

- Is the ratio of concrete volume to formwork area within a reasonable range for the building type?
- Is the reinforcement tonnage / concrete volume (kg/m³) consistent with similar projects?
- Do wall areas agree with plaster and paint areas?

Ratios do not give a definite answer, but they catch large errors quickly. I used these ratios for the frame in the [structural frame cost engine](/en/tools/structural-frame-cost).

Before any take-off exists, the [building unit cost tool](/en/tools/building-unit-cost), which uses the official cost per m², is a quick check on the total.

## 5. Track revisions

When the design is revised, which part of the take-off is affected should be recorded. If the revision number does not appear on the take-off sheet, which drawing was used for the payment becomes a matter of dispute. I describe the document side in the [revision management post](/en/posts/construction-document-control-and-revisions).

## 6. A second pair of eyes

For critical items, the person who takes off the quantities and the person who checks them should be different. Checking is not recalculating the result; it is **sampling** a few rows against the drawing and looking at the ratios.

## Take-off checklist

- Is the item list written down, with what each item includes and excludes?
- Was the measurement rule (deducting openings, laps, formwork area and so on) set at project start and shared with everyone?
- Does every line of the take-off sheet carry a drawing number, grid line and floor?
- Were totals tested with at least one ratio check (concrete m³ / floor area m², rebar kg / concrete m³)?
- Have the latest revision drawings been processed, with changed lines marked?
- Has someone other than the author reviewed and signed the take-off?

## Frequently asked questions

**What is the difference between a take-off and an estimate?**
A take-off gives the quantities of work items. An estimate multiplies those quantities by unit rates and sums them. The take-off comes first and the estimate is built on it.

**Should take-offs be done in Excel or in dedicated software?**
Either works. What matters is that the layout is traceable: you should see which drawing and which dimension every line comes from. Quantities taken from a BIM model need the same checks; see [BIM take-off and 5D cost](/en/posts/bim-quantity-takeoff-and-5d-cost).

**What is a ratio check?**
Comparing a total quantity with typical ratios from similar buildings. If the rebar kg / concrete m³ ratio is far from what a building of the same type would show, there is a dimension or unit error somewhere.

**Why does the payment quantity differ from the design quantity?**
Payments follow the work actually built on site and recorded on measurement sheets. Site changes, revisions and items not built create the gap, which is why the design take-off is only a control tool.

## In short

Accurate quantities are the sum of clear item descriptions, a written measurement rule, a traceable sheet, ratio checks and revision tracking. Once these five are in place, the differences between tender and payment can also be explained.

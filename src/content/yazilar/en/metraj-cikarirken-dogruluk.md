---
title: "Reconciling 2 quantity take-offs for the same wall"
seo: "Accuracy in quantity take-off"
description: "Find the difference between 2 measurements of one wall. Check the door opening, drawing revision and measurement rule on the take-off sheet."
answer: "Before you interpret the difference between 2 measurements, check that both use the same drawing revision and the same measurement rule. In the example one person takes the height of a 6.00 m wall as 2.80 m and another as 2.79 m. After deducting the door the net areas are 14.60 and 14.54 m², a difference of 0.4%. A reliable take-off needs written item descriptions and rules, a traceable sheet and a check by a second person."
date: 2026-03-06
updated: 2026-12-26
tags: [quantity-takeoff, technical-office, estimate, progress-payment]
---

2 people measured the same wall: one took the height as 2.80 m, the other as 2.79 m. On a 6.00 m wall that 1 cm makes the gross area 16.74 instead of 16.80 m². Before deducting the door opening, compare the drawing revision and the lengths taken. The net difference only means something if both measurements follow the same rule.

A quantity error can affect the tender, the purchase order and the next payment application. That is why the checks below are made while the quantities are being taken off. When a tailor holds the tape wrong once, it is not only the sleeve that comes out short; the wrong cloth was bought and the wrong price paid.

## 1. Item list first

Before the take-off starts, the work items and their descriptions must be clear. If the same work is measured under 2 different items it is counted twice; an item with a vague description is measured either short or over. The item description should state clearly what is included and what is excluded (for example, whether formwork is included in concrete).

## 2. Write the rule down

Rules such as opening deductions, lap lengths, waste, and beam–slab intersections must be applied the same way on every project. If the rule is not written down, 2 engineers will get different results from the same drawing. Collect the rules on one page and attach it to the take-off sheet. Even a card game starts with “which rules are we playing?” Settle that halfway through and nobody finishes the game.

## 3. Take-off sheet layout

In a good take-off sheet every row should be traceable: **drawing no., grid/floor, description, count × dimensions, quantity**. A table that only says "total 1,240 m³" cannot be checked. Subtotals by floor and block can be carried directly into both the work programme and the progress payment. Would you pay a restaurant bill that showed only the total? You look for how many soups and how many mains first.

### A wall with a door opening

Let 2 people measure the same wall. It is 6.00 m long with a 1.00 × 2.20 m door. The first person measures the height as 2.80 m, the second as 2.79 m. Both take the same door size.

| Item | Calculation | Unit | First measurement | Second measurement | Difference |
|---|---|---|---:|---:|---:|
| Height | measured on site | m | 2.80 | 2.79 | −0.01 |
| Gross wall | 6.00 × height | m² | 16.80 | 16.74 | −0.06 |
| Deduction (door) | 1.00 × 2.20 | m² | −2.20 | −2.20 | 0.00 |
| **Net wall** | gross − deduction | m² | **14.60** | **14.54** | **−0.06** |

The whole difference comes from 1 cm of height. On the net area it is 0.06 m², or 0.4%. If the acceptance limit is 1%, the line passes; if it did not, you would go back to the drawing instead of taking the average.

**[Download the take-off sheet template (.xlsx)](/sablonlar/quantity-take-off-sheet.xlsx)**: this wall is on the first 2 rows of the “Take-off” sheet; the deduction is entered with a minus sign, and the second-measurement column compares the difference with the acceptance limit. Not every opening is deducted; the measurement rule in the contract says from what size. For one wall measured under 2 rules, see the [formwork example](/en/posts/formwork-measurement-two-rules).

## 4. Cross-checks

An independent check should be made for each main item:

- Is the ratio of concrete volume to formwork area within a reasonable range for the building type?
- Is the reinforcement tonnage / concrete volume (kg/m³) consistent with similar projects?
- Do wall areas agree with plaster and paint areas?

It is common sense at the supermarket: if you bought 12 loaves for dinner for 3, you need no calculator to see that something went wrong.

Ratios are an approximate check; they show large gaps such as a wrong unit or a forgotten floor. You can see them in the [structural frame cost tool](/en/tools/structural-frame-cost).

Before any take-off exists, the [building unit cost tool](/en/tools/building-unit-cost), which uses the official cost per m², is a quick check on the total.

## 5. Track revisions

When the design is revised, which part of the take-off is affected should be recorded. If the revision number does not appear on the take-off sheet, which drawing was used for the payment becomes a matter of dispute. I describe the document side in the [revision management post](/en/posts/construction-document-control-and-revisions).

## 6. A second pair of eyes

For critical items, the person who takes off the quantities and the person who checks them should be different. Checking is not recalculating the result; it is **sampling** a few rows against the drawing and looking at the ratios. You never spot the typo in your own message; the person who receives it sees it in the first second.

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
Either works. You should be able to see which drawing and which dimension every line comes from. Quantities taken from a BIM model need the same checks; see [BIM take-off and 5D cost](/en/posts/bim-quantity-takeoff-and-5d-cost).

**What is a ratio check?**
Comparing a total quantity with typical ratios from similar buildings. If the rebar kg / concrete m³ ratio is far from what a building of the same type would show, there is a dimension or unit error somewhere.

**Why does the payment quantity differ from the design quantity?**
Payments follow the work actually built on site and recorded on measurement sheets. Site changes, revisions and items not built create the gap, so explainable differences between the budget take-off and the as-built take-off are normal.

---
title: "Checking model quantities before using them for payment"
seo: "BIM take-off and 5D cost"
description: "Compare the concrete volume from the model with the drawing and the contract's measurement rule. Link item codes to 5D cost."
answer: "Model quantities usually need adjusting before they go into a payment. The measurement rule defined in the model may differ from the contract; beam–slab intersections, opening deductions and waste are checked separately. Linking the programme to the model gives 4D, linking cost gives 5D. Compare model and drawing quantities on one floor first; move on once the difference is explained."
date: 2026-09-25
updated: 2026-12-26
tags: [BIM, 5D, quantity-takeoff, cost, digital-construction]
---

BIM (Building Information Modelling) keeps a 3-dimensional model together with quantity, material and location data. Linking the programme gives **4D**; linking cost gives **5D**.

Before using model quantities for payment, check the measurement rules in the contract. The same concrete can be measured twice where a beam meets a slab. Pick one floor first and compare the model volume with the drawing. Once you can explain the difference, apply the calculation to the other floors. Think of the wedding guest who is on both the bride’s list and the groom’s: one person turns up, and you have paid for 2 plates.

<aside class="anlati" aria-label="Short example">
<p>The recipe says one kilo of tomatoes; at the market you also allow for the bruised and trimmed bits. The concrete volume in the model is like the recipe; order and payment quantities are settled by site measurement.</p>
</aside>

## Model take-off

- **Speed:** Concrete, formwork, wall and finish quantities come from the model in one list.
- **Consistency:** When a revision arrives, quantities are recalculated; changed quantities can be compared.
- **Visibility:** Where a quantity comes from can be shown by selecting it in the model; nobody has to search for the measurement during the payment review.

## Pitfalls

1. **The measurement rule may differ.** The rule defined in the model may not match the one in the contract. Beam–slab intersections, opening deductions and waste rules must be applied separately. I explained these rules in the [quantity take-off post](/en/posts/quantity-takeoff-accuracy).
2. **The level of development may be insufficient.** The design model may not contain reinforcement, anchors or small details. Which item will be measured from the model and which by the traditional method should be decided at the start.
3. **Modelling errors pass into the quantities.** Overlapping elements, wrong material assignments or walls modelled twice change the total quantity. Clash detection is also part of the quantity check.

A model is a trainee who does exactly what you say and never asks questions. Draw something wrong and it measures that just as seriously.

## One slab, 2 revisions

The example slab is 12.00 × 8.00 m. In revision A it is 15 cm thick. In revision B it becomes 18 cm and a 2.00 × 1.50 m shaft is opened. The shaft is in the architectural model but has not been cut out of the slab in the structural model.

<div data-gorsel="doseme"></div>

| Item | A: model | A: manual | B: model | B: manual | B difference |
|---|---:|---:|---:|---:|---:|
| Slab area (m²) | 96.00 | 96.00 | 96.00 | 93.00 | +3.00 |
| Concrete (m³) | 14.40 | 14.40 | 17.28 | 16.74 | +0.54 |
| Soffit formwork (m²) | 96.00 | 96.00 | 96.00 | 93.00 | +3.00 |
| Shaft edge formwork (m²) | 0.00 | 0.00 | 0.00 | 1.26 | −1.26 |

In revision A the model and the manual measurement agree; the error only shows in B. Concrete is 3% too high and the edge formwork is missing entirely. If the floor repeats 12 times the difference is 6.48 m³ of concrete. The comparison should therefore be made **item by item and at every revision**, not on the total. Use the [take-off sheet](/sablonlar/quantity-take-off-sheet.xlsx) for the manual measurement and the [structural frame tool](/en/tools/structural-frame-cost) to see whether concrete and formwork ratios are reasonable. Errors hide behind each other in the total; one over, one under, and the sum looks innocent.

## Classification

To link model elements to the item list, a common **classification** is needed. If each element is assigned an item code or cost code, the quantity from the model can be multiplied by the [unit rate](/en/posts/how-to-do-unit-rate-analysis) of that item. Compare the units on both sides first: if the item is priced per m² and the model works in m³, the result is meaningless.

## 4D and 5D

When model elements are linked to activities in the [work programme](/en/posts/construction-schedule-and-critical-path), the construction sequence can be simulated. When cost is added to the same link, the planned spend for each month comes directly from the model, and the [S-curve](/en/posts/cash-flow-and-s-curve) is updated together with the model.

## Where to start?

- Measure the concrete volume of one slab in 2 ways first: from the model and from the drawing.
- Write the reason for the difference and the model version on the take-off sheet.
- Put the modelling and classification rules in writing.
- Set up a common data environment on the document side; I described the routine in the [document control post](/en/posts/construction-document-control-and-revisions).

## BIM take-off checklist

- Is the level of development (LOD) sufficient for the purpose (bid, budget, payment)?
- Are elements modelled in the right category with the right classification code?
- Have model quantities been adjusted to the contract's measurement rule?
- Are items not in the model (scaffolding, waste, temporary works) on a separate list?
- Are quantities compared between revisions?
- Have model quantities been verified against a manual take-off for at least one item?

## Frequently asked questions

**What are 4D and 5D BIM?**
Linking the programme to the 3D model gives 4D (time), and linking cost gives 5D (cost). When each element will be built and what it will cost can then be tracked from the same model.

**Can model quantities be used for payments?**
Yes, if the contract allows it and the model reflects the as-built state. But the contract's measurement rule may differ from what the model calculates, so adjustment and checking are essential.

**Which software is used for BIM take-off?**
Besides modelling tools such as Revit, Tekla and Archicad, Navisworks, Solibri or cost-focused software is used. Whichever tool you choose, write the classification scheme and the modelling rules first.

**Where should the technical office start with BIM?**
With the concrete volume of a single slab. Compare the model quantity with the drawing, turn the difference into a rule, then add floors and blocks. The rules of manual take-off are in [accuracy in quantity take-off](/en/posts/quantity-takeoff-accuracy).

**[Download the take-off sheet (.xlsx)](/sablonlar/quantity-take-off-sheet.xlsx)**: enter the model quantity as the first measurement and the manual one as the second; the file works out the difference.

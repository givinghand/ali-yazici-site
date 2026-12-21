---
title: "BIM take-off and 5D cost"
description: "The advantages and pitfalls of model-based take-off, level of development, classification, links to cost and programme: making BIM genuinely useful in the technical office."
answer: "For the technical office, BIM's real value is the information in the model: quantities, materials, location and time. Model-based take-off is fast and consistent across revisions, but quantities mislead unless the level of development, classification and measurement rules are settled. Adding the programme gives 4D; adding cost gives 5D."
date: 2026-09-25
updated: 2026-12-21
category: Dijital inşaat
tags: [BIM, 5D, quantity-takeoff, cost, digital-construction]
---

BIM (Building Information Modelling) is often presented as a beautiful three-dimensional model. For the technical office, its real value is the **information** inside the model: quantity, material, location and time. When cost information is added to the model, this is called **5D** (3D model + 4D time + 5D cost).

## Model take-off

- **Speed:** Concrete, formwork, wall and finish quantities are taken from the model in minutes.
- **Consistency:** When a revision arrives, quantities are recalculated; changed quantities can be compared.
- **Visibility:** Where a quantity comes from can be shown by selecting it in the model; this shortens payment disputes.

## Pitfalls

1. **The model does not know the measurement rule.** The net volume taken from the model may not match the contract's measurement rule. Beam–slab intersections, opening deductions and waste rules must be applied separately. I explained these rules in the [quantity take-off post](/en/posts/quantity-takeoff-accuracy).
2. **The level of development may be insufficient.** The design model may not contain reinforcement, anchors or small details. Which item will be measured from the model and which by the traditional method should be decided at the start.
3. **Modelling errors pass into the quantities.** Overlapping elements, wrong material assignments or walls modelled twice quietly distort the quantity. Clash detection is also part of the quantity check.

## One slab, two revisions

The example slab is 12.00 × 8.00 m. In revision A it is 15 cm thick. In revision B it becomes 18 cm and a 2.00 × 1.50 m shaft is opened. The shaft is in the architectural model but has not been cut out of the slab in the structural model.

| Item | A: model | A: manual | B: model | B: manual | B difference |
|---|---:|---:|---:|---:|---:|
| Slab area (m²) | 96.00 | 96.00 | 96.00 | 93.00 | +3.00 |
| Concrete (m³) | 14.40 | 14.40 | 17.28 | 16.74 | +0.54 |
| Soffit formwork (m²) | 96.00 | 96.00 | 96.00 | 93.00 | +3.00 |
| Shaft edge formwork (m²) | 0.00 | 0.00 | 0.00 | 1.26 | −1.26 |

In revision A the model looks perfect; the error only shows in B. Concrete is 3% too high and the edge formwork is missing entirely. If the floor repeats 12 times the difference is 6.48 m³ of concrete. The comparison should therefore be made **item by item and at every revision**, not on the total. Use the [take-off sheet](/sablonlar/metraj-cetveli-sablonu.xlsx) for the manual measurement and the [structural frame tool](/en/tools/structural-frame-cost) to see whether concrete and formwork ratios are reasonable.

## Classification

To link model elements to the item list, a common **classification** is needed. If each element is assigned an item code or cost code, the quantity from the model can be multiplied directly by the [unit rate analyses](/en/posts/how-to-do-unit-rate-analysis). An unclassified model is beautiful but silent in terms of cost.

## 4D and 5D

When model elements are linked to activities in the [work programme](/en/posts/construction-schedule-and-critical-path), the construction sequence can be simulated. When cost is added to the same link, the planned spend for each month comes directly from the model, and the [S-curve](/en/posts/cash-flow-and-s-curve) is updated together with the model.

## Where to start?

- First run a pilot with a single item (for example, frame concrete and formwork).
- Put the modelling and classification rules in writing.
- Compare the model quantities with traditional quantities a few times; record the reasons for differences.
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
Besides modelling tools such as Revit, Tekla and Archicad, Navisworks, Solibri or cost-focused software is used. The classification scheme and modelling rules matter more than the tool.

**Where should the technical office start with BIM?**
With a single pilot item, such as reinforced concrete quantities. Compare the model quantity with a manual take-off, turn the differences into rules and widen the scope step by step. The rules of manual take-off are in [accuracy in quantity take-off](/en/posts/quantity-takeoff-accuracy).

## In short

BIM does not eliminate the technical office's work; it **changes** it: less measuring, more checking and rule-setting. When set up correctly, quantities, cost and programme speak in one model.

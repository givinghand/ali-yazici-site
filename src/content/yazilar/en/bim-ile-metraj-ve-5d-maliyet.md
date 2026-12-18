---
title: "Quantities and 5D cost with BIM: what changes for the technical office?"
description: "The advantages and pitfalls of model-based take-off, level of development, classification, links to cost and programme: making BIM genuinely useful in the technical office."
date: 2026-09-25
category: Dijital inşaat
tags: [BIM, 5D, quantity-takeoff, cost, digital-construction]
---

BIM (Building Information Modelling) is often presented as a beautiful three-dimensional model. For the technical office, its real value is the **information** inside the model: quantity, material, location and time. When cost information is added to the model, this is called **5D** (3D model + 4D time + 5D cost).

## Take-off from the model: advantages

- **Speed:** Concrete, formwork, wall and finish quantities are taken from the model in minutes.
- **Consistency:** When a revision arrives, quantities are recalculated; changed quantities can be compared.
- **Visibility:** Where a quantity comes from can be shown by selecting it in the model; this shortens payment disputes.

## Pitfalls

1. **The model does not know the measurement rule.** The net volume taken from the model may not match the contract's measurement rule. Beam–slab intersections, opening deductions and waste rules must be applied separately. I explained these rules in the [quantity take-off post](/en/posts/quantity-takeoff-accuracy).
2. **The level of development may be insufficient.** The design model may not contain reinforcement, anchors or small details. Which item will be measured from the model and which by the traditional method should be decided at the start.
3. **Modelling errors pass into the quantities.** Overlapping elements, wrong material assignments or walls modelled twice quietly distort the quantity. Clash detection is also part of the quantity check.

## Classification: linking the model to cost

To link model elements to the item list, a common **classification** is needed. If each element is assigned an item code or cost code, the quantity from the model can be multiplied directly by the [unit rate analyses](/en/posts/how-to-do-unit-rate-analysis). An unclassified model is beautiful but silent in terms of cost.

## 4D and 5D: time and money

When model elements are linked to activities in the [work programme](/en/posts/construction-schedule-and-critical-path), the construction sequence can be simulated. When cost is added to the same link, the planned spend for each month comes directly from the model, and the [S-curve](/en/posts/cash-flow-and-s-curve) is updated together with the model.

## Where to start?

- First run a pilot with a single item (for example, frame concrete and formwork).
- Put the modelling and classification rules in writing.
- Compare the model quantities with traditional quantities a few times; record the reasons for differences.
- Set up a common data environment on the document side; I described the routine in the [document control post](/en/posts/construction-document-control-and-revisions).

## In short

BIM does not eliminate the technical office's work; it **changes** it: less measuring, more checking and rule-setting. When set up correctly, quantities, cost and programme speak in one model.

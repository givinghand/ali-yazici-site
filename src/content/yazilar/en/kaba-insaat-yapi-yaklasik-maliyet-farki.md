---
title: "Structural frame vs official building cost"
description: "Why do a structural frame estimate and Türkiye's official building unit cost differ for the same 1,500 m² apartment block? Scope of each, what is included and excluded, and when to use which."
answer: "A structural frame estimate prices only the concrete frame: concrete, rebar and formwork. Türkiye's approximate building cost is the official price per m² of a finished building and also covers walls, services and finishes. For a five-storey, 1,500 m² residential block the first gives TRY 9,964,411 and the second TRY 31,575,000, both before VAT. They are not two prices for one job but prices for two scopes."
date: 2026-12-21
updated: 2026-12-22
category: Maliyet
tags: [structural-frame, building-unit-cost, cost, unit-cost, tender]
---

Anyone who enters the same building in both tools and sees two numbers asks the same question: **which one is right?** Both are, because they answer different questions. One asks what the frame will cost, the other what value the authorities assign to the building.

## One building, two results

The example is a five-storey apartment block no higher than 21.50 m with a total floor area of **1,500 m²**.

| | Structural frame tool | Building unit cost tool |
|---|---:|---:|
| Basis | Concrete, rebar, formwork per m² × market price | Group III.B, TRY 21,050/m² |
| Amount before VAT | **TRY 9,964,411** | **TRY 31,575,000** |
| Per m² before VAT | TRY 6,643 | TRY 21,050 |
| Amount with 20% VAT | TRY 11,957,293 | TRY 37,890,000 |
| Price date | November 2026 | 2026 communiqué (3 Feb 2026) |
| Open in the tool | [1,500 m², 5 storeys](/en/tools/structural-frame-cost/?a=1500&k=5) | [III.B, 1,500 m²](/en/tools/building-unit-cost/?g=III.B&a=1500) |

The frame is about **32%** of the official figure. The share is not constant: it falls in a hotel with expensive finishes and rises in a plain warehouse.

## What is in, what is out?

| Item | Frame estimate | Official building cost |
|---|---|---|
| Concrete, rebar, formwork | Included | Included |
| Pumping and placing | Included | Included |
| Walls, plaster, screed, paint | Excluded | Included |
| Joinery, tiling, finishes | Excluded | Included |
| Electrical and mechanical services | Excluded | Included |
| Roof and façade | Excluded | Included |
| Overheads and profit | Chosen rate (15%) plus 5% contingency | 15% overheads and 10% profit |
| Excavation, ground improvement, external works | Excluded | Checked separately per project |
| Land, design, permits and fees | Excluded | Excluded |
| VAT | Separate line | Excluded, added by the tool |

Rows three to six are the real source of the difference.

## The frame estimate

The tool derives quantities from the floor area. For 1,500 m² of housing it takes 0.42 m³ of concrete per m², 105 kg of rebar per m³ and 2.6 m² of formwork per m²:

| Item | Quantity | Unit price | Amount |
|---|---:|---:|---:|
| Ready-mix concrete | 630 m³ | TRY 4,250 | TRY 2,677,500 |
| Pumping and placing | 630 m³ | TRY 450 | TRY 283,500 |
| Reinforcing steel | 66.15 t | TRY 27,500 | TRY 1,819,125 |
| Rebar labour | 66.15 t | TRY 6,500 | TRY 429,975 |
| Formwork | 3,900 m² | TRY 780 | TRY 3,042,000 |
| **Direct cost** | | | **TRY 8,252,100** |
| Overheads and profit 15%, contingency 5% | | | TRY 1,712,311 |
| **Before VAT** | | | **TRY 9,964,411** |

The ratios are starting values. If you have drawings, take the quantities from a [take-off](/en/posts/quantity-takeoff-accuracy) and type your quoted prices into the tool.

## The official figure

There are no quantities here, only class and area: 1,500 × 21,050 = TRY 31,575,000. All the skill lies in choosing the right group. With three storeys the same building would fall into III.A and the figure would be TRY 29,700,000. The full table is in [building unit costs 2026](/en/posts/turkey-building-unit-costs-2026).

## Which one, where?

- **Checking a frame subcontractor's quote:** the frame estimate. Comparing the quote with the official figure makes it look cheap for no reason.
- **Base for design fees:** the official building cost. The frame figure cannot be used here.
- **Base for the building inspection fee:** neither; the inspection regulation has its own unit costs. The [inspection fee calculator](/en/tools/building-inspection-fee) uses them.
- **First budget for an investor:** both. The official figure gives a feel for the lower bound of the total; the frame estimate shows what will be spent in the first months.
- **Loan and cash planning:** the frame estimate, split into months in the [cash flow table](/en/posts/cash-flow-and-s-curve).

## Common mistakes

1. **Taking the frame cost for the total cost.** In the 1,500 m² example that leaves the budget TRY 21.6 million short.
2. **Comparing a figure with VAT to one without.** Write both sides before VAT first.
3. **Using 32% as a fixed ratio.** It changes with building type, storey height and quality of finishes.
4. **Forgetting the price date.** The official figure is fixed at the start of the year while market prices move monthly. Towards the end of the year the two seem to converge; that is inflation, not scope.

## Frequently asked questions

**Is the approximate building cost the real construction cost?**
No. It is a reference used in official procedures. The real cost ends up above or below it depending on material quality, ground and market conditions.

**What share of the total is the structural frame?**
About 32% of the official figure in this example. Typical ranges are often quoted for housing, but putting the two calculations side by side for your own project is safer.

**Do walls belong to the structural frame?**
It depends on the contract. The tool on this site leaves them out; if a quote includes walls, separate that line before comparing.

## In short

Do not try to make the two numbers equal; write their scopes side by side. Use the frame estimate for the frame and the official building cost for official procedures.

## Sources

- [Communiqué on 2026 approximate building unit costs, Official Gazette 03.02.2026, no. 33157 (in Turkish)](https://www.resmigazete.gov.tr/eskiler/2026/02/20260203-5.htm)
- [TurkStat data portal](https://data.tuik.gov.tr): the PPI and CPI series that update the frame prices

<p class="fine">Frame unit prices are at November 2026 market level and are updated monthly by index in the tool; the figures on this page are dated 21 December 2026.</p>

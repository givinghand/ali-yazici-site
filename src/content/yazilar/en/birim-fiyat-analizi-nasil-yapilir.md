---
title: "How to build a unit rate analysis"
description: "From material, labour and plant inputs to a unit rate: analysis structure, productivity and waste assumptions, overheads and profit, and keeping analyses up to date."
answer: "A unit rate analysis builds an item's price from material, labour and plant inputs: each input quantity (including productivity and waste) is multiplied by its unit price, then overheads and profit are added. Its value is showing what changed when the price changes; it backs bids, variations and subcontractor negotiations."
date: 2026-03-20
updated: 2026-12-21
category: Maliyet
tags: [unit-rate, analysis, tender, cost, technical-office]
---

The price of a work item is a single line as a figure; but behind it there is an **analysis**. The analysis shows why the figure is what it is and explains what changed when the price changes. In tenders, in additional work and in subcontractor negotiations it answers the same question: *what is this price based on?*

## Structure of the analysis

A unit rate analysis consists of three input groups:

- **Material:** Quantity required for one unit of work × unit price. Waste and losses should be written here explicitly.
- **Labour:** Crew make-up (foreman, tradesman, labourer) and the crew's daily output. Unit labour = crew daily cost ÷ daily output.
- **Plant and equipment:** Hourly plant cost ÷ hourly output; whether fuel and operator are included should be stated separately.

**Overheads and profit** are added to the sum of these three. In public works, the logic of the official unit price books guides the structure of rates and analyses; in the private sector, the company's own actual data should be the basis.

## Productivity

Material quantities come from the drawings; disputes mostly arise over **productivity**. How many square metres of formwork a crew erects per day changes with storey height, number of repetitions, weather and equipment. Updating the productivity assumption with actual data from site turns the analysis from a guess into a measurement.

## Waste and losses

It is easy to pass over waste with "let's put 5%", but the difference by item is large: pump and formwork losses in ready-mix concrete, cutting offcuts and laps in reinforcement, cutting and breakage in tiles. A justified waste rate for each item improves the accuracy of both the tender and purchasing.

## Overheads and profit

Site overheads (staff, site office, energy, insurance, bond costs) and head office costs are distributed over the unit rates. The profit rate is set by the market and the level of risk. In the cost engines on this site I left profit selectable from 0% to 35%, because it comes not from the analysis but from **a commercial decision**.

## Keeping the analysis alive

If an analysis is done once and left, it loses its validity within a few months. It needs updating as material prices and labour costs change. A practical way: link the inputs to index groups (cement and concrete, iron and steel, labour and so on) and update the analysis automatically as the index changes. The [structural frame cost engine](/en/tools/structural-frame-cost) updates its unit rates this way, using Yİ-ÜFE and TÜFE.

## Example: wall tiling

The figures are example values chosen to show the method; replace them with your own rates.

| Input | Calculation | Amount (TRY/m²) |
| --- | --- | --- |
| Ceramic tiles | 1.08 m² (incl. waste) × TRY 450 | 486.00 |
| Adhesive | 5 kg × TRY 12 | 60.00 |
| Grout | 0.5 kg × TRY 30 | 15.00 |
| **Material total** | | **561.00** |
| Labour | (tradesman 3,500 + helper 2,200 TRY/day) ÷ 16 m²/day | 356.25 |
| Equipment allowance | 3% of labour | 10.69 |
| **Direct cost** | | **927.94** |
| Overheads and profit | 25% | 231.98 |
| **Unit rate (excl. VAT)** | | **1,159.92** |

Now change one assumption: if the crew lays **12 m²** a day instead of 16, unit labour rises to TRY 475 and the unit rate becomes **TRY 1,312.81**. A 25% error in productivity moves the price by about **13%**, no less than the same error in material prices. In the template these two results sit in cells F19 (16 m²/day) and F22 (12 m²/day), and the difference of **TRY 152.89/m²** in F23.

That is why the first question in a negotiation should be "what productivity did you assume?"

### Effect on the programme

For 2,000 m² of tiling, 152.89 × 2,000 means **TRY 305,780** of extra cost. Duration changes too: 125 crew-days at 16 m²/day, 167 at 12 m²/day. With five crews that is 34 days instead of 25. If there is no float in the [programme](/en/posts/construction-schedule-and-critical-path), the nine days push the finish date, and the TRY 305,780 is added to that month's spend in the [cash flow](/en/posts/cash-flow-and-s-curve).

### Profit on which base?

The 25% in the table is a single line applied to the **direct cost** of TRY 927.94. Split it into two lines and the base changes: overheads of 15% (TRY 139.19) come first and profit is calculated on top. A profit of 8.7% on TRY 1,067.13 is TRY 92.79, and the result is again TRY 1,159.92. Mistaking the same 25% for a margin on the selling price is common; TRY 231.98 is 20% of the selling price. Write the base next to the percentage in your bid.

### Ready-made template

I built this analysis in Excel with its formulas. Orange cells are inputs; change productivity, rates or the overhead percentage and the unit rate and sensitivity line update by themselves:

**[Download the unit rate analysis template (.xlsx)](/sablonlar/birim-fiyat-analizi-sablonu.xlsx)**

## Analysis checklist

- Is every input's unit and quantity written per unit of work (1 m², 1 m³, 1 tonne)?
- Are waste allowances shown on separate lines with a reason?
- Is the labour productivity based on site records or a reliable source?
- Does the plant cost include fuel, operator and idle time?
- Are the overhead and profit rates consistent with the bid strategy?
- Are the date and source of input prices written on the analysis?

## Frequently asked questions

**Is a unit rate the same as a unit rate analysis?**
No. The unit rate is a single number. The analysis is the calculation showing which material, labour and plant inputs make up that number.

**How much should overheads and profit be?**
There is no single right rate; it depends on project size, duration, site costs and competition. What matters is that the rate is stated clearly in the analysis and applied consistently across the bid.

**How often should an analysis be updated?**
At least monthly when input prices move quickly. For index-based updates, the logic of [price escalation](/en/posts/price-escalation-calculation-turkish-public-works) and live indices can be used.

**How is a new rate set for a variation?**
First derive it from similar items in the contract; if there are none, build an analysis with the structure in this post and submit it for the client's approval. The process is in [variations and new unit rates](/en/posts/variations-and-new-unit-rates).

## In short

A good analysis consists of a measurable quantity, realistic productivity, justified waste and a clear overhead–profit structure. Such an analysis is also the strongest basis in a price negotiation.

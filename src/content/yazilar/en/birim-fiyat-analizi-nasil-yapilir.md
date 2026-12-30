---
title: "How crew output affects the unit rate"
seo: "How to build a unit rate analysis"
description: "How do labour and the total unit rate change when daily output falls from 16 m² to 12 m²? Follow the calculation in Excel."
answer: "A unit rate analysis shows the share of materials, labour and plant in the rate on separate lines, then adds overheads and profit. In the tiling example, when daily output falls from 16 m² to 12 m², unit labour rises from TRY 356.25 to TRY 475 and the unit rate from TRY 1,159.92 to TRY 1,312.81."
date: 2026-03-20
updated: 2026-12-26
tags: [unit-rate, analysis, tender, cost, technical-office]
---

A unit rate shows what one measured unit of work costs. The breakdown explains how materials, labour and plant contribute. When the same crew completes less area, unit labour cost goes up: say a tiling crew lays 12 m² a day instead of 16 m². Daily output falls by a quarter and, with material prices unchanged, the unit rate rises from TRY 1,159.92 to **TRY 1,312.81**.

In tenders, variations and subcontractor negotiations this **unit rate analysis** is what supports the price.

<aside class="anlati" aria-label="Short example">
<p>Of two cooks following the same recipe, one finds the ingredients at the door, the other fetches them from the market in the morning. Same dish, different labour and time.</p>
</aside>

## Structure of the analysis

A unit rate analysis consists of 3 input groups:

- **Material:** Quantity required for one unit of work × unit price. Waste and losses should be written here explicitly.
- **Labour:** Crew make-up (foreman, tradesman, labourer) and the crew's daily output. Unit labour = crew daily cost ÷ daily output.
- **Plant and equipment:** Hourly plant cost ÷ hourly output; whether fuel and operator are included should be stated separately.

**Overheads and profit** are added to the sum of these 3. In public works, the logic of the official unit price books guides the structure of rates and analyses; in the private sector, the company's own actual data should be the basis.

## Daily output and price

How does a crew's daily output affect the price? Material quantities are measured from the drawings; labour rests on an assumed **output**. How many square metres of formwork a crew erects per day changes with storey height, number of repetitions, weather and equipment. Update the assumption with the daily records from site. It is also the easiest number to play with in a quote. Everyone buys the tiles from the same place; “my crew does 20 a day” can only be checked on site with a watch.

## Waste and losses

Waste has a different cause in each item: pump and formwork losses in ready-mix concrete, cutting offcuts and laps in reinforcement, cutting and breakage in tiles. Instead of one general percentage, write a waste rate and its reason for each item.

<aside class="anlati" aria-label="Short example">
<p>Peeling potatoes leaves you with skins, and sewing a shirt leaves you with offcuts; both are waste, but the percentage isn't the same. For rebar, tiles and formwork too, the waste rate has to be set separately for each item.</p>
</aside>

## Overheads and profit

Site overheads (staff, site office, energy, insurance, bond costs) and head office costs are distributed over the unit rates. The profit rate is set by the market and the level of risk. In the tools on this site profit can be set from 0% to 35%, because it is **a commercial decision** and not a result of the analysis.

## Updating the analysis

The analysis needs updating as material prices and labour costs change. One way is to link the inputs to index groups (cement and concrete, iron and steel, labour). The [structural frame cost tool](/en/tools/structural-frame-cost) updates its unit rates this way, using Yİ-ÜFE and TÜFE.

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

Now change one assumption: if the crew lays **12 m²** a day instead of 16, unit labour rises to TRY 475 and the unit rate becomes **TRY 1,312.81**. The unit rate rises by about **13%**. On the “Analysis 1” sheet of the template these 2 results sit in cells H41 (16 m²/day) and G45 (12 m²/day), and the difference of **TRY 152.89/m²** in H45.

So the first question about a subcontractor's quote should be: "How many m² a day did you assume, and on which job did you measure it?" If the answer is a number and the name of a site, they know their trade. If it is “don’t worry, we’ll manage”, the price was put together the same way.

### The rate step by step

| Step | Added | Running total |
|---|---:|---:|
| Tiles without waste: 1.00 m² × 450 | TRY 450.00/m² | TRY 450.00/m² |
| **Waste:** 0.08 m² × 450 | +TRY 36.00/m² | TRY 486.00/m² |
| Adhesive and grout | +TRY 75.00/m² | TRY 561.00/m² |
| Labour at 16 m² a day | +TRY 356.25/m² | TRY 917.25/m² |
| Equipment allowance | +TRY 10.69/m² | TRY 927.94/m² |
| **Overheads and profit:** 25% | +TRY 231.98/m² | TRY 1,159.92/m² |
| **Output** falls to 12 m² a day | +TRY 152.89/m² | **TRY 1,312.81/m²** |

### Effect on the programme

For 2,000 m² of tiling, 152.89 × 2,000 means **TRY 305,780** of extra cost. Duration changes too: 2,000 ÷ 16 = 125 crew-days at 16 m²/day, and 2,000 ÷ 12 = 166.7, rounded up to 167 crew-days, at 12 m²/day. With 5 crews that is 125 ÷ 5 = 25 days against 167 ÷ 5 = 33.4, so 34 working days. If there is no float in the [programme](/en/posts/construction-schedule-and-critical-path), the 9 days push the finish date, and the TRY 305,780 is added to that month's spend in the [cash flow](/en/posts/cash-flow-and-s-curve).

### Profit on which base?

The 25% in the table is a single line applied to the **direct cost** of TRY 927.94. Now split the same TRY 231.98 into 2 lines. Overheads of 15% (TRY 139.19) come first, giving a subtotal of TRY 1,067.13. For the unit rate to stay at TRY 1,159.92, profit must be 231.98 − 139.19 = TRY 92.79, which is about 8.70% of the subtotal. Round the rate to 8.7% and multiply back and you get TRY 92.84, so work from the amount. Mistaking the same 25% for a margin on the selling price is common; TRY 231.98 is 20% of the selling price. Write the base next to the percentage in your bid. Adding 25% on top and taking 25% out of the price are different things.

### Ready-made template

I built this analysis in Excel with 3 more items, a price list, labour and plant costs and a comparison of supplier offers. Orange cells are inputs; change productivity, prices or the overhead percentage and the unit rate and sensitivity table update:

**[Download the unit rate analysis template (.xlsx)](/sablonlar/unit-rate-analysis.xlsx)**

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

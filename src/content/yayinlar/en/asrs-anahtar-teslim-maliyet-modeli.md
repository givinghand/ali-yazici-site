---
title: "A preliminary cost model for rack-supported automated warehouses"
description: "An estimated cost for a 4-aisle automated warehouse in 17 work items. Review the assumptions of the model and the work left out of scope."
type: Makale
venue: "Working paper, AKY Technical Report Series"
series: "AKY-TR-2026-01"
version: "0.4"
date: 2026-12-18
updated: 2026-12-21
finding: "In the 4-aisle example using 3,000 tonnes of steel, 61% of the cost comes from the steel structure. In this scenario the cost was most sensitive to the number of aisles and the steel tonnage."
scope: "Pre-tender cost estimate. Excludes land, raft foundation, office building, roof and wall cladding, engineering, profit and VAT."
next: "Version 0.5 will follow once the coefficients have been compared with actual costs from at least 3 completed projects."
changelog:
  - "0.4 · 21 Dec 2026 · The example scenario was rebuilt in version v11 of the calculation tool and the 2 results compared; price date and exclusions fixed; VAT withholding wording corrected. On 22 Dec 2026 the title, abstract and terms were revised; the calculation and results did not change."
  - "0.3 · 18 Dec 2026 · First published text."
authors: ["Ali K. Yazıcı"]
abstract: "This paper sets out a preliminary cost model for rack-supported automated storage and retrieval systems (AS/RS) before tender. With 3,000 tonnes of steel and 4 aisles, the model gives about €10.3 million for 17 work items: €1,839 per m² of footprint and €468 per pallet position, with 61% of the amount in the steel structure. Profit, VAT and the work left out of scope are not included. The v11 calculation, which has a wider scope, gives about €11.88 million with the same inputs. Lira-based items are updated with the consumer price index, Türkiye's domestic producer price index (D-PPI) and the CBRT euro rate. In this scenario the cost was most sensitive to the number of aisles and the steel tonnage: it rose 12.8% when the aisles went from 4 to 6 and 10.4% when the tonnage went from 3,000 to 3,500 t, with the other inputs held constant each time. The comparison with actual project costs is not yet complete."
keywords: ["AS/RS", "automated warehouse", "rack-supported building", "cost estimating", "preliminary cost model", "bill of quantities", "stacker crane", "price updating"]
tags: [asrs, cost, warehouse]
lang: en
wip: true
draft: false
---

## Introduction

Automated storage and retrieval systems (AS/RS) can provide more pallet positions on the same plot than a conventional warehouse. They are used in logistics, food, pharmaceuticals and retail. In high-bay applications the racking often also acts as the building's structural frame, with roof and wall cladding fixed directly to the rack frames. The industry calls this a *rack-supported* or *rack-clad* building.

At the first stage of an investment decision, the client and the contractor usually have only a capacity target, a rough layout and an estimate of steel tonnage. Collecting supplier quotations takes weeks, yet budget approval needs a defensible figure broken down by item. This paper sets out a cost model with few inputs, a visible breakdown and coefficients that can each be traced.

The proposed model is the method used in the first version of the [automated warehouse investment budget tool](/en/tools/asrs-turnkey) published on the author's site. This paper documents the rationale, assumptions and limitations of the method. Since then the tool has been broken down from 17 items to more than 100; the difference between the 2 versions for the same scenario is given in [Comparison with v11](#comparison-with-v11).

<aside class="anlati" aria-label="Short example">
<p>You are renewing the kitchen in a new home and the cabinet maker, worktop fitter and plumber have not quoted yet. You still give each job its own budget line and build a first total from the measurements you know and current price ranges.</p>
</aside>

## Scope and definitions

**Cost scope.** The result is an investment cost for a defined scope. The model covers fabrication and erection of the rack steel structure, stacker cranes and conveyors, floor rail and electrical infrastructure, anchoring and grouting, fire detection and suppression, software, engineering, project management, transport and commissioning. Land, ground improvement, the raft foundation and office buildings are excluded; in the illustrative scenario, roof and wall cladding and engineering are switched off as well.

**Estimate class.** This is a pre-tender cost estimate: beyond a capacity target, a rough layout and a steel tonnage there is no project definition. AACE International Recommended Practice 18R-97 was written for the process industries [1], so I have not assigned one of its estimate classes or accuracy ranges to this warehouse model. The model's own error range will be given once it has been compared with completed projects.

**Currency.** Automation equipment and steel are priced in euros on the European market, so the model's base currency is the euro. Local labour and service items are calculated in Turkish lira and converted at the period's exchange rate.

## Method

### Input set

The model takes 3 groups of inputs:

1. **Geometry and capacity:** number of aisles *n*, total steel tonnage *T*, footprint length and width (*L*, *W*), structure height *H*, number of pallet positions, number of rack legs and anchors per leg, floor rail length.
2. **Technical options:** warehouse type, footprint shape, steel grade (S235–S460), corrosion protection, bolt grade, seismic bracing frequency, stacker crane type, conveyor type and transfer intensity, software scope, floor and grout type, fire system, shift pattern.
3. **Economic inputs:** CPI, D-PPI and euro rate (live or scenario), profit margin, VAT and withholding rate.

When an input is missing, the model flags the item as "MISSING DATA" rather than writing zero, so a missing input cannot silently lower the total.

### Cost breakdown structure

The total cost is split into 17 items under 4 groups (Table 1). Each item's unit rate comes from a coefficient table and its quantity is derived from the inputs. Each item also carries a *data source* label: supplier quotation, actual value from a previous project, unverified estimate, or not entered. These labels are reported as the share of the total cost that rests on verified data.

<div class="tbl-cap">Table 1. Bill of quantities (BOQ) item structure</div>

| Group | Item | Description | Unit |
|---|---|---|---|
| 1. Steel structure | 1.01 | Steel material (fabrication, coating, bolts) | t |
| | 1.02 | Steel erection labour (crews, cranes, consumables) | person-day |
| 2. Automation | 2.01 | Stacker crane (SRM) | no. |
| | 2.02 | Conveyor systems | m |
| | 2.03 | Floor rail and busbar | m |
| | 2.04 | Electrical, panels and site cabling | aisle |
| 3. Civil, envelope, fire | 3.01–3.02 | Chemical anchors (material, labour) | no. |
| | 3.03–3.04 | Leg grouting (material, labour) | leg |
| | 3.05 | Fire detection and sprinklers (ESFR, in-rack) | m² |
| | 3.06 | Roof and wall cladding (rack-clad envelope) | m² |
| 4. Software, management, risk | 4.01 | WMS / WCS / PLC software | aisle |
| | 4.02 | Engineering and structural design | lump sum |
| | 4.03 | Project management and supervision | month |
| | 4.04 | Transport, FAT/SAT and commissioning | t |
| | 4.05 | Overheads, insurance and risk | lump sum |

### Steel material unit rate

The steel rate per tonne is the S235 base price multiplied by a grade factor, plus coating and bolt surcharges:

<div class="eq"><span><i>c</i><sub>s</sub> = <i>p</i><sub>0</sub> · <i>k</i><sub>grade</sub> + Δ<sub>coating</sub> + Δ<sub>bolts</sub></span><span class="eqn">(1)</span></div>

Here *p*<sub>0</sub> = €1,350/t. The grade factor is 1.00 for S235, 1.09 for S355 and 1.16 for S420/S460. The coating surcharge is €140/t for pre-galvanised and €340/t for hot-dip galvanised steel; the bolt surcharge is €65/t for electro-galvanised grade 8.8. Because rack members are designed to EN 15512 [2], and in seismic zones to EN 16681 [3] and FEM 10.2.08 [4], seismic bracing frequency is applied to erection labour and tonnage rather than to the steel rate.

### Erection labour

Erection labour is calculated in person-days (*N*; man-days in earlier versions) as steel tonnage times physical erection productivity, with a scale correction factor:

<div class="eq"><span><i>β</i> = <i>k</i><sub>type</sub> · <i>k</i><sub>shape</sub> · ( 0.7 + 0.3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>N</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

where *e* = 3.15 person-days/t and *t*<sub>0</sub> = 900 t per aisle. As tonnage per aisle grows (large projects), *β* falls, so labour per tonne decreases. Total person-days are allocated to 5 sub-crews (Table 2). For each crew the model also computes peak headcount, a turnover multiplier, torque tools and access equipment; seismic bracing frequency multiplies only crew 2, which installs the bracing between modules.

<div class="tbl-cap">Table 2. Erection sub-crews and person-day shares</div>

| No. | Crew | Share |
|---|---|---|
| 1 | Bench assembly and tightening of modules | 0.28 |
| 2 | Bracing between modules (seismic, access) | 0.30 |
| 3 | Bolt completion and torque tightening | 0.20 |
| 4 | Leg survey and preparation | 0.10 |
| 5 | Leg assembly bench | 0.12 |

Crane operators, survey and forklift support staff, tower or mobile crane hire and hand tools are added on top. Duration is total person-days divided by a standard monthly capacity of 1,440, with a minimum of 3 months. One crane is assumed for every 2 aisles.

### Automation items

The stacker crane rate starts from €380,000 for a single-deep pallet machine and is multiplied by the crane type (double-deep ×1.18, high-speed twin mast ×1.32) and the warehouse type factor. The model assumes one stacker crane per aisle. Cycle times and calculation principles for these machines are set out in FEM 9.851 [5] and FEM 9.831 [6]; this version does not take cycle time as an input and assumes the capacity target is met by the number of aisles. The conveyor rate is a base of €1,650/m multiplied by conveyor type and transfer intensity factors.

### Index and exchange-rate updating

Lira-based labour and service rates are escalated from the model's base month to the latest published month. Labour items use an equal-weighted mean of CPI and the minimum wage increase; items such as accommodation and consumables use Türkiye's domestic producer price index (D-PPI):

<div class="eq"><span><i>ε</i><sub>labour</sub> = 0.5 · ( CPI<sub>t</sub> / CPI<sub>0</sub> ) + 0.5 · ( MW<sub>t</sub> / MW<sub>0</sub> )</span><span class="eqn">(4)</span></div>

where MW is the minimum wage, subscript 0 is the model base month and *t* the latest published month. Escalated lira amounts are converted at the CBRT euro selling rate; if the live rate is unavailable, the latest published bulletin is used. Post-contract price escalation in Turkish public works is governed by the Price Difference Principles for Construction Works [7]; the model does not apply those rules and reflects only the change up to the tender date.

### Overheads, profit and tax

A 5% allowance for overheads, insurance (CAR/EAR) and contingency is added to the sum of items. The profit margin is user-selected. VAT is calculated on the full tax base. Withholding does not reduce that amount or the cost of the works; it only decides who pays the tax: for construction works with 4/10 withholding, the buyer pays 8 points of the 20% VAT directly to the tax office and the contractor receives 12 points. The split belongs in collections and cash flow, not in the cost total.

## Illustrative application

The model was run with the illustrative scenario in Table 3. The scenario is hypothetical and does not represent a specific project. Prices are fixed at 18 December 2026: indices at base (×1.00) and the rate at ₺55.00/€. Roof and wall cladding and the engineering package are out of scope; land, ground improvement, the raft foundation, the office building, profit and VAT are not included either.

<div class="tbl-cap">Table 3. Illustrative scenario inputs</div>

| Input | Value |
|---|---|
| Warehouse type / aisles | Pallet AS/RS / 4 |
| Steel tonnage, grade, coating | 3,000 t, S355, pre-galvanised |
| Footprint, height | 140 m × 40 m, 32 m |
| Pallet positions / rack legs | 22,000 / 1,400 (4 anchors per leg) |
| Conveyor / floor rail | 350 m pallet conveyor / 560 m |
| Crane / software / fire | Single-deep / WCS + ERP / ceiling + in-rack |
| Shifts | Double shift with Sunday and overtime |
| Price date / rate | 18 Dec 2026 / ₺55.00/€ |
| Exclusions | Roof and walls, engineering, raft foundation, land, office building, profit, VAT |

Table 4 summarises the results by group. Total cost excluding profit and VAT is €10,298,226 (about ₺566.4 million at ₺55.00/€). Erection requires 10,017 person-days over roughly 7 months.

<div class="tbl-cap">Table 4. Illustrative scenario results (excluding profit and VAT)</div>

| Group | Amount (€) | Share |
|---|---:|---:|
| 1. Steel structure | 6,288,570 | 61.1% |
| 2. Automation and conveyors | 2,351,100 | 22.8% |
| 3. Civil, envelope and fire | 625,164 | 6.1% |
| 4. Software, management and risk | 1,033,392 | 10.0% |
| **Total** | **10,298,226** | **100%** |
| Footprint unit cost | €1,839/m² | |
| Cost per pallet position | €468/pallet | |

The 61% share of the steel structure shows that in this scenario the cost depends mainly on tonnage. Including cladding and engineering would be expected to lower this share somewhat.

## Comparison with v11

The same scenario was also calculated in version v11 of the tool. Tonnage, aisles, footprint, pallets, legs, rail and conveyor inputs and the ₺55.00/€ rate are identical; the envelope and engineering items are switched off. With these inputs the tool gives €11,878,847, which is €1,580,621 (15.3%) above the figure in this paper.

<div class="tbl-cap">Table 5. 2 versions, same scenario (excluding profit and VAT)</div>

| Indicator | This paper (17 items) | Tool v11 (109 items) |
|---|---:|---:|
| Total cost | €10,298,226 | €11,878,847 |
| Erection labour | 10,017 person-days | 10,017 person-days |
| Erection duration | about 7 months | 10 months |
| Share of steel material and erection | 61.1% | 43.2% |
| Financial items | 5% overheads and risk | €1,122,276 (insurance, bonds, financing, FX risk, contingency) |
| Site preparation and site running costs | inside other items | €1,007,983 as separate items |

The difference does not come from tonnage or productivity; person-days are the same in both. The tool prices overheads and risk, site preparation, site running costs and testing separately, where the paper uses a single percentage. It also derives duration from the number of cranes and the monthly capacity per crane, which gives a longer programme. The steel share falls to 43% for the same reason: steel has not become cheaper, the items next to it have become visible. Lira items in the tool follow current indices, so the result changes over time; the figure here is dated 21 December 2026. Version v13 of the tool (22 December 2026) rebuilds the stacker crane and building items from the price cards of an independent technical audit, ties doors, docks and equipment freight to project size, and since 24 December 2026 it treats the raft, fire protection, electrical infrastructure and building envelope as outside the AS/RS scope, so the same inputs (single-deep, 14 levels) gave €10,300,867 on 24 December 2026 (reference project calibrated to a 30 m eaves height); Table 5 keeps the v11 values. With these inputs the tool also warns that the capacity and tonnage entered do not match the geometry, which is the numerical form of the second limitation below.

## Sensitivity analysis

Each input was changed one at a time and the change in total cost recorded (Table 6), with all other inputs held at the scenario values. The analysis uses the 17-item model.

<div class="tbl-cap">Table 6. One-at-a-time sensitivity (total cost, €)</div>

| Change | Total (€) | Difference |
|---|---:|---:|
| Aisles 4 → 6 | 11,613,472 | +12.8% |
| Steel tonnage 3,000 → 3,500 t | 11,374,057 | +10.4% |
| Steel tonnage 3,000 → 2,500 t | 9,228,137 | −10.4% |
| Coating: hot-dip galvanised | 10,928,226 | +6.1% |
| CPI +25% | 10,618,998 | +3.1% |
| Crane: double-deep | 10,585,506 | +2.8% |
| Seismic bracing on every grid line | 10,452,857 | +1.5% |
| Rate ₺55 → ₺50/€ | 10,427,741 | +1.3% |
| Shifts: day only | 10,159,139 | −1.3% |
| Rate ₺55 → ₺70/€ | 10,020,692 | −2.7% |
| Steel grade: S235 | 9,915,501 | −3.7% |

In this scenario the cost was most sensitive to the number of aisles and the steel tonnage. The aisles were changed from 4 to 6 and the tonnage from 3,000 t to 2,500 and 3,500 t, with the other inputs held at their Table 3 values each time. The ranges differ, so the percentages are not a direct ranking of influence. The exchange-rate effect runs the other way: the euro total *falls* as the lira weakens, because local labour and service rates are escalated by indices that rise more slowly than the rate. This only holds over a short period in which indices lag the exchange rate; on real projects, index and rate should be scenario-tested together.

## Discussion and limitations

The main limitation is the source of the coefficients. Every value in the coefficient table is currently labelled "unverified estimate", so the share of cost resting on verified data in the scenario is 0%. Results should therefore be used for comparison and scenario building, not taken directly as a budget figure.

Second, the model does not link capacity and geometry. Tonnage, aisle count and pallet count are independent inputs, whereas in reality they are tied together through rack height, pallet size and load class. Third, the number of stacker cranes is derived only from aisle count; hourly throughput targets and cycle times are not yet considered.

Finally, floor flatness tolerances (EN 15620 [8]) and their effect on concrete cost are outside the model's scope. In rack-supported structures this should be handled as a separate civil budget.

## Next steps

Planned work for later versions of this paper:

1. Calibrate the coefficients against actual costs from at least 3 completed projects and report the verified-data share.
2. Add a sub-model that estimates tonnage from pallet size, load class and height.
3. Derive crane count from hourly throughput using FEM 9.851 cycle-time principles.
4. Replace the single-point estimate with a range from Monte Carlo simulation.
5. Repeat the sensitivity analysis with the v11 item structure.

## References

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brussels: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brussels: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brussels: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brussels: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brussels: Fédération Européenne de la Manutention.
7. Council of Ministers of the Republic of Türkiye. *Yapım İşleri Fiyat Farkı Esasları* (Price Difference Principles for Construction Works). Official Gazette, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brussels: European Committee for Standardization.

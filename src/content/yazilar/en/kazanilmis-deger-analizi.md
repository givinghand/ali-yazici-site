---
title: "Reading cost and schedule performance from earned value"
seo: "Earned value analysis (EVM)"
description: "Measure cost and schedule performance with PV, EV and AC. Interpret CPI and SPI at the same reporting date."
answer: "The share of the budget spent does not show physical progress. Earned value analysis (EVM) compares the budgeted value of completed work (EV) with the actual cost (AC) and the planned value (PV) at the same date: CPI = EV ÷ AC and SPI = EV ÷ PV. Even on a late job EV and PV meet at completion, so check the finish date separately."
date: 2026-06-19
updated: 2026-12-26
tags: [earned-value, EVM, cost-control, planning, reporting]
---

You are cooking a big pot of stew and 60% of the grocery money is gone. The onions are chopped and the pot is still empty. Spending most of the money does not mean most of the meal is cooked.

Spending 60% of the budget tells us little about how much of the work is complete. Find the budgeted value of the completed work first. Compared with the actual cost at the same date it gives cost performance; compared with the planned value it gives progress against the programme.

This is the **earned value method** (Earned Value Management, [EVM](https://www.energy.gov/sites/default/files/maprod/documents/EVMModule6.pdf)).

<aside class="anlati" aria-label="Short example">
<p>Having paid half the price of a book does not mean you have read half of it. Spending half the budget does not mean half the work is done either.</p>
</aside>

## 3 basic quantities

- **PV (Planned Value):** The budget value of the work that should have been done to date according to the work programme. It is the planned line on the [S-curve](/en/posts/cash-flow-and-s-curve).
- **EV (Earned Value):** The budget value of the work **actually done** to date. Quantity done × budget unit rate.
- **AC (Actual Cost):** The amount actually spent on the work done.

<aside class="anlati" aria-label="Short example">
<p>You set off on a 200-kilometre drive; after two hours you should have covered 100 km, but you have done 80 and the tank is emptier than expected. SPI tells you how far behind you are, CPI how expensively you burned the fuel.</p>
</aside>

## Variances and indices

- **Cost variance** CV = EV − AC. If negative, the work is costing more than the budget.
- **Schedule variance** SV = EV − PV. If negative, we are behind the programme.
- **CPI** = EV ÷ AC. Below 1 means every lira spent produces less than one lira of work.
- **SPI** = EV ÷ PV. Below 1 means progress is slower than planned.

## An example

Cumulative values of a job with a budget (BAC) of TRY 10,000,000; the same figures are loaded in the template as an example:

| Month | PV | EV | AC | CPI = EV ÷ AC | SPI = EV ÷ PV | EAC = BAC ÷ CPI |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 500,000 | 450,000 | 480,000 | 0.94 | 0.90 | 10,666,667 |
| 2 | 1,300,000 | 1,200,000 | 1,320,000 | 0.91 | 0.92 | 11,000,000 |
| 3 | 2,600,000 | 2,300,000 | 2,550,000 | 0.90 | 0.88 | 11,086,957 |
| 4 | 4,200,000 | 3,700,000 | 4,100,000 | 0.90 | 0.88 | 11,081,081 |
| 5 | 5,800,000 | 5,100,000 | 5,650,000 | 0.90 | 0.88 | 11,078,431 |

The 3 figures and 2 indices of month 1, with their full names:

| Short | Full name | Month 1 |
|---|---|---:|
| PV | Planned value | TRY 500,000 |
| EV | Earned value | TRY 450,000 |
| AC | Actual cost | TRY 480,000 |
| **CPI** | Cost index, EV ÷ AC | **0.94** |
| **SPI** | Schedule index, EV ÷ PV | **0.90** |

**Month 1:** CPI = 450,000 ÷ 480,000 = 0.9375. Every TRY 1 spent produced TRY 0.94 of work. SPI = 450,000 ÷ 500,000 = 0.90; the work is 10% behind plan. If the current cost performance continues, EAC = 10,000,000 ÷ 0.9375 = TRY 10,666,666.67.

**Month 5:** the forecast exceeds the budget by **TRY 1,078,431**, or 10.8%. In month 1 the gap was TRY 666,667; from month 2 the CPI settled around 0.90. The deviation was not limited to month 1; it stayed at the same level for 4 months. To finish the remaining TRY 4,900,000 of work within budget, the CPI from now on would have to be 4,900,000 ÷ 4,350,000 = 1.13. The value so far is 0.90, so write down item by item what will change to reach that target; if you cannot, discuss the budget revision this month. That is the gap between one bad week and a 4-month habit. You can make up for the first; the second needs a different diet.

## Practical use

1. **The same breakdown:** For EVM to work, the work programme, budget and cost records must share the same breakdown. I explained why matching the programme to cost codes matters in the [work programme post](/en/posts/construction-schedule-and-critical-path).
2. **Measuring progress:** The reliability of EV depends on progress measurement. Where possible, quantities measured from the take-off should be used instead of percentage estimates.
3. **Entering costs on time:** If AC comes in a month late, CPI looks misleadingly good. Work done but not yet invoiced should be entered as accruals.
4. **Effect of inflation:** Under high inflation, AC inflates when compared with budget prices. When interpreting CPI, price increases and escalation income should be shown separately.

## What EVM does not say

EVM shows that a problem exists and how big it is; it does not show **why**. If CPI is low, did productivity drop, did waste increase, did unit prices rise? The answer lies in item-by-item analysis. A reading of 39 °C tells you that you are ill, not why. The thermometer has done its job; the rest is for the doctor.

## EVM set-up checklist

- Has the budget been spread across programme activities or the work breakdown structure?
- Is the progress measurement method (quantity, milestone, percentage) defined for each activity?
- Can actual cost be pulled from accounting with the same breakdown codes?
- Are PV, EV and AC measured on the same date?
- Does the report show CPI, SPI and the estimate at completion (EAC) on one page?

## Frequently asked questions

**What does a CPI below 1 mean?**
The work done so far has cost more than its budgeted value. What happens by the end of the job needs a separate assumption. For example, a CPI of 0.90 means 0.90 units of work were delivered for every 1 unit spent.

**Why does SPI become misleading near the end?**
Even on a late job EV and PV can meet at completion, and SPI shows 1. SPI does not give days of delay; check the critical path and the finish date in the programme separately.

**How is EAC calculated?**
If the current cost performance continues, EAC = BAC ÷ CPI. BAC is the total budget. If no work has been done yet, EV and CPI are zero; EAC is not calculated for that month and the cell reads "not yet calculated". If AC is zero, CPI is undefined.

**Is EVM useful on small projects?**
In a simplified form, yes. Tracking monthly PV, EV and AC for a few main items is enough to show problems early. The [S-curve](/en/posts/cash-flow-and-s-curve) can serve as the planned value.

**[Download the earned value (EVM) template (.xlsx)](/sablonlar/earned-value-evm.xlsx)** · [All templates](/en/templates)

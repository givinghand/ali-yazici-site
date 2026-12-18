---
title: "Project control with earned value analysis (EVM)"
description: "Reading cost and schedule performance on one sheet with PV, EV and AC: CPI, SPI, estimate at completion and practical use in the technical office."
date: 2026-06-19
category: Planlama
tags: [earned-value, EVM, cost-control, planning, reporting]
---

The sentence "we have spent 60% of the budget" says nothing on its own. Is 60% of the work finished, or 40%? The **earned value method** (Earned Value Management, EVM) lets you read cost and schedule performance with the same measure.

## Three basic quantities

- **PV (Planned Value):** The budget value of the work that should have been done to date according to the work programme. It is the planned line on the [S-curve](/en/posts/cash-flow-and-s-curve).
- **EV (Earned Value):** The budget value of the work **actually done** to date. Quantity done × budget unit rate.
- **AC (Actual Cost):** The amount actually spent on the work done.

## Variances and indices

- **Cost variance** CV = EV − AC. If negative, the work is costing more than the budget.
- **Schedule variance** SV = EV − PV. If negative, we are behind the programme.
- **CPI** = EV ÷ AC. Below 1 means every lira spent produces less than one lira of work.
- **SPI** = EV ÷ PV. Below 1 means progress is slower than planned.

## An example

On a job with a budget of TRY 100 million, at month end:

- PV = TRY 40 million (the work the programme foresaw),
- EV = TRY 36 million (the budget value of the work done),
- AC = TRY 40 million (spent).

SPI = 36 ÷ 40 = **0.90**: the programme is 10% behind. CPI = 36 ÷ 40 = **0.90**: every TRY 1 spent produces TRY 0.90 of work. If this efficiency continues, the estimate at completion (EAC) = budget ÷ CPI ≈ **TRY 111 million**.

## Practical use in the technical office

1. **The same breakdown:** For EVM to work, the work programme, budget and cost records must share the same breakdown. I explained why matching the programme to cost codes matters in the [work programme post](/en/posts/construction-schedule-and-critical-path).
2. **Measuring progress:** The reliability of EV depends on progress measurement. Where possible, quantities measured from the take-off should be used instead of percentage estimates.
3. **Entering costs on time:** If AC comes in a month late, CPI looks misleadingly good. Work done but not yet invoiced should be entered as accruals.
4. **Effect of inflation:** Under high inflation, AC inflates when compared with budget prices. When interpreting CPI, price increases and escalation income should be shown separately.

## What EVM does not say

EVM shows that a problem exists and how big it is; it does not show **why**. If CPI is low, did productivity drop, did waste increase, did unit prices rise? The answer lies in item-by-item analysis.

## In short

Earned value turns the question "how much have we spent" into "what did we get for what we spent". Seeing CPI, SPI and EAC on a single page of the monthly report alerts management before a problem grows.

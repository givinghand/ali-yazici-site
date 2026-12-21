---
title: "How is price escalation calculated?"
description: "The F = An × B × (Pn − 1) formula in Turkish public works: coefficients, base and current indices, negative escalation and the most common mistakes."
answer: "In Turkish public works, price escalation is calculated as F = An × B × (Pn − 1). An is the payment amount subject to escalation, B is the fixed coefficient (0.90), and Pn is the sum of current-to-base index ratios multiplied by their weights. Indices come from TurkStat's construction PPI sub-sectors and CPI; if Pn is below 1, the escalation is negative and deducted."
date: 2026-04-24
updated: 2026-12-20
category: Maliyet
tags: [price-escalation, progress-payment, Yİ-ÜFE, TÜFE, public-tender]
---

When inflation runs high, whether a construction contract ends in profit or loss is often decided by **price escalation**. The formula is short, but if each term is not fed from the right source the result easily goes wrong. In this post I break the formula down piece by piece; if you want to try the calculation, the [price escalation calculator](/en/tools/price-escalation) fills in TÜFE and Yİ-ÜFE live.

## The formula

**F = An × B × (Pn − 1)**

- **An:** The payment amount subject to escalation. The value, at contract prices, of the work that should be done in that month according to the work programme.
- **B:** A fixed coefficient, **0.90**. Escalation is calculated for 90% of the payment; the remaining 10% is treated as the contractor's profit and receives no escalation.
- **Pn:** The escalation coefficient. It shows, as a weighted value, how much the inputs have become more expensive from the tender month to the month of execution.

## How is Pn built?

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(Yn/Yo) + b4(Kn/Ko) + b5(Gn/Go) + c(Mn/Mo)**

Each term represents an input group: labour, non-metallic mineral products such as cement and concrete, iron and steel, fuel, wood products, other materials, and machinery and equipment. The coefficients are set by **the contracting authority in the tender documents**; they add up to 1 and cannot be changed during execution.

- **"o" (base) index:** The index of the month in which the tender date falls.
- **"n" (current) index:** The index of the month in which the work should be done according to the approved work programme. Not the month the payment is prepared.
- For **labour**, TurkStat's general TÜFE (CPI) index is used; for material and machinery groups, Yİ-ÜFE (domestic PPI) indices are used.

Some contracts specify the **general index** method instead of the weighted formula. In that case Pn is simply the current/base ratio of the general Yİ-ÜFE index.

## An example

Suppose the tender took place in November 2025 and the work programme foresees TRY 10,000,000 of work for November 2026. With the general index method, if Yİ-ÜFE rose by 28% in this period:

- Pn ≈ 1.28
- F = 10,000,000 × 0.90 × (1.28 − 1) ≈ **TRY 2,520,000**

So the contractor is paid roughly TRY 2.5 million of escalation on top of the progress payment. Doing the same calculation monthly and tracking it cumulatively is also necessary for the cash flow plan.

## Negative escalation

If Pn falls below 1 (the index declines), escalation is **negative** and is deducted from the payment. In this case the advance is not deducted from An. Periods of falling indices are rare, but the weighted formula can give a negative result, especially for volatile items such as iron and steel.

## Common mistakes

1. **Using the index of the payment month.** What counts is the month in the work programme. If the delay is the contractor's fault, the **lower** of the indices of the programmed month and the actual month applies.
2. **Replacing coefficients with values that look "reasonable".** The coefficients are part of the contract; the calculation is done only with the values in the documents.
3. **Reading the wrong index row.** Shifting row codes in sub-sector indices is a common error. Two people should check that the same table and the same row are read every month.
4. **Taking the base month for the contract month.** The base month is the month of the tender (bid) date.
5. **Leaving escalation out of the cash flow.** Under high inflation, escalation can reach a significant share of the payment; if it is not in the financing plan, working capital gets squeezed unexpectedly.

## Calculation checklist

- Were the escalation clause and coefficients (a, b1, b2, c, d, e…) taken exactly from the contract documents?
- Is the base index the month of the bid date?
- Is the current index that of the month the work was due under the programme?
- If the delay is the contractor's fault, was the lower index applied?
- Were advances and non-contract amounts separated from An?
- Were index rows read from the same table every month and checked by a second person?

## Frequently asked questions

**Does price escalation apply to private contracts too?**
Only if the contract says so. In private contracts the parties can set the formula and indices freely; the public works formula is often used as a model but is not mandatory.

**Which month is the base index?**
The month in which the tender (bid) date falls, not the month the contract was signed.

**Where do the indices come from?**
From TurkStat's construction PPI sub-sector indices and the CPI. The site's [price escalation calculator](/en/tools/price-escalation) loads these series automatically.

**Is price escalation subject to VAT?**
Because escalation is invoiced as part of the payment, VAT is generally charged on it. Confirm the tax treatment for your contract with your accountant.

## In short

The formula itself is simple; the real work is using the right coefficient, the right month and the right index row consistently every month. This post is a general guide: for the official calculation, your contract, your tender documents and the tables published by TurkStat prevail.

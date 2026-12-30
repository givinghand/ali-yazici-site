---
title: "Why 2 price adjustment methods give different amounts"
seo: "How is price escalation calculated?"
description: "Why do the general and weighted index results differ on a TRY 10 million payment? See the effect of months, weights and rounding."
answer: "In Turkish public works, the price adjustment is F = An × B × (Pn − 1). An is the amount subject to adjustment, B a fixed coefficient (0.90) and Pn the index ratio. In the general method Pn comes from one index; in the weighted method from 8 terms with the weights in the tender documents. In the TRY 10 million example the results differ by TRY 582,976.35. The contract and tender documents decide which method applies."
date: 2026-04-24
updated: 2026-12-26
tags: [price-escalation, progress-payment, Yİ-ÜFE, TÜFE, public-tender]
---

Price adjustment can be calculated in 2 ways: with the general index or with a weighted formula. In the TRY 10 million example the 2 results are **TRY 582,976.35** apart. For a Turkish public works contract, the applicable method depends on the tender and contract documents. To understand the difference, compare the index codes and the months.

If an index from the wrong month or series is chosen, the formula is right and the result is still wrong. The [price adjustment calculator](/en/tools/price-escalation) loads the indices for the months you select; compare the codes with your tender documents.

<aside class="anlati" aria-label="Short example">
<p>Say a simit cost 10 liras the day you made the deal and 15 liras the day you do the work; who pays how much of the 5-lira difference should be agreed at the start. The price adjustment formula settles this with official indices instead of guesswork.</p>
</aside>

## The formula

**F = An × B × (Pn − 1)**

- **An:** The payment amount subject to adjustment. The value, at contract prices, of the work due in that month under the approved programme.
- **B:** A fixed coefficient, **0.90**. Escalation is calculated for 90% of the payment; the remaining 10% is treated as the contractor's profit and receives no escalation.
- **Pn:** The escalation coefficient. It shows, as a weighted value, how much the inputs have become more expensive from the tender month to the month of execution.

## How is Pn built?

For tenders announced on or after 28 March 2022 the formula has a separate diesel term:

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(AYn/AYo) + b4(Yn/Yo) + b5(Kn/Ko) + b6(Gn/Go) + c(Mn/Mo)**

| Weight | Input | Source |
|---|---|---|
| a | Labour | CPI, general |
| b1 | Non-metallic mineral products such as cement, concrete and brick | PPI 23 |
| b2 | Iron and steel | PPI 24 |
| b3 | Diesel | EPDK selling price, TRY/litre |
| b4 | Other solid and liquid fuels | PPI 19 |
| b5 | Wood and cork products | PPI 16 |
| b6 | Other materials | PPI, general |
| c | Machinery and equipment | PPI 28 |

Diesel uses a price, not an index: AYo is the price on the tender date and AYn the average for the month of execution, both excluding VAT. Works announced earlier have no diesel term and a different order of weights; check the table that applies to your announcement date and tender documents. The coefficients are set by **the contracting authority in the tender documents**; they add up to 1 and cannot be changed during execution.

- **"o" (base) index:** The index of the month in which the tender date falls.
- **"n" (current) index:** The index of the month in which the work should be done according to the approved work programme. Not the month the payment is prepared.
- For **labour**, TurkStat's general TÜFE (CPI) index is used; for material and machinery groups, Yİ-ÜFE (domestic PPI) indices are used.

Some contracts specify the **general index** method instead of the weighted formula. In that case Pn is simply the current/base ratio of the general Yİ-ÜFE index.

## An example

Suppose the tender took place in November 2025 and the work programme foresees TRY 10,000,000 of work for November 2026. The same payment gives 2 different results with the 2 methods:

| | General index | Weighted formula |
|---|---:|---:|
| Index used | Yİ-ÜFE general | CPI and Yİ-ÜFE sub-sectors |
| Pn | 1.279969 | 1.344744 |
| With the rounded coefficient | 10,000,000 × 0.90 × 0.279969 ≈ TRY 2,519,721 | 10,000,000 × 0.90 × 0.344744 ≈ TRY 3,102,696 |
| **Adjustment at full precision** | **TRY 2,519,722.47** | **TRY 3,102,698.82** |
| Open in the tool | [general index example](/en/tools/price-escalation/#?ornek=genel) | [weighted example](/en/tools/price-escalation/#?ornek=1) |

| In the formula | In this example (general index) |
|---|---|
| An, payment amount | TRY 10,000,000 |
| B, fixed coefficient | 0.90 |
| Pn − 1, rate of increase | 1.279969 − 1 = 0.279969 |
| **F = An × B × (Pn − 1)** | **10,000,000 × 0.90 × 0.279969 ≈ TRY 2,519,721** |

Pn is rounded to 6 decimals in the table, so a manual multiplication differs by a few lira; the tool uses the unrounded coefficient. Check in your tender documents how many decimals the official calculation uses.

The weighted column uses example weights: a = 0.30, b1 = 0.20, b2 = 0.20, b3 (diesel) = 0, b4 = 0.10, b5 = 0.05, b6 = 0.05, c = 0.10. The difference of TRY 582,976.35 arises because the basket formed by these weights rose faster than the general index; other weights can reverse the result. Read the applicable method from the contract, not from the size of the result.

<aside class="anlati" aria-label="Short example">
<p>Even if general inflation looks low, a rise in meat prices hits your budget harder if meat is what you cook most at home. If steel dominates your job, the weighted formula will likewise give a result different from the general index.</p>
</aside>

Calculate the adjustment for each month and track the running total; the same line goes into the cash flow plan.

## Negative escalation

If Pn falls below 1 (the index declines), escalation is **negative** and is deducted from the payment. In this case the advance is not deducted from An. When Pn is above 1, the advance recovered in that payment comes off An first. Periods of falling indices are rare, but the weighted formula can give a negative result, especially for volatile items such as iron and steel.

| Pn | Calculation | Adjustment | Meaning |
|---|---|---:|---|
| 1.03 | 10,000,000 × 0.90 × 0.03 | **+TRY 270,000** | Added to the payment |
| 0.97 | 10,000,000 × 0.90 × (−0.03) | **−TRY 270,000** | Deducted from the payment |

The minus sign is not an error; it shows the index has fallen 3% since the tender month. The scale tips both ways; when prices fall, the difference goes to the client.

## Common mistakes

1. **Using the index of the payment month.** What counts is the month in the work programme. If the delay is the contractor's fault, the **lower** of the indices of the programmed month and the actual month applies.
2. **Calculating with example weights.** The coefficients are part of the contract; only the values in the documents count.
3. **Reading the wrong index row.** Shifting row codes in sub-sector indices is a common error. 2 people should check that the same table and the same row are read every month.
4. **Taking the base month for the contract month.** The base month is the month of the tender (bid) date.
5. **Leaving escalation out of the cash flow.** Under high inflation, escalation can reach a significant share of the payment; if it is not in the financing plan, working capital gets squeezed unexpectedly.

## Calculation checklist

- Were the escalation clause and coefficients (a, b1–b6, c) taken exactly from the contract documents?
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

**Which works have a diesel term?**
Public tenders announced on or after 28 March 2022. In their weight table b3 is diesel. For earlier works, check which index b3 stands for from the announcement period and the tender documents.

**Where do the indices come from?**
From TurkStat's construction PPI sub-sector indices and the CPI. The site's [price escalation calculator](/en/tools/price-escalation) loads these series automatically.

**Is price escalation subject to VAT?**
Because escalation is invoiced as part of the payment, VAT is generally charged on it. Confirm the tax treatment for your contract with your accountant.

<p class="fine">General information only; for the official calculation your contract, tender documents and the tables published by TurkStat prevail.</p>

## Sources

- [Principles on price differences for works tendered under Public Procurement Law 4734 (Official Gazette 31.08.2013, no. 28751; ministry text, in Turkish)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc): formula and weights are in article 5.
- [Consolidated text with amendments (30.10.2023, in Turkish)](https://webdosya.csb.gov.tr/db/corum/icerikler/yap-m_-sler-nde_uygulanacak_f-yat_fark-na_-l-sk-n_esaslar_deg-s-kl-kler_-slenm-s-20231030134645.pdf)
- [Public Procurement Authority announcement, 30.07.2025: changes to the legislation (in Turkish)](https://ihale.gov.tr/Duyuru/759/kamu_ihale_mevzuatinda_degisiklik_duyurusu.html)
- Presidential Decision 5202 (Official Gazette 24.02.2022, no. 31760): the amendment that added the diesel term for works announced after 28.03.2022.
- [TurkStat data portal](https://data.tuik.gov.tr): construction PPI sub-sector and CPI tables.
- [Public Procurement Authority](https://www.kik.gov.tr): current legislation and board decisions (in Turkish).

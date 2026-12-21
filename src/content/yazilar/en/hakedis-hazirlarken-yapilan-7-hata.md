---
title: "7 mistakes in preparing progress payments"
description: "From quantities to measurement sheets, from deductions to price escalation: seven common mistakes that slow down the progress payment process in the technical office and lose money, and how to prevent them."
answer: "Most progress payment problems come from process errors, not calculation errors. The seven most common: not verifying quantities on site, late measurement sheets, thinking monthly instead of cumulatively, applying deductions by habit, postponing variations, forgetting price escalation and delaying ERP entries."
date: 2026-04-10
updated: 2026-12-21
category: Planlama
tags: [progress-payment, technical-office, subcontractor, quantity-takeoff]
---

In the technical office, the job that takes the most time is often the progress payment. When I was running payments for 84 subcontractors at the same time, what I saw was this: most problems come not from calculation errors but from **process errors**. The seven items below are the ones I came across most often.

## 1. Unverified quantities

Quantities taken from the drawings and the work done on site are not always the same. Revisions, site changes and items not built make a difference. Payment quantities must rest on signed **measurement sheets** and site measurements; drawing quantities are only a control tool.

## 2. Late measurement sheets

Taking measurements retrospectively at month end is both difficult and contentious. If measurement sheets are prepared together with production and with the supervising engineer, the payment period takes hours instead of days.

## 3. Thinking monthly

A progress payment moves **cumulatively**: this month's amount is found by deducting previous payments from the total work done. Calculating monthly and adding up accumulates rounding and item differences. Each payment should also be checked against the percentage of progress relative to the contract total.

## 4. Deductions by habit

Retention, advance recovery, tax and social security deductions, material and service charges vary by contract. Copying one subcontractor's template to another is the most common source of error. A deduction table should be prepared and approved once for each contract.

## 5. Deferring variations

If additional work and new unit rates are carried out without written approval, a dispute at payment time is inevitable. A record, a rate analysis and approval should be obtained before the work starts; otherwise the work is done but cannot be paid.

## 6. Forgotten escalation

In public works, price escalation is a natural part of the payment, and the index month is tied to **the work programme**. If payment and escalation are run by different people on different calendars, month and index mismatches appear. A check calculation by payment month can be made with the [price escalation calculator](/en/tools/price-escalation); I explained the subject in detail in [this post](/en/posts/price-escalation-calculation-turkish-public-works).

## 7. Late ERP entry

Amounts entered into the ERP after the payment is approved put cost reports a month behind. When payments, purchasing and cost coding run in the same flow, the budget-versus-actual comparison gets close to real time and management reports become reliable.

## Mistake, record, fix

Amounts are a worked example for a blockwork item at TRY 1,000/m² and a period with a gross value of TRY 1,790,000.

| Mistake | Example loss | Record that proves it | Correcting line |
|---|---:|---|---|
| 1. Unverified quantities | 50 m² of wall not built × 1,000 = TRY 50,000 overpaid | Signed measurement sheet | Cumulative quantity 3,100 m² instead of 3,150 |
| 2. Late measurement sheets | 120 m of covered pipe × 400 = TRY 48,000 unpaid | Measurement and photo taken before covering | Sheet dated in the same week as the work |
| 3. Thinking monthly | Rounding of 10 m² a month for three months = TRY 30,000 | Cumulative take-off sheet | Previous payment = last approved total |
| 4. Deductions by habit | Retention at 10% instead of 5%: TRY 89,500 over-deducted | Deduction clause of the contract | Rate cell set to 5% in the summary |
| 5. Deferring variations | 120 m of drainage × 850 = TRY 102,000 on hold | Written instruction and approved rate | Status in the variation log: Approved |
| 6. Forgotten escalation | TRY 3,102,698.82 not claimed in a TRY 10 million period | Index table and work programme | Separate escalation line in the summary |
| 7. Late ERP entry | TRY 1,790,000 missing from the cost report for a month | Approved payment cover | Accrual entered on the approval date |

Four of the correcting lines have a place in the **[payment summary template](/sablonlar/hakedis-icmal-sablonu.xlsx)**: cumulative quantity, previous payment, deduction rate and the check column.

## Checklist

- Are the measurement sheets signed and prepared alongside production?
- Do cumulative quantities exceed contract quantities?
- Does the deduction table belong to this contract?
- Is there written approval for additional work?
- Is the escalation month consistent with the work programme?
- Have the ERP record and cost code been entered?

Being able to answer "yes" to these six questions every month takes the crisis out of the payment period. I describe my experience on the planning and payment side in more detail in the [case file](/en/projects/dag-holding).

## Frequently asked questions

**Why are progress payments prepared cumulatively?**
Each period calculates the total from project start to date and subtracts previous payments, so an error made one month corrects itself the next. Thinking month by month removes that safeguard. The basic logic is in [what is a progress payment](/en/posts/what-is-a-progress-payment-hakedis).

**Who signs a measurement sheet?**
The contractor's or subcontractor's representative who measured the work signs it together with the client's or supervisor's representative. An unsigned measurement becomes a dispute at payment time.

**What is the most common dispute in subcontractor payments?**
The measurement rule and deductions. If the contract does not state them clearly, the same argument repeats every month. What to check before signing is in [8 checks in a subcontract](/en/posts/subcontract-review-technical-office-checklist).

**When is price escalation added to a payment?**
If the contract has an escalation clause, it is calculated with that period's payment once the month's indices are published. The method is in [how is price escalation calculated](/en/posts/price-escalation-calculation-turkish-public-works).

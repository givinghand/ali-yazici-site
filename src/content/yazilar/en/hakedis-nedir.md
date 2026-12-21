---
title: "What is a progress payment (hakediş)?"
description: "What a construction progress payment (hakediş in Turkish) is, who prepares it and how it is calculated: the cumulative logic, measurement records, deductions and price escalation, with a numerical example for complete beginners."
answer: "A progress payment (hakediş in Turkish) is the periodic document that measures the work done and claims its value at contract rates. It is cumulative: payments made so far are subtracted from the total work to date, then retention, taxes and advance recovery give the net payment. The technical office prepares it; the supervising engineer or client approves it."
date: 2026-01-23
updated: 2026-12-21
category: Planlama
tags: [progress-payment, technical-office, quantities, basics, subcontractor]
---

On Turkish construction sites one word comes up constantly: **hakediş**. It means **the money earned for the work done**, what English contracts call a *progress payment* or *interim valuation*. In this post I explain it step by step, with a numerical example, for someone who has never prepared one.

## Why progress payments exist

A building takes months, sometimes years. If the contractor were paid only at the very end, they would have to fund labour, materials and plant out of pocket for the whole period. So the work is **measured in parts and paid in parts**, usually monthly: the work done to date is measured and paid for. That payment document is the hakediş.

## Who prepares and approves?

1. The **contractor** (or subcontractor) measures the work and prepares the payment, usually in the site's **technical office**.
2. The **supervising engineer** (working for the client) checks the measurements on site.
3. The **client** (public authority, investor or main contractor) approves and pays.

The same logic applies between a main contractor and its subcontractors. On a large site, the technical office both submits payments to the client and checks those of dozens of subcontractors.

## Golden rule: cumulative

Payments are based on **totals**. Each month you do not ask "what did we do this month?" but "**what have we done in total since the start?**". Then previous payments are deducted, and the remainder is this month's payment.

Why? Calculating monthly and adding up lets small errors accumulate. Working from the total builds a system that corrects itself every month.

## A simple example

Take a blockwork package. The contract says **1 m² of wall = 1,000 TL**, with 5,000 m² to build. Contract value 5,000,000 TL.

| Payment | Done to date | Total value | Previous payments | This month |
|---|---|---|---|---|
| No. 1 (January) | 800 m² | 800,000 TL | 0 TL | 800,000 TL |
| No. 2 (February) | 2,000 m² | 2,000,000 TL | 800,000 TL | 1,200,000 TL |
| No. 3 (March) | 3,100 m² | 3,100,000 TL | 2,000,000 TL | 1,100,000 TL |

Now read the first two periods of the same item cell by cell. Blue is the total to date, orange the total of the previous payment, green the difference:

<figure class="hk"><table><thead><tr><th>Item Y.01</th><th>Cumulative</th><th>Previous</th><th>This period</th></tr></thead><tbody><tr><th scope="row">Period 1</th><td class="k">800 m²<br>TRY 800,000</td><td class="p">0 m²<br>TRY 0</td><td class="b">800 m²<br>TRY 800,000</td></tr><tr><th scope="row">Period 2</th><td class="k">2,000 m²<br>TRY 2,000,000</td><td class="p">800 m²<br>TRY 800,000</td><td class="b">1,200 m²<br>TRY 1,200,000</td></tr></tbody></table><figcaption>The blue cell of period 1 moves to the orange cell in period 2. The green cell is never typed by hand.</figcaption></figure>

If a 50 m² error from February is found in March, the cumulative quantity is corrected and the difference flows into this month automatically. That is the strength of the cumulative approach.

This is the **gross** amount. Deductions are made to reach the **net** amount paid.

## Deductions: gross to net

They vary by contract and type of work, but common ones are:

- **Retention:** part of the money is held against defects and released at the end.
- **Advance recovery:** if an advance was paid at the start, part of it is deducted from each payment.
- **Taxes:** stamp duty, VAT and any withholding.
- **Materials and services:** materials, water, power or meals supplied by the client.
- **Penalties:** penalties defined in the contract, such as delay damages.

Rates differ per contract; copying one subcontractor's template to another is the most common mistake. I covered this and others in [7 mistakes when preparing progress payments](/en/posts/progress-payment-7-common-mistakes).

### Ready-made template

I prepared a payment summary template that shows the cumulative logic, the previous payment, deductions and VAT on one sheet. Enter your own items, rates and percentages in the orange cells; this month's gross and net amounts calculate by themselves:

**[Download the progress payment summary template (.xlsx)](/sablonlar/hakedis-icmal-sablonu.xlsx)**

The example in the template has three items: retention, advance recovery and stamp duty are deducted from a gross TRY 1,790,000, VAT is added and the net payable comes to TRY 1,862,530.80. If the contract has an escalation clause, calculate the same period in the [price escalation tool](/en/tools/price-escalation) and add it to the summary as a separate line.

## What is in a payment file?

- **Cover and summary:** total value, previous payments, deductions, net payment.
- **Quantity sheets:** how much of each item was done. I explained accurate take-off in [a separate post](/en/posts/quantity-takeoff-accuracy).
- **Measurement records (ataşman):** signed site measurements and sketches; the evidence behind the quantities.
- **Green book (yeşil defter):** in Turkish public works, the official book where measurements and calculations are entered.
- **Price escalation:** where the contract allows, the calculation of the inflation difference. See [the escalation post](/en/posts/price-escalation-calculation-turkish-public-works) and check figures with the [price escalation calculator](/en/tools/price-escalation).

## Unit rate or lump sum?

The contract type decides how payments are measured:

- **Unit rate contract:** each item has a rate (m² of wall, m³ of concrete); you are paid for what you build. The example above is this type.
- **Lump sum (turnkey) contract:** the total price is fixed; payments follow **percentages** in the programme, such as "frame 40% complete".

What if work outside the contract comes up? Then a new rate is needed; see [variations and new unit rates](/en/posts/variations-and-new-unit-rates).

## The end: final account

When the last work is done, one final big payment is prepared: the **final account**. All quantities are checked one last time and retentions are released. Details in [final account and acceptance](/en/posts/final-account-and-acceptance).

## Frequently asked questions

**When is a progress payment paid?**
The contract states the due date. In Turkish public works periods are set by legislation; in the private sector payment usually follows within 30–60 days of approval.

**Is a progress payment the same as an invoice?**
No. The payment certificate fixes the amount; the invoice is issued for that amount after approval.

**What happens if too much was paid?**
The cumulative system corrects the total in the next payment and deducts the difference automatically. The final correction happens in the final account.

For the other jobs of the technical office, see [What does a technical office do?](/en/posts/what-is-a-construction-technical-office).

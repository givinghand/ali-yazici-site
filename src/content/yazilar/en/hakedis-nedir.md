---
title: "Calculating this month’s payment from cumulative measurements"
seo: "What is a progress payment (hakediş)?"
description: "Find the gross value of the month from cumulative measurements. Follow deductions and taxes to the net payment in an example table."
answer: "A progress payment (hakediş in Turkish) shows the quantity and value of work done up to a given date. It is cumulative: the total of earlier periods is subtracted from the value to date, and the rest is the gross amount of this period. Retention, advance recovery and taxes lead to the net payment. The technical office prepares it, the supervising engineer reviews it and the client approves it."
date: 2026-01-23
updated: 2026-12-26
tags: [progress-payment, technical-office, quantities, basics, subcontractor]
---

If 80 m³ of concrete had been measured by the end of last month and 110 m³ by the end of this one, the difference is 30 m³. If the unit rate has not changed, multiply that quantity by the rate to get the gross value of the period.

The Turkish word is **hakediş**. Depending on the stage, hakediş can refer to an application for payment, a valuation or the amount certified. We follow the logic of this concrete item first, then a 3-month table for a blockwork item.

<aside class="anlati" aria-label="Short example">
<p>Paying for three crates of tomatoes, you count them with the seller; if one is already paid for, you take it off the bill.</p>
</aside>

## Why progress payments exist

A building takes months, sometimes years. If the contractor were paid only at the end, they would have to finance labour, materials and plant for the whole period. So the work is **measured in parts and paid in parts**, usually monthly: the work done to date is measured and paid for. That payment document is the hakediş. You pay the barber after each haircut, not once the whole year is over. A progress payment works the same way, except both sides count the hairs first.

## Who prepares and approves?

1. The **contractor** (or subcontractor) measures the work and prepares the payment, usually in the site's **technical office**.
2. The **supervising engineer** (working for the client) checks the measurements on site.
3. The **client** (public authority, investor or main contractor) approves and pays.

The same logic applies between a main contractor and its subcontractors. On a large site, the technical office both submits payments to the client and checks those of dozens of subcontractors.

Turkish uses one word for the application, the certificate and the payment; [hakediş in English](/en/posts/hakedis-in-english) separates them.

## The cumulative method

Each period, the total quantity done since the start is measured and multiplied by the unit rate. The total of earlier periods is subtracted from this cumulative value; the remainder is this period's payment.

This way work valued in earlier months is not added twice, and an old measurement error closes once the total is corrected. An electricity meter does the same: nobody asks what you used this month, they subtract the last reading from the new one. If last month was misread, this month puts it right.

## A simple example

Take a blockwork package. The contract says **1 m² of wall = 1,000 TL**, with 5,000 m² to build. Contract value 5,000,000 TL.

| Payment | Done to date | Total value | Previous payments | This month |
|---|---|---|---|---|
| No. 1 (January) | 800 m² | 800,000 TL | 0 TL | 800,000 TL |
| No. 2 (February) | 2,000 m² | 2,000,000 TL | 800,000 TL | 1,200,000 TL |
| No. 3 (March) | 3,100 m² | 3,100,000 TL | 2,000,000 TL | 1,100,000 TL |

Now read the first 2 periods of the same item cell by cell. Blue is the total to date, orange the total of the previous payment, green the difference:

<figure class="hk"><table><thead><tr><th>Item Y.01</th><th>Cumulative</th><th>Previous</th><th>This period</th></tr></thead><tbody><tr><th scope="row">Period 1</th><td class="k">800 m²<br>TRY 800,000</td><td class="p">0 m²<br>TRY 0</td><td class="b">800 m²<br>TRY 800,000</td></tr><tr><th scope="row">Period 2</th><td class="k">2,000 m²<br>TRY 2,000,000</td><td class="p">800 m²<br>TRY 800,000</td><td class="b">1,200 m²<br>TRY 1,200,000</td></tr></tbody></table><figcaption>The blue cell of period 1 moves to the orange cell in period 2. The green cell is never typed by hand.</figcaption></figure>

March in 3 lines:

| March payment | Quantity | Amount |
|---|---:|---:|
| Previous period | 2,000 m² | 2,000,000 TL |
| This month | 1,100 m² | 1,100,000 TL |
| **Total** | **3,100 m²** | **3,100,000 TL** |

If it had turned out in March that 50 m² too much was measured in February, the cumulative quantity would be corrected and the difference taken off this month’s amount.

This is the **gross** amount. Deductions are made to reach the **net** amount paid.

## Deductions: gross to net

They vary by contract and type of work, but common ones are:

- **Retention:** part of the money is held against defects and released at the end.
- **Advance recovery:** if an advance was paid at the start, part of it is deducted from each payment.
- **Taxes:** stamp duty, VAT and any withholding.
- **Materials and services:** materials, water, power or meals supplied by the client.
- **Penalties:** penalties defined in the contract, such as delay damages.

Rates differ per contract. What to check before submitting is in [7 mistakes when preparing progress payments](/en/posts/progress-payment-7-common-mistakes).

### Ready-made template

I prepared a payment file in which the cover, payment certificate, summary, measurement book and deductions are linked. Enter your own items, rates and contract percentages in the orange cells; once a dimension is in the take-off, the amount carries through to the payment certificate. Which deductions apply is something you read from the contract:

**[Download the progress payment summary template (.xlsx)](/sablonlar/progress-payment-summary.xlsx)**

In the sample loaded in the template, the total of previous payments is taken off the total to date to give TRY 4,979,824.40 for payment no. 3. With VAT added and deductions of TRY 1,667,640.80 taken off, the net payable is TRY 4,308,148.48. To check the price adjustment separately, calculate the same period in the [price escalation tool](/en/tools/price-escalation).

<table class="net"><thead><tr><th>Line on the certificate</th><th>Amount</th></tr></thead><tbody><tr><td>Amount of this payment</td><td>TRY 4,979,824.40</td></tr><tr><td>VAT</td><td>+TRY 995,964.88</td></tr><tr><td>Deductions</td><td>−TRY 1,667,640.80</td></tr><tr class="son"><td>Net payable</td><td>TRY 4,308,148.48</td></tr></tbody></table>

## What is in a payment file?

- **Cover and summary:** total value, previous payments, deductions, net payment.
- **Quantity sheets:** how much of each item was done. I explained accurate take-off in [a separate post](/en/posts/quantity-takeoff-accuracy).
- **Measurement records (ataşman):** signed site measurements and sketches. The quantities rest on them.
- **Green book (yeşil defter):** in Turkish public works, the official book where measurements and calculations are entered.
- **Price escalation:** where the contract allows, the calculation of the inflation difference. See [the escalation post](/en/posts/price-escalation-calculation-turkish-public-works) and check figures with the [price escalation calculator](/en/tools/price-escalation).

## Unit rate or lump sum?

The contract type decides how payments are measured:

- **Unit rate contract:** each item has a rate (m² of wall, m³ of concrete); you are paid for what you build. The example above is this type.
- **Lump sum (turnkey) contract:** the total price is fixed; payments follow **percentages** in the programme, such as "frame 40% complete".

A unit price contract is a taxi with the meter running: you pay for the distance you travel. A lump sum is an airport transfer at a fixed fare; if there is traffic, it is the driver who worries.

What if work outside the contract comes up? Then a new rate is needed; see [variations and new unit rates](/en/posts/variations-and-new-unit-rates).

## The end: final account

When the last work is done, one final big payment is prepared: the **final account**. All quantities are checked one last time and retentions are released. Details in [final account and acceptance](/en/posts/final-account-and-acceptance).

## Frequently asked questions

**When is a progress payment paid?**
The contract states the due date. In Turkish public works periods are set by legislation; in the private sector payment usually follows within 30–60 days of approval.

**Is a progress payment the same as an invoice?**
No. The payment certificate fixes the amount; the invoice is issued for that amount after approval.

**What happens if too much was paid?**
The cumulative total is corrected in the next payment and the difference is deducted from that period. The last correction is made in the final account.

For the other jobs of the technical office, see [what a technical office does](/en/posts/what-is-a-construction-technical-office).

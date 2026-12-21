---
title: "ASRS payback period"
description: "How many years does an automated warehouse take to pay for itself? Extra investment, net annual saving, maintenance and energy, the capacity limit and five scenarios for ASRS payback."
answer: "ASRS payback is the extra investment over a conventional warehouse divided by the net annual saving. The net saving is the gain in labour, space and errors minus maintenance, energy, software and insurance. In the example, an extra €8.5 million and a net saving of €1,632,000 give 5.2 years. If the net saving is zero or negative there is no payback period."
date: 2026-12-21
category: Maliyet
tags: [ASRS, automated-warehouse, payback, investment, cost]
---

Right after "what does an automated warehouse cost?" comes the second question: **how many years until it pays for itself?** In supplier presentations the answer is often a single number. This post shows how that number is built and the three places where it is usually built wrong.

All amounts here are **example values** chosen to show the method; they do not belong to a particular project.

## The formula

**Payback period = extra investment ÷ net annual saving**

- The **extra investment** is not the full price of the ASRS. If a warehouse will be built anyway, the right figure is the difference between the automated warehouse and a conventional one of the same capacity.
- **Net annual saving** = annual gains − the new annual costs that automation brings.

## Example inputs

Two options are compared for a requirement of 55,000 pallets: a rack-supported ASRS and a conventional warehouse with forklifts.

| Investment | Amount |
|---|---:|
| ASRS, building included | €21,500,000 |
| Conventional warehouse of the same capacity, racking and forklifts included | €13,000,000 |
| **Extra investment** | **€8,500,000** |

The ASRS figure is the reference scenario of the [cost tool](/en/tools/asrs-turnkey). What it contains is in [What drives the cost of an ASRS warehouse?](/en/posts/what-drives-asrs-warehouse-cost); replace the conventional figure with your own quote.

| Annual gain | Calculation | Amount |
|---|---|---:|
| Labour | 34 people × €24,000 | €816,000 |
| Space | 18,000 m² × €60 | €1,080,000 |
| Damage and wrong shipments | from last year's records | €120,000 |
| **Total gain** | | **€2,016,000** |

| New annual cost | Calculation | Amount |
|---|---|---:|
| Maintenance | 4% of mechanical, electrical and software cost | €176,000 |
| Extra energy | metering estimate | €90,000 |
| Software support | annual contract | €75,000 |
| Extra insurance | quote | €43,000 |
| **Total cost** | | **€384,000** |

The net annual saving is 2,016,000 − 384,000 = **€1,632,000**. Payback is 8,500,000 ÷ 1,632,000 = **5.2 years**. Without deducting the costs it would be 4.2 years; this is the most common piece of optimism in presentations.

## Time value of money

The simple calculation treats a euro arriving in year five as equal to a euro today. At a discount rate of 8% a year the same investment pays back in **7.0 years**. Give the board both numbers: the simple period is easy to grasp, the discounted one can be compared.

## The capacity limit

The saving is limited from two sides:

- **Below:** the labour gain shrinks with pallet movements. If the warehouse runs at half the expected volume, the gain of 34 people falls to 17 while maintenance and software hardly change.
- **Above:** the system cannot move more per hour than it is able to. With 6 machines, 50 movements per machine per hour and 85% utilisation the limit is 255 movements per hour. Even if the sales forecast shows twice that, the saving stops at 255; anything beyond needs another aisle or a second shift.

How cycles and the number of machines are calculated is explained in [What is ASRS?](/en/posts/what-is-asrs-automated-warehouse).

## Five scenarios

| Scenario | Gain | Cost | Net | Payback |
|---|---:|---:|---:|---:|
| Base case | €2,016,000 | €384,000 | €1,632,000 | **5.2 years** |
| Half the movements | €1,548,000 | €384,000 | €1,164,000 | **7.3 years** |
| Cheap land (€10/m²) | €1,116,000 | €384,000 | €732,000 | **11.6 years** |
| Both together | €648,000 | €384,000 | €264,000 | **32.2 years** |
| Single shift, cheap land, few errors | €300,000 | €384,000 | −€84,000 | **No payback** |

The last row matters. If the net saving is zero or negative, the number that comes out of the division is not a period; write "no payback". With an equipment life of 20–25 years the fourth row means the same in practice.

The table also shows what makes the decision: in this example the strongest factor is not labour but **space**. ASRS pulls ahead where land is expensive or expansion is impossible.

## Left out of the figures

- **Gains outside storage:** energy in cold stores or traceability in pharmaceuticals should be entered only if they can be measured.
- **Transition period:** two warehouses run side by side during commissioning; a few months of double rent is added to the extra investment.
- **Downtime risk:** if the availability target is 98%, the remaining 2% needs a manual plan and a cost.
- **Tax and incentives:** an investment incentive can shorten the period. Keep it out of the base case until it is confirmed.

## Checklist

- Is the extra investment measured against a conventional warehouse of the same capacity?
- Do the gains rest on last year's records or on a forecast?
- Have maintenance, energy, software and insurance been deducted?
- Is the saving capped at the hourly capacity of the system?
- Has the half-volume scenario been written down?
- If the net saving is below zero, does it say "no payback" instead of a period?

## Frequently asked questions

**How many years until an ASRS pays for itself?**
There is no single answer. In this post the period stretches from 5 to 32 years as the inputs change, and in one scenario there is no payback at all. The three deciding inputs are land cost, number of shifts and pallet movements.

**How much should be allowed for maintenance?**
Ask the supplier for an annual maintenance quote. Starting with a percentage of the automation cost is an assumption and should be labelled as one.

**Is the payback period enough on its own?**
No. It does not see the years after the period ends. For large investments calculate net present value and internal rate of return as well.

## In short

Payback comes down to three questions: extra investment compared with what, how much saving is left after costs, and up to what volume can the system produce it? If all three are written down the number can be discussed; if one is missing it is only goodwill.

<p class="fine">Amounts are example values dated 21 December 2026, excluding profit and VAT; use your own quotes for an investment decision.</p>

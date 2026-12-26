---
title: "Who owns a 15-minute stop in an AS/RS test?"
seo: "ASRS Test Downtime Record and Availability"
description: "Separate a crane fault from waiting for pallets in a one-hour acceptance test, and see why the same stops give 90% under one rule and 75% under another."
answer: "The answer is in the contract clause that defines the test boundary. If the boundary is the stacker crane alone, waiting for pallets at the infeed is external and comes out of the measured time; if it is the whole warehouse, the same wait counts as system downtime. Agree the start, end, cause and owner of every stop before anyone calculates a percentage."
date: 2026-12-22
updated: 2026-12-26
category: Kalite
tags: [AS/RS, acceptance-test, availability, automated-warehouse, stacker-crane, records]
---

In a one-hour trial the crane was down for 5 minutes. It also waited 10 minutes for a pallet at the infeed. Which figure goes in the test report?

Write down 2 things before you work out a percentage: where the test starts and ends, and who owns each stop. The times and rates below are illustrative and do not come from any particular facility.

## The test boundary

The same 10 minutes become either an external wait or system downtime, depending on where you draw the line. If your meal arrives late, do you blame the cook or the waiter? If you are rating the cook, the service is not their fault; if you are rating the restaurant, the guest still went hungry.

![Measurement boundary in an AS/RS test: the stacker crane alone and the whole warehouse](/yazilar/saha/test-siniri-en.svg)

- **Stacker crane only:** It starts at the handover point into the aisle and ends at the handover point out of it. Time lost because no pallet arrived is not a crane fault.
- **Whole warehouse:** Conveyors, size check, warehouse software and crane are measured together. If the wait falls inside this boundary, it is downtime.

## The downtime record

The test runs from 10:00 to 11:00. The operator, the conveyor team and the software engineer each keep their own log:

| Code | Start–end | Duration | What happened | Logged by |
|---|---|---:|---|---|
| D1 | 10:05–10:10 | 5 min | Fork position error, crane stopped | Operator |
| D2 | 10:20–10:30 | 10 min | No pallet at infeed, crane ready and waiting | Operator |
| D3 | 10:22–10:26 | 4 min | No new task received | Software |

Add the 3 rows and you get 19 minutes. But D3 sits inside D2: with no pallet arriving, the software had no task to give. The same minutes are not counted twice, so total downtime is **15 minutes**. Keep the D3 row and note next to it: “overlaps D2, not added”. If your phone and the doorbell rang at the same moment, you did not lose 5 minutes twice; you lost them once.

## One record, 2 results

| | Rule A: stacker crane only | Rule B: whole warehouse |
|---|---|---|
| Observation time | 60 min | 60 min |
| External waiting excluded | 10 min (D2) | None |
| Time in the denominator | 50 min | 60 min |
| Downtime counted | 5 min (D1) | 15 min (D1 + D2) |
| Running time | 45 min | 45 min |
| **Availability** | **45 ÷ 50 = 90%** | **45 ÷ 60 = 75%** |

Both results are calculated correctly, but they answer different questions. If the report says only “90%”, nobody will know 6 months later which boundary was used.

## Check the denominator

The most common error takes the numerator from one rule and the denominator from the other. Deduct only D1 and divide by 60 minutes, and you get (60 − 5) ÷ 60 = 91.7%. That figure fits neither rule: the pallet wait has been neither counted as downtime nor removed from the time base. It is like marking a student absent and also putting a zero in the average; you have to pick one.

Use this check: **running time + downtime counted + time excluded = observation time.** Rule A gives 45 + 5 + 10 = 60 and rule B gives 45 + 15 + 0 = 60. If the total does not match, stop before the percentage.

## Who signs the times?

When the test ends, get the times signed first and the rate second:

1. Put the raw logs (crane log, software log, handwritten notes) side by side on the same clock.
2. Mark overlapping rows and reduce them to a single duration.
3. Have both parties’ representatives agree the cause and owner of each stop. Leave a disputed row marked “disputed”.
4. If a row is disputed, calculate the rate both ways and put both in the report.
5. Quote the contract clause that sets the test duration, number of samples and target rate.

Teams that never agreed who holds the stopwatch will not agree on the score afterwards either.

A one-hour trial is for testing the record itself. For the acceptance rate, use the duration stated in the contract or in the chosen method. The post on [AS/RS standards](/en/posts/asrs-standards-guide-fem-en-vdi) explains how FEM 9.222 and VDI 4486 differ. Finding out why the pallet was late is a separate job; see the [pallet trace example](/en/posts/wms-wcs-plc-pallet-trace).

## Frequently asked questions

**Does planned maintenance count as downtime?**
It depends on the contract. Most methods keep planned maintenance outside the observation time, but log the hours anyway in case of a later dispute.

**What do you write if the cause is unknown at the time?**
Write “cause under investigation” and add the machine’s fault code. Do not fill in a guess; close the row before the test report is signed.

**Is availability the same as throughput?**
No. Availability measures how long the system is ready to work, throughput how many pallets it moves per hour. A crane can run without a single stop and still miss the pallet target.

## Sources

- [FEM 9.222 (English text)](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- [VDI 4486: Reliability in intralogistics](https://www.vdi.de/mitgliedschaft/vdi-richtlinien/details/vdi-4486-zuverlaessigkeit-in-der-intralogistik-leistungsverfuegbarkeit)

---
title: "The critical path in a work programme: a practical guide"
description: "From the work breakdown structure to dependencies, from duration estimates to the critical path: how to build a work programme that is actually used on site, and how to keep it up to date."
date: 2026-05-15
category: Planlama
tags: [work-programme, critical-path, CPM, Primavera, planning]
---

On most projects, the work programme is a Gantt chart attached to the tender file and then forgotten. Yet when built correctly, it is the only tool that shows **which task's delay will delay the project**. In this post I summarise the order I use on site.

## 1. Work breakdown structure (WBS)

First, the work is split into manageable parts: block → floor → work group. The breakdown should be neither too coarse nor too fine. As a rule, an activity should be of a size that one crew can finish **in a few days to a few weeks**. Matching the same breakdown to cost codes makes it easier to combine progress and cost tracking later.

## 2. Dependencies

Each activity's predecessor and successor are defined. Most relationships are "finish-to-start" (concrete is not poured before formwork is finished), but "start-to-start" and lagged relationships are also needed for a realistic programme: while the frame progresses on one floor, walls can start on the floor below. An activity with no predecessor or successor (except the start and end of the programme) is a warning sign.

## 3. Duration estimate

Duration = quantity ÷ (number of crews × crew productivity). The productivities from the quantities and the [unit rate analysis](/en/posts/birim-fiyat-analizi-nasil-yapilir) are reused here. Items where "no work is done but time passes", such as weather, curing times, approval and inspection appointments, should also be entered in the programme as separate activities.

## 4. The critical path

The critical path is the chain of activities from start to finish **with zero float**. Each day of delay on this chain pushes the finish date by one day. In practice you need to watch not only the critical path but also "near-critical" activities with a few days of float; a small disruption makes them critical.

## 5. Resource levelling

A programme that looks right by its dependencies cannot be executed if it needs three formwork crews in the same week. Loading limited resources such as crews and cranes into the programme reveals the realistic duration. On high-rise buildings, tower crane use is often the real constraint.

## 6. Baseline and updates

The approved programme is frozen as the **baseline**. Then each week or month, actual start and finish dates and remaining durations are entered. Comparing the baseline with the current programme shows where the delay began; it is also the strongest document in extension of time claims.

## Common mistakes

- Putting a fixed constraint on the finish date and hiding the critical path.
- Leaving design approval and material procurement durations out of the programme.
- Updating the programme only for the report, without talking to the site.

## In short

A good work programme is built with a breakdown consistent with cost, correct dependencies, productivity-based durations and regular updates. I explain the step from programme to cash flow in the [cash flow and S-curve post](/en/posts/nakit-akisi-ve-s-egrisi).

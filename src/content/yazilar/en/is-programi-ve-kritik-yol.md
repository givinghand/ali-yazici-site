---
title: "How float affects a 15-day floor cycle"
seo: "The critical path in a programme"
description: "Work out the float in a 15-day floor programme. Compare how formwork and service delays affect the finish date."
answer: "A delay shorter than an activity's float does not move the finish date if other conditions stay the same. In the example, preparing the service sleeves has 4 days of float, so a 2-day delay leaves the 15-day finish unchanged. Formwork is on the critical path, so the same delay moves the finish to day 17. The critical path is the chain of activities with zero total float."
date: 2026-05-15
updated: 2026-12-26
tags: [work-programme, critical-path, CPM, Primavera, planning]
---

In our example the structural work of one floor is split into 6 activities and takes 15 days. The service sleeves have 4 days of float, which means they can slip 4 days without moving the finish date. If other conditions stay the same, a 2-day delay there does not change the finish date. Apply the same delay to a critical activity: if the formwork is 2 days late, the floor finishes on day 17. You do the same sum every morning: if the coffee takes 5 minutes longer you drink it on the way, but miss the bus by 5 minutes and the whole day shifts.

The programme shows which activities can slip without delaying completion, provided [the logic and calendars are up to date](https://www.gao.gov/assets/d1689G.pdf).

<aside class="anlati" aria-label="Short example">
<p>Before setting off you must find the car key; loading a second suitcase faster will not get you there sooner without it. Not every delay in a programme moves the finish date equally.</p>
</aside>

## 1. Work breakdown structure (WBS)

First, the work is split into manageable parts: block → floor → work group. The breakdown should be neither too coarse nor too fine. As a rule, an activity should be of a size that one crew can finish **in a few days to a few weeks**. Matching the same breakdown to cost codes makes it easier to combine progress and cost tracking later.

## 2. Dependencies

Each activity's predecessor and successor are defined. Most relationships are "finish-to-start" (concrete is not poured before formwork is finished), but "start-to-start" and lagged relationships are also needed for a realistic programme: while the frame progresses on one floor, walls can start on the floor below. An activity with no predecessor or successor (except the start and end of the programme) is a warning sign.

## 3. Duration estimate

Duration = quantity ÷ (number of crews × crew productivity). The productivities from the quantities and the [unit rate analysis](/en/posts/how-to-do-unit-rate-analysis) are reused here. Items where "no work is done but time passes", such as weather, curing times, approval and inspection appointments, should also be entered in the programme as separate activities.

## 4. The critical path

The critical path is the chain of activities from start to finish **with zero total float**. Without date constraints or differing calendars, each day of delay on this chain pushes the finish date by one day. In practice you need to watch not only the critical path but also "near-critical" activities with a few days of float; a small disruption makes them critical. At dinner everyone waits for the rice, nobody waits for the salad. The critical path is the rice.

### Example with 6 activities

Split the structural work of one floor into 6 activities. Durations are working days and the first activity starts at the end of day 0.

| Activity | Predecessor | Duration | ES | EF | LS | LF | Float |
|---|---|---:|---:|---:|---:|---:|---:|
| A Column and wall rebar | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Column and wall concrete | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Slab formwork | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Preparing service sleeves | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Slab rebar and sleeve fixing | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Slab concrete | E | 1 | 14 | 15 | 14 | 15 | **0** |

<div data-gorsel="ag"></div>

**Forward pass:** ES is the largest EF of the predecessors; EF = ES + duration. E waits for C (10) and D (6), so it starts on day 10. **Backward pass:** LF is the smallest LS of the successors; LS = LF − duration. **Total float** = latest start (LS) − earliest start (ES); it is the time that can be used without changing the finish date. **Free float** is the delay that does not affect the earliest start of the next activity: for D it is 10 − 6 = 4 days. The [crane waiting example](/en/posts/crane-waiting-time-and-crew) shows 3 outcomes of a 2-hour stop, depending on float.

The critical path is **A–B–C–E–F** and the floor takes 15 days. If the sleeves are 4 days late the floor is not delayed; on the fifth day the critical path runs through D. A 2-day delay in formwork moves the finish to day 17.

Enter the activities on A–B–C–E–F with headcounts in the **[3-week look-ahead template](/sablonlar/three-week-look-ahead.xlsx)**, record what happened by the hour in the [daily report](/en/posts/daily-site-report-guide), and read its value at month end with [earned value](/en/posts/earned-value-analysis-evm).

<aside class="anlati" aria-label="Short example">
<p>Chop the salad five minutes late and no one notices; put the rice on five minutes late and dinner is five minutes late. The rice is on the critical path; the salad has float.</p>
</aside>

## 5. Resource levelling

A programme that looks right by its dependencies cannot be executed if it needs 3 formwork crews in the same week. Loading limited resources such as crews and cranes into the programme reveals the realistic duration. On high-rise buildings, tower crane use is often the real constraint.

2 examples with the same 6 activities. In the first the services crew is on another floor until day 5; in the second the formwork crew arrives 2 days late:

| Levelling | Before | After | Floor finish |
|---|---|---|---|
| D moves 2 days | Days 3–6 | Days 5–8 | Stays on day 15, float falls from 4 days to 2 |
| C moves 2 days | Days 5–10 | Days 7–12 | Moves from day 15 to **day 17** |

## 6. Baseline and updates

The approved programme is frozen as the **baseline**. Then each week or month, actual start and finish dates and remaining durations are entered. Comparing the baseline with the current programme shows where the delay began and is attached to extension of time claims. If you do not note your weight on the first day of a diet, you cannot tell 2 months later how much you have lost.

## Common mistakes

- Putting a fixed constraint on the finish date and hiding the critical path.
- Leaving design approval and material procurement durations out of the programme.
- Updating the programme only for the report, without talking to the site.

## Programme checklist

- Does every activity have at least one predecessor and one successor (no open ends)?
- Are activity durations sized so a crew can finish them in a few days to a few weeks?
- Are material deliveries, approval periods and inspection dates included as activities?
- Is the critical path logical, or is it created artificially by fixed dates?
- Has a baseline been saved, and is the update frequency agreed?
- Does the resource histogram keep crew numbers at a level the site can hold?

## Frequently asked questions

**How is the critical path found?**
A forward pass gives each activity's earliest start and finish, and a backward pass its latest start and finish. Activities whose earliest and latest dates are equal, meaning zero float, form the critical path. Software does this automatically; what matters is entering the dependencies correctly.

**Who owns the float?**
If the contract is silent, it is disputed. In practice many contracts treat float as belonging to the project, so whoever uses it first benefits. Settle this clause before signing.

**How often should the programme be updated?**
Usually monthly, alongside the payment cycle; every 2 weeks on fast-moving work. Each update records actual dates, re-estimates remaining durations and compares against the baseline.

**Primavera or MS Project?**
Primavera P6 is common on large, multi-party projects and MS Project on mid-sized work. In both, the result depends on the breakdown, dependencies and updates you enter.

For the step from programme to monthly spend, see the [cash flow and S-curve post](/en/posts/cash-flow-and-s-curve).

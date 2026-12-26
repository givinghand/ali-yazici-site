---
title: "The crane waited 2 hours. What about the crew?"
seo: "Crane Waiting Time, Labour Hours and Schedule Impact"
description: "Separate crane hours, labour hours and schedule impact for a 2-hour stop. In the example the crew waited 11.5 labour hours, not 16."
answer: "Crane waiting, crew waiting and project delay are 3 different figures. In the example the crane stood for 2 hours; 3 of the 8 workers moved to other work after half an hour, so the crew waited 11.5 labour hours rather than 16. Whether the project is late depends on the float of the unfinished work and is known only at the end of the shift."
date: 2026-12-22
updated: 2026-12-26
category: Planlama
tags: [waiting-time, labour-hours, daily-report, critical-path, crane, erection, extension-of-time]
---

The daily report shows 120 minutes of waiting. Part of the crew moved to another grid line in the meantime. What goes in the claim for time?

The hours, crew size and programme in this example are illustrative. No record from a particular project has been used.

## Work stopped at 10:00

At 12:00 the crane started again. It is easy to write “2 hours lost” in the daily report and move on. But how will the person checking the timesheets at the end of the month know who did what in those 2 hours? If your table is ready 1 hour late, the loss is not just an hour; it grows with the number of people standing around waiting.

## 3 people moved on

For the first half hour all 8 waited. At 10:30 3 of them were assigned to other work planned for the same shift. The remaining 5 waited until noon. The crane operator is not counted in this crew of 8.

| Time | Waiting | Duration | Total waiting |
|---|---:|---:|---:|
| 10:00–10:30 | 8 people | 0.5 h | 4 labour hours |
| 10:30–12:00 | 5 people | 1.5 h | 7.5 labour hours |
| **Total** | | **2 h** | **11.5 labour hours** |

## What if we had written 16?

We would have added the 4.5 labour hours that 3 people spent on other work. That is why “crane waiting: 2 hours” and “crew waiting: 11.5 labour hours” belong on separate lines. Other stops in the same period must not be counted a second time either.

## Overlapping stops

Between 11:15 and 11:45 that morning the wind also rose above the lifting limit. The crane was already out of order. Both causes go in the report; the time is counted once:

| Cause | Start–end | Duration | Added to crane waiting | Added to crew waiting |
|---|---|---:|---:|---:|
| Crane breakdown | 10:00–12:00 | 2 h | 2 h | 11.5 labour hours |
| Wind limit | 11:15–11:45 | 0.5 h | 0 (overlaps breakdown) | 0 (overlaps breakdown) |
| **Entered in the report** | 10:00–12:00 | | **2 h** | **11.5 labour hours** |

It is like a tree falling across a road that was already closed. There are 2 reasons, and only one closure time.

Keep the wind row all the same. Even with a working crane there would have been no lifting for half an hour, and whoever reviews the claim will ask about it.

## Did the finish date move?

To find out, check how many lifts were completed by the end of the shift and when the next activity could start. Open the current programme. Did the work have float available? Was the missing work completed in the next shift? Without those records, do not write 2 hours down as project delay. Someone who left 2 hours early for the airport never notices a 40-minute jam; the one who left late misses the flight. It was the same jam.

The same 2 hours can have 3 different outcomes. Say 24 lifts were planned and 20 were done by the end of the shift:

| Situation | What happened next day? | Effect on the finish date |
|---|---|---|
| The remaining 4 lifts were done that evening | The next activity started on time | None |
| 4 lifts left for the morning, activity has 1 day of float | Part of the float was used | None; less float remains |
| 4 lifts left for the morning, activity is critical | The next activity started half a day late | Half a day, unless later work is shortened |

An extension of time is discussed in the third case. In the second, the finish date does not move, but record the float used; the next stop may need the same float. How float and the critical path are found is explained in [construction schedule and critical path](/en/posts/construction-schedule-and-critical-path).

## What to write in the report

> No lifting between 10:00 and 12:00. 3 people moved to other work at 10:30. Crane running from 12:00. Crew waiting 11.5 labour hours. Schedule impact to be assessed at the end of the shift.

Next to that line, add:

- How the crane is hired (hourly or monthly) and the breakdown record number,
- The names of the 3 people who moved and the grid line they worked on,
- Planned and completed lifts at the end of the shift,
- Who will assess the schedule impact, and on which day.

Use the [daily site report template](/en/templates/daily-site-report) for the record and the [3-week look-ahead](/en/templates/three-week-look-ahead) to put the 4 remaining lifts back in sequence.

## Frequently asked questions

**Does crew waiting go straight into a cost claim?**
Labour hours are a quantity, not a cost. The cause of the stop and the waiting clause in the contract decide whether they are paid. Record the quantity and take the rate from the contract.

**Why is the operator left out?**
In this example the operator is included in the crane hire. If yours is paid separately, show the operator on a separate line; adding them to the crew total could mean paying twice.

**Do short stops need recording too?**
Yes. 5 stops of 10 minutes each look trivial one by one, but together they are about a tenth of an 8-hour shift. Agree a minimum with your team and apply the same one every day.

## Sources

- [GAO Schedule Assessment Guide: float and critical path](https://www.gao.gov/assets/d1689G.pdf)

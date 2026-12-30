---
title: "The crane ran but no pallet arrived. Where do you start?"
seo: "Tracing a Pallet Through WMS, WCS and PLC Records"
description: "When the order is open, the conveyor empty and the crane ready, follow one pallet through its order, task, handover and stock records."
answer: "Pick one pallet number and follow its records in order: order (WMS), transport task (WCS), crane command and sensor signal (PLC), handover confirmation and stock update. The first missing record tells you where to look. In the example the crane has put the pallet down, but the sensor at the conveyor entry never reported the handover."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, WMS, WCS, PLC, SRM, automated-warehouse, commissioning, stacker-crane]
---

The order is open in the WMS, the conveyor is empty and the crane is ready. Which record do these 3 facts tell us is missing?

Together they do not prove whether the pallet left the rack. They only show that the order has not closed. Narrow the search to one pallet number and read its records in sequence. The pallet, times and system layout below are illustrative.

<aside class="anlati" aria-label="Short example">
<p>If your parcel still shows “being prepared” when the courier rings the bell, the screen has not caught up with reality. In a warehouse too, order record, machine command and sensor event describe different stages.</p>
</aside>

## 3 systems, 3 jobs

![Path of a pallet record between WMS, WCS and PLC](/yazilar/saha/palet-izi-en.svg)

- **WMS (warehouse management system):** knows which pallet goes to which order and where stock is shown.
- **WCS (warehouse control system):** splits the order into transport tasks and sequences crane and conveyor.
- **PLC (programmable logic controller):** drives the motor, reads the sensor and reports “done” or “fault”.

This split is not the same on every project. In some facilities the crane supplier’s software takes over part of the WCS; in others the WMS writes tasks straight to the crane. Open your own project’s message list before you use this layout to decide who is responsible.

<aside class="anlati" aria-label="Short example">
<p>In a restaurant the till takes the order, the head chef decides who makes what and when, and the cook’s hand lights the stove. In a warehouse these three roles are WMS, WCS and PLC.</p>
</aside>

## One pallet on a timeline

The records for pallet P-000418, side by side:

| Time | Logged by | Record | Status |
|---|---|---|---|
| 09:14:02 | WMS | Order opened, pallet allocated | Present |
| 09:14:05 | WMS → WCS | Retrieval task 7731 sent | Present |
| 09:14:06 | WCS | Task accepted, assigned to aisle 2 | Present |
| 09:14:09 | WCS → PLC | “Pick and drop” command to the crane | Present |
| 09:15:02 | PLC | Crane cycle complete, pallet at handover point K2 | Present |
| 09:15:03 | PLC | Conveyor entry sensor B12 detected the pallet | **Missing** |
| 09:15:33 | WCS | 30 seconds elapsed, no handover confirmation | Present |
| – | WMS | Stock updated to “in dispatch area” | **Missing** |

The first missing row is 09:15:03. The WMS row is missing too, but that is a consequence: stock is not updated until the handover is confirmed. The search starts at sensor B12.

## What the first gap points to

| First missing record | Look here first | Ask |
|---|---|---|
| No task in the WCS | WMS–WCS link, rejected messages | Software team |
| No crane command | Is the aisle closed? Is a task queued ahead of it? | WCS lead |
| Crane cycle not finished | Fault code; is the pallet still on the forks? | Crane team |
| No handover signal | Sensor, pallet position, is the conveyor running? | Conveyor and controls |
| Only the stock update is missing | WCS–WMS feedback, duplicate records | Software team |

Do not close the record by hand before looking on site. The pallet may be standing at K2; if someone types “dispatched” into the WMS, stock and reality drift apart and the same pallet turns up as a surplus in the next count.

## Task matrix

Name an owner for every message before testing starts. During a fault, this table shortens the “nothing wrong on our side” round:

| Record | Produced by | Awaited by | Timeout | Who checks after that? |
|---|---|---|---:|---|
| Retrieval task | WMS | WCS | 10 s | WMS lead |
| Crane command | WCS | PLC | 5 s | WCS lead |
| Handover signal | PLC | WCS | 30 s | Controls team |
| Stock confirmation | WCS | WMS | 10 s | WCS lead |

In a shared kitchen with no washing-up rota, everybody is innocent when the sink is full.

The timeouts are examples; take your own from the interface list. Enter the company behind each row in the [scope and responsibility matrix](/en/glossary/interface-matrix) as well.

## What to record

- Pallet, order and task numbers together,
- The time and system of the first missing record,
- Where the pallet was found on site, with a photo,
- The temporary fix and the permanent correction on separate rows,
- If an acceptance test is running, the code of the wait in the [downtime record](/en/posts/asrs-test-downtime-record).

If the parts of the system are new to you, start with [What is an AS/RS?](/en/posts/what-is-asrs-automated-warehouse).

## Frequently asked questions

**What if the system clocks do not match?**
Synchronise them first and note the difference. A drift of only 2 seconds between 3 systems can reverse the order of events.

**If the same fault repeats, does each pallet need its own record?**
Yes, even a short one. 3 pallets stopped at one sensor share a root cause, but the number of repeats sets the priority of the fix.

**Does the sequence change in a warehouse without a WCS?**
Yes. Put whichever software keeps the task and handover records in that row. The order of the trace stays the same: order, task, movement, handover, stock.

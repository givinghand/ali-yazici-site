---
title: "Which rack modules does one missing connector stop?"
seo: "Tracking Missing Parts by Rack Module"
description: "Match the delivery list to the site count and module code. Find which modules 8 missing, damaged and wrongly coded parts actually stop."
answer: "The total shortage does not tell you; the parts have to be matched to module codes. For each module, deduct usable parts from the quantity needed. In the example 8 open parts are spread over 3 modules: 3 in M-08, 2 in M-09 and 3 in M-10. M-07 is complete, so erection continues there."
date: 2026-12-22
updated: 2026-12-26
tags: [rack-installation, delivery, missing-parts, automated-warehouse, erection-sequence, site-records]
---

The truck looks 8 parts short, but the effect cannot be worked out until we know which modules they belong to.

“8 parts are missing” does not tell the foreman which grid line to go to. They need a list that shows what is complete, module by module. The delivery list below is illustrative; no codes or quantities come from a real project. Think of flat-pack furniture with a screw missing. The number of screws in the bag matters less than which door you cannot hang.

<aside class="anlati" aria-label="Short example">
<p>Assembling a new wardrobe, one hinge is missing: the other hundred parts may be there, but the door will not hang. A cheap missing connector can likewise block acceptance of a whole rack bay.</p>
</aside>

## 3 kinds of shortage

Not every open part was left off the truck:

- **Missing:** on the delivery list, not on site. Ask the supplier or the haulier.
- **Damaged:** arrived but cannot be fitted. Photograph it; an authorised person decides whether it can be repaired.
- **Wrongly coded:** arrived but belongs to another module or revision. The right one is often in a different bundle.

Each has a different owner and a different waiting time. If all of them go in the “missing” column, you end up waiting for new fabrication of 2 parts that are only mislabelled. A parcel that never left, one that arrived broken and one left with the neighbour all mean “I don’t have it”, but you call a different person for each.

## Delivery list and count

Each of 4 modules needs 40 connector plates, type BL-12. The boxes are opened and counted on delivery:

| Module | Delivery list | Counted | Damaged | Wrong code | Usable |
|---|---:|---:|---:|---:|---:|
| M-07 | 40 | 40 | 0 | 0 | 40 |
| M-08 | 40 | 38 | 1 | 0 | 37 |
| M-09 | 40 | 40 | 0 | 2 | 38 |
| M-10 | 40 | 37 | 0 | 0 | 37 |
| **Total** | **160** | **155** | **1** | **2** | **152** |

Usable = counted − damaged − wrong code. Against the delivery list, 160 − 155 = 5 parts are missing. For erection, 160 − 152 = **8 parts** are open. The supplier gets the figure 5, the site programme gets 8.

## Open material by module

| Module | Needed | Usable | Open | Cause | Status |
|---|---:|---:|---:|---|---|
| M-07 | 40 | 40 | 0 | – | Ready for erection |
| M-08 | 40 | 37 | 3 | 2 missing, 1 damaged | Stopped |
| M-09 | 40 | 38 | 2 | 2 wrongly coded | Codes being checked |
| M-10 | 40 | 37 | 3 | 3 missing | Stopped |

The 8 parts affect 3 modules; the fourth is not waiting. The crew starts on M-07. If the 2 plates for M-09 turn up in the meantime, that module opens without waiting for new fabrication.

## Can parts be moved?

It looks possible to give 3 of the 37 plates in M-10 to M-08. M-08 would be complete and the shortage in M-10 would rise from 3 to 6. The total does not change, only its location. Check before deciding:

1. Are the part code and revision the same in both modules?
2. Does the approved erection sequence allow M-08 to finish first?
3. Will the new batch be on site before M-10 is due?
4. Has the move been logged with a date and the name of the person who approved it?

If the answer to any of the 4 is no, leave the parts where they are. An unrecorded move comes back 2 weeks later as 6 missing plates in M-10 that nobody can explain. It is a blanket that is too short: pull it over your shoulders and your feet stick out.

## Can erection continue?

Whether you can go up a level with a plate missing is not the foreman’s decision. The structural design and the approved erection plan determine whether the connection carries load in the temporary state. Without written approval, stop the module at that level, move the crew to a module that is ready and record the wait [in labour hours](/en/posts/crane-waiting-time-and-crew).

## What the record needs

| Field | Example |
|---|---|
| Delivery note and box no. | SVK-031, box 4 |
| Part code and revision | BL-12, Rev. C |
| Module | M-08 |
| Open quantity and cause | 3; 2 missing, 1 damaged |
| Photo | Damaged part and box label |
| Notice to supplier | Date, letter no., expected delivery |
| Work affected | M-08, level 3 connections |
| Close-out | Quantity received, date fitted, checked by |

Enter the expected delivery date in the constraint column of the [3-week look-ahead](/en/templates/three-week-look-ahead). To follow every product from the factory to erection, see [site inventory tracking](/en/posts/construction-site-inventory-tracking). For the types of racking, see [warehouse racking systems](/en/posts/warehouse-racking-system-types).

## Frequently asked questions

**When should the count be done?**
Boxes while the truck is being unloaded, parts within the same day. If the delivery note is signed without the remark “received uncounted”, a shortage is hard to prove later.

**Does every part need counting?**
Those that can stop a module, yes: connector plates, special bolts, anchors. For standard bolts delivered in bulk, box counts and samples are usually enough.

**Can a missing part be made on site?**
Only with written approval from the designer and the manufacturer. A plate with no material certificate or known coating closes the shortage but opens a new item at acceptance.
